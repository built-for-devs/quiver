/**
 * Run state (lib/db/agent-runs.ts)
 *
 * What it does: The ONE writer and reader of `agent_runs` and `agent_jobs`:
 *   start a run (lock, refusals and crash recovery decided by
 *   lib/agent/run-rules.ts), finish it, pause and resume a job, and the run
 *   and job lists.
 *
 * What it reads from: the agent_runs and agent_jobs tables.
 *
 * What it produces: `startRun`, `getRun`, `finishRun`, `setJobPaused`,
 *   `abandonStaleRuns`, `listRuns`, `listJobs`, and the error classes.
 *
 * Edge cases:
 *   - Only a `runner` run takes the lock (`hostTakesLock`). A `claude-app` or
 *     `scheduled` run is recorded with no lock (`lockUntil` null) and is never
 *     refused; the lock and the "already ran today" check read runner runs
 *     only, so those runs never block one.
 *   - Every start runs under the `runs` advisory lock
 *     (lib/db/workspace-lock.ts), so two triggers of the same job at once
 *     cannot both take its lock: the second sees the first's `running` row
 *     and is refused `locked`. Unlocked hosts take it too, so two first runs
 *     of a job never race on the job row.
 *   - A runner run still `running` past its `lockUntil` is failed `lock
 *     expired` (with `finishedAt` now) before the new run starts, and
 *     `startRun` raises the `answer` decision for it itself
 *     (lib/agent/lock-expired.ts) after the lock's transaction commits. A
 *     failure to raise it never fails the start.
 *   - `finishRun` only moves a `running` run. A run already failed by lock
 *     expiry is a RunStateError: the late finisher learns it was replaced. A
 *     run already failed `abandoned` returns `{ ignored: true }`.
 *   - A claude-app or scheduled run still `running` 24 hours after it started
 *     is abandoned. Reads never write (`list_runs` and `list_jobs` are on the
 *     read-only allowlist): they report such a run as `failed` with error
 *     `abandoned` (`withDerivedStatus`), and a status filter matches that.
 *     The rows are swept to that state by writes: every `startRun` and
 *     `finishRun` calls `abandonStaleRuns` first. A runner run is never
 *     abandoned this way; its lock expiry handles it.
 */

import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';
import { LOCK_NAMES, withWorkspaceLock } from '@/lib/db/workspace-lock';
import { raiseLockExpiredDecisions } from '@/lib/agent/lock-expired';
import {
  ABANDON_AFTER_MS,
  ABANDONED_ERROR,
  decideRunStart,
  hostTakesLock,
  LOCK_EXPIRED_ERROR,
  lockUntilFor,
  startOfUtcDay,
  UNLOCKED_HOSTS,
  type RunHost,
  type RunRefusalReason,
  type RunSchedule,
} from '@/lib/agent/run-rules';

export class RunNotFoundError extends Error {
  constructor(id: string) {
    super(`Run '${id}' not found.`);
    this.name = 'RunNotFoundError';
  }
}

/** A start the caller asked for wrongly (a runner run with no timeout). */
export class RunInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RunInputError';
  }
}

export class RunStateError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RunStateError';
  }
}

export type StartRunResult =
  | { runId: string; expiredRunIds: string[]; lockExpiredDecisionIds: string[] }
  | { refused: true; reason: RunRefusalReason; expiredRunIds: string[]; lockExpiredDecisionIds: string[] };

export interface StartRunInput {
  job: string;
  /** Who runs it. Only `runner` takes the lock and can be refused. */
  host: RunHost;
  /** Required for a runner run: the lock is the timeout plus five minutes. */
  timeoutSec?: number;
  schedule: RunSchedule;
  force: boolean;
  startedBy: string;
  /** The catalog skill get_skill opened the run for; null for run_started. */
  skill?: string | null;
  now?: Date;
}

export async function startRun(input: StartRunInput): Promise<StartRunResult> {
  const now = input.now ?? new Date();
  // A write: sweep stale claude-app and scheduled runs to abandoned.
  await abandonStaleRuns(now);
  if (!hostTakesLock(input.host)) return recordUnlockedRun({ ...input, now });
  const timeoutSec = input.timeoutSec;
  if (timeoutSec === undefined) throw new RunInputError('A runner run needs a timeout: its lock is the timeout plus five minutes.');
  let expiredRuns: { id: string; startedAt: Date }[] = [];
  const result = await withWorkspaceLock(LOCK_NAMES.runs, async (tx) => {
    const [jobRow, running, finishedToday] = await Promise.all([
      tx.agentJob.findFirst({ where: { job: input.job }, select: { paused: true } }),
      tx.agentRun.findMany({
        where: { job: input.job, status: 'running', host: 'runner' },
        select: { id: true, lockUntil: true, startedAt: true },
      }),
      tx.agentRun.count({ where: { job: input.job, host: 'runner', status: 'done', finishedAt: { gte: startOfUtcDay(now) } } }),
    ]);
    const decision = decideRunStart({
      host: input.host,
      paused: jobRow?.paused ?? false,
      running,
      finishedToday: finishedToday > 0,
      schedule: input.schedule,
      force: input.force,
      now,
    });
    if (decision.expire.length > 0) {
      await tx.agentRun.updateMany({
        where: { id: { in: decision.expire }, status: 'running' },
        data: { status: 'failed', error: LOCK_EXPIRED_ERROR, finishedAt: now },
      });
      const expired = new Set(decision.expire);
      expiredRuns = running.filter((r) => expired.has(r.id)).map((r) => ({ id: r.id, startedAt: r.startedAt }));
    }
    if (!decision.start) return { refused: true as const, reason: decision.reason, expiredRunIds: decision.expire };

    const run = await tx.agentRun.create({
      data: {
        job: input.job,
        host: input.host,
        startedAt: now,
        status: 'running',
        lockUntil: lockUntilFor(now, timeoutSec),
        startedBy: input.startedBy,
        skill: input.skill ?? null,
      },
      select: { id: true },
    });
    await tx.agentJob.upsert({
      where: { job: input.job },
      create: { job: input.job, lastRunId: run.id },
      update: { lastRunId: run.id },
    });
    return { runId: run.id, expiredRunIds: decision.expire };
  });
  const lockExpiredDecisionIds =
    expiredRuns.length > 0 ? await raiseLockExpiredDecisions(input.job, expiredRuns, input.startedBy) : [];
  return { ...result, lockExpiredDecisionIds };
}

/** A `claude-app` or `scheduled` run: recorded, no lock, never refused. Still the job's last run. */
async function recordUnlockedRun(input: StartRunInput & { now: Date }): Promise<StartRunResult> {
  return withWorkspaceLock(LOCK_NAMES.runs, async (tx) => {
    const run = await tx.agentRun.create({
      data: {
        job: input.job,
        host: input.host,
        startedAt: input.now,
        status: 'running',
        lockUntil: null,
        startedBy: input.startedBy,
        skill: input.skill ?? null,
      },
      select: { id: true },
    });
    await tx.agentJob.upsert({
      where: { job: input.job },
      create: { job: input.job, lastRunId: run.id },
      update: { lastRunId: run.id },
    });
    return { runId: run.id, expiredRunIds: [], lockExpiredDecisionIds: [] };
  });
}

/** The rows a claude-app or scheduled run is abandoned at: still running 24 hours after it started. */
function staleWhere(now: Date): Prisma.AgentRunWhereInput {
  return { host: { in: [...UNLOCKED_HOSTS] }, startedAt: { lt: new Date(now.getTime() - ABANDON_AFTER_MS) } };
}

/** Fail claude-app and scheduled runs still running 24 hours after they started. Returns how many. Writes. */
export async function abandonStaleRuns(now: Date = new Date()): Promise<number> {
  const result = await prisma.agentRun.updateMany({
    where: { status: 'running', ...staleWhere(now) },
    data: { status: 'failed', error: ABANDONED_ERROR, finishedAt: now },
  });
  return result.count;
}

/** A run as a read reports it: a stale unlocked run still marked running reads as failed, abandoned. */
export function withDerivedStatus<T extends { status: string; host: string; startedAt: Date; error: string | null }>(run: T, now: Date = new Date()): T {
  const stale =
    run.status === 'running' &&
    (UNLOCKED_HOSTS as readonly string[]).includes(run.host) &&
    run.startedAt.getTime() < now.getTime() - ABANDON_AFTER_MS;
  return stale ? { ...run, status: 'failed', error: ABANDONED_ERROR } : run;
}

/** The where clause for a status as a read reports it (see `withDerivedStatus`). */
function statusWhere(status: string | undefined, now: Date): Prisma.AgentRunWhereInput {
  if (status === 'running') return { status: 'running', NOT: staleWhere(now) };
  if (status === 'failed') return { OR: [{ status: 'failed' }, { status: 'running', ...staleWhere(now) }] };
  return status ? { status } : {};
}

/** A run by id, or null; the save tools check a `run_id` with it. */
export async function getRun(id: string) {
  return prisma.agentRun.findFirst({ where: { id }, select: { id: true, job: true, skill: true, status: true, host: true } });
}

export async function finishRun(
  id: string,
  outcome: {
    status: 'done' | 'failed';
    costUsd?: number;
    summary?: Prisma.InputJsonValue;
    failedStep?: string | null;
    error?: string | null;
    decisionsCreated?: number;
    logUrl?: string | null;
  }
) {
  // A run past its 24 hours is abandoned before a late finish is recorded.
  await abandonStaleRuns();
  const result = await prisma.agentRun.updateMany({
    where: { id, status: 'running' },
    data: {
      status: outcome.status,
      finishedAt: new Date(),
      costUsd: outcome.costUsd ?? 0,
      summary: outcome.summary,
      failedStep: outcome.failedStep ?? null,
      error: outcome.error ?? null,
      decisionsCreated: outcome.decisionsCreated ?? 0,
      logUrl: outcome.logUrl ?? null,
    },
  });
  if (result.count === 0) {
    const existing = await prisma.agentRun.findFirst({ where: { id }, select: { status: true, error: true } });
    if (!existing) throw new RunNotFoundError(id);
    // A claude-app or scheduled run abandoned after 24 hours: the late finish is ignored, not an error.
    if (existing.status === 'failed' && existing.error === ABANDONED_ERROR) return { ignored: true as const, reason: 'abandoned' as const };
    throw new RunStateError(
      existing.error === LOCK_EXPIRED_ERROR
        ? 'This run is already failed: its lock expired and a later run replaced it.'
        : `This run is already ${existing.status}.`
    );
  }
  return prisma.agentRun.findFirst({ where: { id } });
}

export async function setJobPaused(job: string, paused: boolean, reason?: string | null) {
  return prisma.agentJob.upsert({
    where: { job },
    create: { job, paused, pausedReason: paused ? reason ?? null : null },
    update: { paused, pausedReason: paused ? reason ?? null : null },
  });
}

/** Runs, newest first, with the derived status. Reads only. */
export async function listRuns(filters: { job?: string; status?: string; limit?: number } = {}, now: Date = new Date()) {
  const runs = await prisma.agentRun.findMany({
    where: { ...(filters.job ? { job: filters.job } : {}), ...statusWhere(filters.status, now) },
    orderBy: { startedAt: 'desc' },
    take: Math.min(Math.max(filters.limit ?? 50, 1), 200),
  });
  return runs.map((r) => withDerivedStatus(r, now));
}

/** Every job, with its paused state and its last run (and that run's finding). Reads only. */
export async function listJobs(now: Date = new Date()) {
  const jobs = await prisma.agentJob.findMany({ orderBy: { job: 'asc' } });
  const ids = jobs.map((j) => j.lastRunId).filter((id): id is string => Boolean(id));
  const runs = ids.length > 0 ? await prisma.agentRun.findMany({ where: { id: { in: ids } } }) : [];
  const byId = new Map(runs.map((r) => [r.id, withDerivedStatus(r, now)]));
  return jobs.map((j) => ({ ...j, lastRun: j.lastRunId ? byId.get(j.lastRunId) ?? null : null }));
}
