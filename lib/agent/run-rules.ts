/**
 * Run rules (lib/agent/run-rules.ts)
 *
 * What it does: The pure decision behind `run_started`, and the shapes of
 *   run state. Given the job's paused flag, the job's runs still marked
 *   `running`, whether a run of the job already finished today, the job's
 *   cadence and `force`, it says start (and which dead runs to fail first) or
 *   refuse, and why:
 *
 *     paused             the job is paused (auth broke); force never overrides
 *     locked             another run is `running` and its lock has not
 *                        expired; force never overrides
 *     already_ran_today  a daily or weekly job already finished a run today
 *                        (UTC); force overrides
 *
 *   A run still `running` whose lock has passed died mid-way (host timeout,
 *   killed process, deploy). It is failed with `lock expired` and the new
 *   run starts.
 *
 *   Only a `runner` run (the self-hosted Artemis runner) takes the lock and
 *   can be refused. A `claude-app` run (a person in Claude, the default) or a
 *   `scheduled` run (a Claude scheduled task) is recorded and never locked or
 *   refused: those hosts schedule themselves, and a person asking for work
 *   again today is not a duplicate. Their runs hold no lock, so they never
 *   block a runner run, never count as its "already ran today", and are never
 *   failed `lock expired`.
 *
 * What it reads from: nothing. Pure.
 *
 * What it produces: `decideRunStart`, `RUN_HOSTS` / `hostTakesLock`,
 *   `lockUntilFor`, `startOfUtcDay`, `runFindingSchema`, `JOB_SLUG`.
 */

import { z } from 'zod';
import { MAX_AGENT_JSON_BYTES, withinJsonCap } from '@/lib/json-size';

export const RUN_SCHEDULES = ['daily', 'weekly', 'other'] as const;
export type RunSchedule = (typeof RUN_SCHEDULES)[number];

export const RUN_HOSTS = ['claude-app', 'scheduled', 'runner'] as const;
export type RunHost = (typeof RUN_HOSTS)[number];
export const DEFAULT_RUN_HOST: RunHost = 'claude-app';

/** Only the self-hosted runner takes a job's lock and its once-a-day refusal. */
export function hostTakesLock(host: RunHost): boolean {
  return host === 'runner';
}

export const RUN_STATUSES = ['running', 'done', 'failed'] as const;
export type RunStatus = (typeof RUN_STATUSES)[number];

export const REFUSAL_REASONS = ['already_ran_today', 'locked', 'paused'] as const;
export type RunRefusalReason = (typeof REFUSAL_REASONS)[number];

export const JOB_SLUG = /^[a-z0-9][a-z0-9_-]{0,63}$/;
/** Grace on top of the job's own timeout before a run counts as dead. */
export const LOCK_GRACE_SECONDS = 5 * 60;
export const MAX_TIMEOUT_SECONDS = 24 * 60 * 60;
export const LOCK_EXPIRED_ERROR = 'lock expired';
/** A claude-app or scheduled run still `running` after this is failed `abandoned`. */
export const ABANDON_AFTER_MS = 24 * 60 * 60 * 1000;
export const ABANDONED_ERROR = 'abandoned';
/** Hosts whose runs hold no lock (and so can be abandoned). */
export const UNLOCKED_HOSTS: readonly RunHost[] = ['claude-app', 'scheduled'];

export function lockUntilFor(now: Date, timeoutSec: number): Date {
  return new Date(now.getTime() + (timeoutSec + LOCK_GRACE_SECONDS) * 1000);
}

export function startOfUtcDay(now: Date): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

export interface RunStartInput {
  host: RunHost;
  paused: boolean;
  /** The job's `running` runner runs. A null lock (never written for a runner run) counts as expired. */
  running: readonly { id: string; lockUntil: Date | null }[];
  finishedToday: boolean;
  schedule: RunSchedule;
  force: boolean;
  now: Date;
}

export type RunStartDecision =
  | { start: true; expire: string[] }
  | { start: false; reason: RunRefusalReason; expire: string[] };

export function decideRunStart(input: RunStartInput): RunStartDecision {
  if (!hostTakesLock(input.host)) return { start: true, expire: [] };
  const isLive = (r: { lockUntil: Date | null }) => r.lockUntil !== null && r.lockUntil.getTime() > input.now.getTime();
  const expire = input.running.filter((r) => !isLive(r)).map((r) => r.id);
  if (input.paused) return { start: false, reason: 'paused', expire };
  const live = input.running.some(isLive);
  if (live) return { start: false, reason: 'locked', expire };
  if (!input.force && input.finishedToday && (input.schedule === 'daily' || input.schedule === 'weekly')) {
    return { start: false, reason: 'already_ran_today', expire };
  }
  return { start: true, expire };
}

/** The finding every run ends with. Lenient beyond the shape: extra keys are kept. */
export const runFindingSchema = z
  .object({
    headline: z.string().max(200).optional(),
    line: z.string().max(2000).optional(),
    noted: z
      .array(
        z
          .object({
            metric: z.string().max(200),
            value: z.number().nullable().optional(),
            delta: z.number().nullable().optional(),
            range: z.string().max(50).optional(),
          })
          .passthrough()
      )
      .max(100)
      .optional(),
    produced: z
      .array(z.object({ kind: z.string().max(50) }).passthrough())
      .max(200)
      .refine((v) => withinJsonCap(v), `produced is over ${MAX_AGENT_JSON_BYTES / 1024} KB serialized`)
      .optional(),
    delivered: z.array(z.string().max(100)).max(20).optional(),
    cost_usd: z.number().min(0).optional(),
    failed_step: z.string().max(200).nullable().optional(),
  })
  .passthrough()
  .refine((v) => withinJsonCap(v), `summary is over ${MAX_AGENT_JSON_BYTES / 1024} KB serialized`);
export type RunFinding = z.infer<typeof runFindingSchema>;


/** Seconds a run took, or null while it runs. */
export function runDurationSeconds(run: { startedAt: Date | string; finishedAt: Date | string | null }): number | null {
  if (!run.finishedAt) return null;
  return Math.max(0, Math.round((new Date(run.finishedAt).getTime() - new Date(run.startedAt).getTime()) / 1000));
}
