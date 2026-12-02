/**
 * Decisions (lib/db/decisions.ts)
 *
 * What it does: The ONE writer and reader of `decisions`: create (idempotent
 *   on a key), list, read, answer and complete. Validation lives in
 *   lib/decisions/rules.ts; callers pass input it has already accepted.
 *
 * What it reads from: the decisions table, and the artifacts and
 *   content_pieces tables to check a decision's links exist.
 *
 * What it produces: `createDecision`, `listDecisions`, `getDecision`,
 *   `answerDecision`, `completeDecision`, the error classes and
 *   `PENDING_DECISION_CAP`.
 *
 * Edge cases:
 *   - A create with an idempotency key already used returns the existing
 *     decision (`created: false`), including when two creates race on the
 *     unique index. That is `dedupe: 'any_status'`, the default, for a key
 *     the CALLER chose. A key Quiver derived from the decision's fields
 *     (create_decision without idempotency_key) dedupes against open
 *     decisions only: `pending_only` for a decision about nothing, `open`
 *     (pending or answered) for one about an artifact, content or action.
 *     Once the last one is closed the same question can be asked again; as
 *     the key column is unique, the new row is stored as `<key>#<n>`, one past
 *     the highest generation stored. The family is `<key>` and every `<key>#…`.
 *   - At most PENDING_DECISION_CAP (200) pending decisions. A system
 *     decision (`system: true`, set only by server code) is exempt. The count
 *     and the insert run under one advisory lock so two creates at the cap
 *     cannot both pass.
 *   - State moves are conditional updates (`updateMany where status`), so two
 *     answers at once cannot both win: the second gets a DecisionStateError.
 *   - A linked artifact or content piece that does not exist is refused
 *     (DecisionLinkError) before anything is written.
 */

import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';
import { LOCK_NAMES, withWorkspaceLock, type DbClient } from '@/lib/db/workspace-lock';
import type { DecisionAnswer, NewDecision } from '@/lib/decisions/rules';

export class DecisionNotFoundError extends Error {
  constructor(id: string) {
    super(`Decision '${id}' not found.`);
    this.name = 'DecisionNotFoundError';
  }
}

export class DecisionStateError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DecisionStateError';
  }
}

/** A decision's artifact or content piece does not exist. */
export class DecisionLinkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DecisionLinkError';
  }
}

/** Pending decisions the workspace may hold before new ones are refused. */
export const PENDING_DECISION_CAP = 200;

/** The workspace already holds its cap of pending decisions. */
export class DecisionLimitError extends Error {
  constructor(cap: number) {
    super(
      `pending_decision_cap: this workspace already has ${cap} pending decisions, its cap. Answer or complete some (list_decisions, answer_decision) before raising more.`
    );
    this.name = 'DecisionLimitError';
  }
}

function json(value: unknown): Prisma.InputJsonValue | undefined {
  return value === undefined || value === null ? undefined : (value as Prisma.InputJsonValue);
}

/**
 * How far an idempotency key reaches:
 *   any_status    a caller's own key: any decision with it, whatever its status.
 *   open          a derived key for a decision ABOUT something: pending or answered.
 *   pending_only  a derived key for a decision about nothing: pending only.
 */
export type DecisionDedupe = 'any_status' | 'open' | 'pending_only';

const DEDUPE_STATUSES: Record<Exclude<DecisionDedupe, 'any_status'>, string[]> = {
  open: ['pending', 'answered'],
  pending_only: ['pending'],
};

/** Separates a derived key from its generation: `<key>#2`, `<key>#3`, … */
export const KEY_GENERATION_SEPARATOR = '#';

function keyFamily(key: string): Prisma.DecisionWhereInput[] {
  return [{ idempotencyKey: key }, { idempotencyKey: { startsWith: `${key}${KEY_GENERATION_SEPARATOR}` } }];
}

/** The decision a create with `key` must return instead of creating one, or null. */
function findByKey(client: DbClient, key: string, dedupe: DecisionDedupe) {
  if (dedupe === 'any_status') return client.decision.findFirst({ where: { idempotencyKey: key } });
  const statuses = DEDUPE_STATUSES[dedupe];
  return client.decision.findFirst({
    where: { status: statuses.length === 1 ? statuses[0] : { in: statuses }, OR: keyFamily(key) },
    orderBy: { createdAt: 'desc' },
  });
}

/** The generation a stored key carries: 1 for the bare key, n for `<key>#n`. */
function generationOf(storedKey: string | null, key: string): number {
  if (storedKey === key) return 1;
  const n = Number(storedKey?.slice(key.length + KEY_GENERATION_SEPARATOR.length));
  return Number.isInteger(n) && n > 0 ? n : 1;
}

/** The key a new row is stored under: the key itself, or one past the highest generation of a derived key. */
async function keyToStore(client: DbClient, key: string, dedupe: DecisionDedupe): Promise<string> {
  if (dedupe === 'any_status') return key;
  const family = await client.decision.findMany({ where: { OR: keyFamily(key) }, select: { idempotencyKey: true } });
  if (family.length === 0) return key;
  const highest = Math.max(...family.map((row) => generationOf(row.idempotencyKey, key)));
  return `${key}${KEY_GENERATION_SEPARATOR}${highest + 1}`;
}

async function assertLinksExist(input: { artifactId?: string; contentId?: string }): Promise<void> {
  if (input.artifactId) {
    const artifact = await prisma.artifact.findUnique({ where: { id: input.artifactId }, select: { id: true } });
    if (!artifact) throw new DecisionLinkError(`No artifact '${input.artifactId}'. Link an existing artifact, or leave artifact_id out.`);
  }
  if (input.contentId) {
    const piece = await prisma.contentPiece.findUnique({ where: { id: input.contentId }, select: { id: true } });
    if (!piece) throw new DecisionLinkError(`No content piece '${input.contentId}'. Link an existing piece, or leave content_id out.`);
  }
}

/** Pending decisions a new one replaces: those whose key starts with a prefix, except the new key's family. */
export interface SupersedeRequest {
  keyPrefixes: string[];
  note: string;
}

/**
 * Create a decision, or return the one its key already names. `system` is
 * set only by server code (lib/decisions/service.ts `raiseSystemDecision`),
 * never from tool input.
 *
 * `supersede` (server code only): in the same transaction, under the
 * decisions lock, the pending decisions it names are marked done with its
 * note, then the cap is checked, then the decision is created. Closed
 * decisions do not count toward the cap, so at exactly the cap a rescore swaps
 * the old decision for the new one. A refusal or any other failure rolls the
 * whole transaction back, close included.
 */
export async function createDecision(
  input: NewDecision,
  createdBy: string,
  options: { system?: boolean; dedupe?: DecisionDedupe; supersede?: SupersedeRequest } = {}
) {
  const dedupe = options.dedupe ?? 'any_status';
  const supersede = options.supersede;
  // The read outside the lock is only a shortcut; with a supersede, the lock must be taken.
  if (input.idempotencyKey && !supersede) {
    const existing = await findByKey(prisma, input.idempotencyKey, dedupe);
    if (existing) return { decision: existing, created: false };
  }
  await assertLinksExist(input);

  try {
    return await withWorkspaceLock(LOCK_NAMES.decisions, async (tx) => {
      // Close first, so the decisions a rescore replaces do not count toward
      // the cap: at exactly the cap, a rescore swaps old for new. A refusal or
      // any failure below rolls the close back with the transaction.
      if (supersede) {
        await supersedePendingDecisions({ ...supersede, keepKey: input.idempotencyKey ?? null }, tx);
      }
      const existing = input.idempotencyKey ? await findByKey(tx, input.idempotencyKey, dedupe) : null;
      if (existing) return { decision: existing, created: false };
      if (!options.system && (await tx.decision.count({ where: { status: 'pending' } })) >= PENDING_DECISION_CAP) {
        throw new DecisionLimitError(PENDING_DECISION_CAP);
      }
      const decision = await tx.decision.create({
        data: {
          createdBy,
          skill: input.skill ?? null,
          type: input.type,
          question: input.question,
          summary: input.summary ?? null,
          artifactId: input.artifactId ?? null,
          contentId: input.contentId ?? null,
          evidenceUrl: input.evidenceUrl ?? null,
          recommend: input.recommend ?? null,
          reason: input.reason ?? null,
          score: input.score ?? null,
          options: json(input.options),
          action: json(input.action),
          idempotencyKey: input.idempotencyKey ? await keyToStore(tx, input.idempotencyKey, dedupe) : null,
        },
      });
      return { decision, created: true };
    });
  } catch (err) {
    // Two creates with the same key raced: the loser returns the winner's row.
    if (input.idempotencyKey && err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
      const existing = await findByKey(prisma, input.idempotencyKey, dedupe);
      if (existing) return { decision: existing, created: false };
    }
    throw err;
  }
}

export const MAX_DECISIONS_PER_LIST = 200;

export async function listDecisions(filters: { status?: string; since?: Date; limit?: number } = {}) {
  return prisma.decision.findMany({
    where: {
      ...(filters.status ? { status: filters.status } : {}),
      ...(filters.since ? { createdAt: { gte: filters.since } } : {}),
    },
    orderBy: { createdAt: 'desc' },
    take: Math.min(Math.max(filters.limit ?? 50, 1), MAX_DECISIONS_PER_LIST),
  });
}

export async function getDecision(id: string) {
  return prisma.decision.findFirst({ where: { id } });
}

/** pending -> answered. 404 unknown, 409 when it is no longer pending. */
export async function answerDecision(id: string, answer: DecisionAnswer, answeredBy: string) {
  const result = await prisma.decision.updateMany({
    where: { id, status: 'pending' },
    data: { status: 'answered', answer: answer as Prisma.InputJsonValue, answeredBy, answeredAt: new Date() },
  });
  if (result.count === 0) {
    const existing = await prisma.decision.findFirst({ where: { id }, select: { status: true } });
    if (!existing) throw new DecisionNotFoundError(id);
    throw new DecisionStateError(`This decision is already ${existing.status}; it can only be answered while pending.`);
  }
  return getDecision(id);
}

/** The note on a score decision a later rescore replaced. */
export const SUPERSEDED_BY_RESCORE_NOTE =
  'Superseded by a rescore of this artifact: the newer score decision, if any, is the one to answer.';

/**
 * pending -> done with a note, for every pending decision whose key starts
 * with one of `keyPrefixes`, except the family of `keepKey` (the key and its
 * `#n` generations). Done decisions do not count toward the pending cap.
 * Returns how many were completed.
 */
export async function supersedePendingDecisions(
  input: { keyPrefixes: string[]; keepKey: string | null; note: string },
  client: DbClient = prisma
): Promise<number> {
  if (input.keyPrefixes.length === 0) return 0;
  const result = await client.decision.updateMany({
    where: {
      status: 'pending',
      OR: input.keyPrefixes.map((prefix) => ({ idempotencyKey: { startsWith: prefix } })),
      ...(input.keepKey ? { NOT: { OR: keyFamily(input.keepKey) } } : {}),
    },
    data: { status: 'done', completionNote: input.note, completedAt: new Date() },
  });
  return result.count;
}

/** `supersedePendingDecisions` under the decisions lock, for a rescore that raises no new decision. */
export function supersedePendingDecisionsLocked(input: { keyPrefixes: string[]; keepKey: string | null; note: string }): Promise<number> {
  return withWorkspaceLock(LOCK_NAMES.decisions, (tx) => supersedePendingDecisions(input, tx));
}

/** answered -> done (with an optional result URL) or failed (with the error). */
export async function completeDecision(id: string, outcome: { resultUrl?: string; error?: string; note?: string }) {
  const failed = Boolean(outcome.error);
  const result = await prisma.decision.updateMany({
    where: { id, status: 'answered' },
    data: {
      status: failed ? 'failed' : 'done',
      resultUrl: failed ? null : outcome.resultUrl ?? null,
      error: failed ? outcome.error : null,
      completionNote: outcome.note ?? null,
      completedAt: new Date(),
    },
  });
  if (result.count === 0) {
    const existing = await prisma.decision.findFirst({ where: { id }, select: { status: true } });
    if (!existing) throw new DecisionNotFoundError(id);
    throw new DecisionStateError(
      existing.status === 'pending'
        ? 'This decision has not been answered yet; only an answered decision can be completed.'
        : `This decision is already ${existing.status}.`
    );
  }
  return getDecision(id);
}
