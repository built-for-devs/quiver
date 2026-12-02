/**
 * MCP run-state tools (mcp/tools/agent-runs.ts)
 *
 * Run state lives in Quiver: a run opens with `run_started` (or `get_skill`)
 * and ends with `run_finished` and its finding. `host` says who runs it:
 * `claude-app` (default) and `scheduled` runs are recorded and never locked
 * or refused; only a `runner` run takes the job's lock and its once-a-day
 * refusal; a job whose auth broke is paused until it is fixed. `list_runs`
 * and `list_jobs` are what the brief and health skills read. Rules:
 * lib/agent/run-rules.ts; storage: lib/db/agent-runs.ts.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import {
  finishRun,
  listJobs,
  listRuns,
  RunInputError,
  RunNotFoundError,
  RunStateError,
  setJobPaused,
  startRun,
} from '@/lib/db/agent-runs';
import {
  DEFAULT_RUN_HOST,
  hostTakesLock,
  JOB_SLUG,
  MAX_TIMEOUT_SECONDS,
  RUN_HOSTS,
  RUN_SCHEDULES,
  RUN_STATUSES,
  runFindingSchema,
} from '@/lib/agent/run-rules';
import { text, error } from '../lib/response.js';

/** Who MCP writes are recorded as. */
const MCP_ACTOR = 'mcp';

const jobArg = z.string().regex(JOB_SLUG, 'A job is a lowercase slug, e.g. "weekly-report"');

const runStartedFields = {
  job: jobArg,
  host: z
    .enum(RUN_HOSTS)
    .optional()
    .describe('Who runs it: "claude-app" (default, a person in Claude), "scheduled" (a Claude scheduled task) or "runner" (the self-hosted Artemis runner)'),
  timeout_sec: z.number().int().min(1).max(MAX_TIMEOUT_SECONDS).optional().describe('Required for a runner run: its lock is this plus five minutes'),
  schedule: z.enum(RUN_SCHEDULES).optional(),
  force: z.boolean().optional(),
};

export const runStartedSchema = z.object(runStartedFields).superRefine((v, ctx) => {
  if (hostTakesLock(v.host ?? DEFAULT_RUN_HOST) && v.timeout_sec === undefined) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['timeout_sec'], message: 'timeout_sec is required for a runner run' });
  }
});

export const runFinishedSchema = z.object({
  run_id: z.string().min(1),
  status: z.enum(['done', 'failed']),
  cost: z.number().min(0).max(100_000).optional(),
  summary: runFindingSchema.optional(),
  failed_step: z.string().max(200).optional(),
  error: z.string().max(5000).optional(),
  decisions_created: z.number().int().min(0).max(10_000).optional(),
  log_url: z.string().max(2000).refine((v) => /^https?:\/\//i.test(v), 'Use an http(s) URL').optional(),
});

export const pauseJobSchema = z.object({ job: jobArg, reason: z.string().max(500).optional().describe('Why, e.g. "auth linkedin"') });

function issues(err: z.ZodError): string {
  return err.issues.map((i) => (i.path.length ? `${i.path.join('.')}: ${i.message}` : i.message)).join('; ');
}

function summarizeRun(r: Awaited<ReturnType<typeof listRuns>>[number]) {
  return {
    id: r.id,
    job: r.job,
    host: r.host,
    status: r.status,
    started_at: r.startedAt,
    finished_at: r.finishedAt,
    lock_until: r.lockUntil,
    failed_step: r.failedStep,
    error: r.error,
    cost_usd: r.costUsd,
    decisions_created: r.decisionsCreated,
    summary: r.summary,
    log_url: r.logUrl,
  };
}

export function registerAgentRunTools(server: McpServer) {
  server.tool(
    'run_started',
    'Start a run of a job. host is who runs it: "claude-app" (the default) and "scheduled" runs are recorded and never locked or refused. Only a "runner" run takes the job\'s lock (timeout_sec, required, plus five minutes) and can be refused: { refused: true, reason } with "paused" when the job is paused, "locked" when another runner run of it is still running with an unexpired lock (force never overrides either), "already_ran_today" when a daily or weekly job already finished a runner run today (UTC; force overrides). A runner run still running past its lock is marked failed: lock expired first, listed in expired_run_ids, and Quiver raises its answer decision (idempotency key <expired run id>:lock-expired) itself; those decision ids are in lock_expired_decision_ids. Returns { run_id, host } when started.',
    runStartedFields,
    async (args) => {
      const parsed = runStartedSchema.safeParse(args);
      if (!parsed.success) return error(issues(parsed.error));
      try {
        const host = parsed.data.host ?? DEFAULT_RUN_HOST;
        const result = await startRun({
          job: parsed.data.job,
          host,
          timeoutSec: parsed.data.timeout_sec,
          schedule: parsed.data.schedule ?? 'other',
          force: parsed.data.force ?? false,
          startedBy: MCP_ACTOR,
        });
        if ('refused' in result) {
          return text(
            JSON.stringify({
              refused: true,
              reason: result.reason,
              host,
              expired_run_ids: result.expiredRunIds,
              lock_expired_decision_ids: result.lockExpiredDecisionIds,
            })
          );
        }
        return text(
          JSON.stringify({
            run_id: result.runId,
            host,
            expired_run_ids: result.expiredRunIds,
            lock_expired_decision_ids: result.lockExpiredDecisionIds,
          })
        );
      } catch (err) {
        if (err instanceof RunInputError) return error(err.message);
        console.error('[quiver-mcp] run_started error:', err);
        return error(err instanceof Error ? err.message : 'Failed to start the run');
      }
    }
  );

  server.tool(
    'run_finished',
    'Finish a running run: status done or failed, cost in USD, the finding as summary ({ headline, line, noted, produced, delivered, cost_usd, failed_step }), and on failure the failed_step and error.',
    runFinishedSchema.shape,
    async (args) => {
      const parsed = runFinishedSchema.safeParse(args);
      if (!parsed.success) return error(issues(parsed.error));
      const d = parsed.data;
      try {
        const run = await finishRun(d.run_id, {
          status: d.status,
          costUsd: d.cost,
          summary: d.summary as Prisma.InputJsonValue | undefined,
          failedStep: d.failed_step ?? d.summary?.failed_step ?? null,
          error: d.error ?? null,
          decisionsCreated: d.decisions_created,
          logUrl: d.log_url ?? null,
        });
        if (run && 'ignored' in run) {
          return text(
            JSON.stringify({
              run_id: d.run_id,
              ignored: true,
              reason: run.reason,
              message: 'Not recorded: this run was failed as abandoned, still running 24 hours after it started. Start a new run with run_started.',
            })
          );
        }
        return text(JSON.stringify(run ? summarizeRun(run) : { id: d.run_id }, null, 2));
      } catch (err) {
        if (err instanceof RunNotFoundError || err instanceof RunStateError) return error(err.message);
        console.error('[quiver-mcp] run_finished error:', err);
        return error(err instanceof Error ? err.message : 'Failed to finish the run');
      }
    }
  );

  server.tool(
    'pause_job',
    'Pause a job (for example after an auth failure) so the scheduler skips it until resume_job. run_started refuses a paused job with reason "paused".',
    pauseJobSchema.shape,
    async (args) => {
      const parsed = pauseJobSchema.safeParse(args);
      if (!parsed.success) return error(issues(parsed.error));
      const { job, reason } = parsed.data;
      try {
        const row = await setJobPaused(job, true, reason);
        return text(JSON.stringify({ job: row.job, paused: row.paused, paused_reason: row.pausedReason }));
      } catch (err) {
        console.error('[quiver-mcp] pause_job error:', err);
        return error(err instanceof Error ? err.message : 'Failed to pause the job');
      }
    }
  );

  server.tool(
    'resume_job',
    'Resume a paused job.',
    { job: jobArg },
    async (args) => {
      const parsed = z.object({ job: jobArg }).safeParse(args);
      if (!parsed.success) return error(issues(parsed.error));
      const { job } = parsed.data;
      try {
        const row = await setJobPaused(job, false);
        return text(JSON.stringify({ job: row.job, paused: row.paused }));
      } catch (err) {
        console.error('[quiver-mcp] resume_job error:', err);
        return error(err instanceof Error ? err.message : 'Failed to resume the job');
      }
    }
  );




  server.tool(
    'list_runs',
    'Recent agent runs, newest first, each with its finding (summary), status, cost and failed step.',
    {
      job: jobArg.optional(),
      status: z.enum(RUN_STATUSES).optional(),
      limit: z.number().int().min(1).max(200).optional().describe('Default 50'),
    },
    async ({ job, status, limit }) => {
      try {
        const runs = await listRuns({ job, status, limit });
        return text(JSON.stringify(runs.map(summarizeRun), null, 2));
      } catch (err) {
        console.error('[quiver-mcp] list_runs error:', err);
        return error(err instanceof Error ? err.message : 'Failed to list runs');
      }
    }
  );

  server.tool(
    'list_jobs',
    'Every agent job Quiver has seen, with whether it is paused and why, and its last run with that run\'s finding.',
    async () => {
      try {
        const jobs = await listJobs();
        return text(
          JSON.stringify(
            jobs.map((j) => ({
              job: j.job,
              paused: j.paused,
              paused_reason: j.pausedReason,
              last_run: j.lastRun ? summarizeRun(j.lastRun) : null,
            })),
            null,
            2
          )
        );
      } catch (err) {
        console.error('[quiver-mcp] list_jobs error:', err);
        return error(err instanceof Error ? err.message : 'Failed to list jobs');
      }
    }
  );
}
