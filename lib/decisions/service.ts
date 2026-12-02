/**
 * Decision service (lib/decisions/service.ts)
 *
 * What it does: The one sequence behind every decision action: validate
 *   (lib/decisions/rules.ts), then write (lib/db/decisions.ts). Each call
 *   returns `{ ok: true, ... } | { ok: false, status, error }`, so callers map
 *   it to a tool error and never re-validate.
 *
 * What it reads from: the caller's actor id ('mcp' for MCP writes).
 *
 * What it produces: `raiseDecision`, `raiseSystemDecision`,
 *   `answerExistingDecision`, `completeExistingDecision`,
 *   `SYSTEM_DECISION_KINDS`.
 *
 * Edge cases:
 *   - A workspace holding PENDING_DECISION_CAP pending decisions gets a named
 *     429 refusal, `pending_decision_cap: …`, from `raiseDecision`.
 *   - `raiseDecision` refuses (400) a reserved idempotency key in its input
 *     (`callerKeyError`: `auto:`, `#`, `score:`), whoever the caller. Quiver
 *     builds those keys itself: derived keys here (`deriveKey`), and
 *     `score:<artifact id>:<outcome>` in server code, which passes
 *     `serverKey: true`. `<run id>:lock-expired` is shared with the runner on
 *     purpose and is not reserved.
 *   - A system decision (`raiseSystemDecision`) skips the pending cap. When it
 *     still cannot be created, the question is logged as an error so a dead
 *     run is never silent.
 */

import {
  answerDecision,
  completeDecision,
  createDecision,
  DecisionLimitError,
  DecisionLinkError,
  DecisionNotFoundError,
  DecisionStateError,
  getDecision,
  type DecisionDedupe,
  type SupersedeRequest,
} from '@/lib/db/decisions';
import { checkAnswer, completeSchema, newDecisionSchema, type NewDecision } from '@/lib/decisions/rules';
import { buildDecisionKey, callerKeyError } from '@/lib/decisions/idempotency';

type FailureStatus = 400 | 404 | 409 | 429;
export type ServiceResult<T> = ({ ok: true } & T) | { ok: false; status: FailureStatus; error: string };

type Decision = NonNullable<Awaited<ReturnType<typeof getDecision>>>;
type Raised = ServiceResult<{ decision: Decision; created: boolean }>;

function zodMessage(issues: { path: (string | number)[]; message: string }[]): string {
  return issues.map((i) => (i.path.length ? `${i.path.join('.')}: ${i.message}` : i.message)).join('; ');
}

function failure(err: unknown): { ok: false; status: FailureStatus; error: string } | null {
  if (err instanceof DecisionLimitError) return { ok: false, status: 429, error: err.message };
  if (err instanceof DecisionNotFoundError) return { ok: false, status: 404, error: err.message };
  if (err instanceof DecisionStateError) return { ok: false, status: 409, error: err.message };
  if (err instanceof DecisionLinkError) return { ok: false, status: 400, error: err.message };
  return null;
}

/**
 * How a derived key dedupes: against open decisions, which are pending or
 * answered when the decision is about something (an artifact, content or an
 * action still to be carried out), and pending only otherwise, so a recurring
 * question is asked again once the last one was answered.
 */
function derivedKeyDedupe(decision: NewDecision): DecisionDedupe {
  return decision.artifactId || decision.contentId || decision.action ? 'open' : 'pending_only';
}

export async function raiseDecision(
  raw: unknown,
  actorId: string,
  /**
   * Server-only; never derived from tool input. `deriveKey`: with no
   * idempotency key in the input, store the decision under the key Quiver
   * derives from its fields. `system`: skip the pending cap. `serverKey`:
   * the idempotency key was built by server code, so a reserved form is
   * allowed. `dedupe`: which earlier decision with the key is returned instead
   * of a new one (default `any_status`). `supersede`: close the pending
   * decisions it names in the same transaction (lib/db/decisions.ts).
   */
  options: { system?: boolean; deriveKey?: boolean; serverKey?: boolean; dedupe?: DecisionDedupe; supersede?: SupersedeRequest } = {}
): Promise<Raised> {
  const parsed = newDecisionSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, status: 400, error: zodMessage(parsed.error.issues) };
  const keyError = options.serverKey === true ? null : callerKeyError(parsed.data.idempotencyKey);
  if (keyError) return { ok: false, status: 400, error: keyError };
  const derive = options.deriveKey === true && parsed.data.idempotencyKey === undefined;
  const input = derive ? { ...parsed.data, idempotencyKey: buildDecisionKey(parsed.data) } : parsed.data;
  try {
    const { decision, created } = await createDecision(input, actorId, {
      system: options.system === true,
      dedupe: derive ? derivedKeyDedupe(parsed.data) : options.dedupe ?? 'any_status',
      supersede: options.supersede,
    });
    return { ok: true, decision, created };
  } catch (err) {
    const known = failure(err);
    if (known) return known;
    throw err;
  }
}

/** Decisions the server raises about its own state; exempt from the pending cap. */
export const SYSTEM_DECISION_KINDS = ['lock_expired'] as const;
export type SystemDecisionKind = (typeof SYSTEM_DECISION_KINDS)[number];

/** Raise a system decision. Server code only. Never throws. */
export async function raiseSystemDecision(kind: SystemDecisionKind, raw: unknown, actorId: string): Promise<Raised> {
  let result: Raised;
  try {
    result = await raiseDecision(raw, actorId, { system: true, serverKey: true });
  } catch (err) {
    result = { ok: false, status: 409, error: err instanceof Error ? err.message : 'Failed to raise the decision' };
  }
  if (!result.ok) {
    const question = (raw as { question?: unknown } | null)?.question;
    console.error(`[decisions] ${kind} decision could not be raised (${result.error}): ${typeof question === 'string' ? question : kind}`);
  }
  return result;
}

export async function answerExistingDecision(id: string, raw: unknown, actorId: string): Promise<ServiceResult<{ decision: Decision }>> {
  const existing = await getDecision(id);
  if (!existing) return { ok: false, status: 404, error: `Decision '${id}' not found.` };
  if (existing.status !== 'pending') {
    return { ok: false, status: 409, error: `This decision is already ${existing.status}; it can only be answered while pending.` };
  }
  const checked = checkAnswer(existing.type, existing.options, raw);
  if (!checked.ok) return { ok: false, status: 400, error: checked.error };
  try {
    const decision = await answerDecision(id, checked.answer, actorId);
    if (!decision) return { ok: false, status: 404, error: `Decision '${id}' not found.` };
    return { ok: true, decision };
  } catch (err) {
    const known = failure(err);
    if (known) return known;
    throw err;
  }
}

export async function completeExistingDecision(id: string, raw: unknown): Promise<ServiceResult<{ decision: Decision }>> {
  const parsed = completeSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, status: 400, error: zodMessage(parsed.error.issues) };
  try {
    const decision = await completeDecision(id, parsed.data);
    if (!decision) return { ok: false, status: 404, error: `Decision '${id}' not found.` };
    return { ok: true, decision };
  } catch (err) {
    const known = failure(err);
    if (known) return known;
    throw err;
  }
}
