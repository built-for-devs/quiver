/**
 * Tests for run state: the run_started rules (lib/agent/run-rules.ts), the
 * locked start and crash recovery (lib/db/agent-runs.ts with a mocked
 * client), finishing, pausing and abandoning, and the MCP tools' validation.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

const h = vi.hoisted(() => {
  const client = {
    agentJob: { findFirst: vi.fn(), upsert: vi.fn(), findMany: vi.fn() },
    agentRun: { findMany: vi.fn(), count: vi.fn(), updateMany: vi.fn(), create: vi.fn(), findFirst: vi.fn() },
  };
  return { client, raiseDecision: vi.fn(), lock: vi.fn() };
});
vi.mock('@/lib/decisions/service', () => ({ raiseSystemDecision: (...a: unknown[]) => h.raiseDecision(...a) }));
vi.mock('@/lib/db', () => ({ prisma: h.client }));
vi.mock('@/lib/db/workspace-lock', () => ({
  LOCK_NAMES: { runs: 'quiver:runs' },
  withWorkspaceLock: (name: string, fn: (tx: unknown) => unknown) => {
    h.lock(name);
    return fn(h.client);
  },
}));
vi.mock('@modelcontextprotocol/sdk/server/mcp.js', () => {
  class MockMcpServer {
    handlers = new Map<string, (args: unknown) => unknown>();
    tool(name: string, ...rest: unknown[]) {
      this.handlers.set(name, rest[rest.length - 1] as (args: unknown) => unknown);
    }
  }
  return { McpServer: MockMcpServer };
});

import {
  ABANDON_AFTER_MS,
  decideRunStart,
  DEFAULT_RUN_HOST,
  hostTakesLock,
  lockUntilFor,
  LOCK_GRACE_SECONDS,
  RUN_HOSTS,
  runDurationSeconds,
  runFindingSchema,
} from '@/lib/agent/run-rules';
import { abandonStaleRuns, finishRun, getRun, listJobs, listRuns, RunStateError, startRun } from '@/lib/db/agent-runs';
import { registerAgentRunTools } from '@/mcp/tools/agent-runs';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

const NOW = new Date('2026-11-27T12:00:00Z');
const past = new Date('2026-11-27T11:00:00Z');
const future = new Date('2026-11-27T13:00:00Z');
const NON_RUNNER_HOSTS = ['claude-app', 'scheduled'] as const;

beforeEach(() => {
  vi.clearAllMocks();
  h.client.agentJob.findFirst.mockResolvedValue(null);
  h.client.agentRun.findMany.mockResolvedValue([]);
  h.client.agentRun.count.mockResolvedValue(0);
  h.client.agentRun.create.mockResolvedValue({ id: 'run_new' });
  h.client.agentRun.updateMany.mockResolvedValue({ count: 0 });
  h.raiseDecision.mockResolvedValue({ ok: true, decision: { id: 'dec_1' }, created: true });
});

describe('runFindingSchema size caps', () => {
  it('caps the summary and its produced list at 16 KB serialized', () => {
    expect(runFindingSchema.safeParse({ headline: 'ok', produced: [{ kind: 'draft', title: 'a' }] }).success).toBe(true);
    const produced = Array.from({ length: 150 }, (_, i) => ({ kind: 'draft', title: 't'.repeat(120), i }));
    const tooMuch = runFindingSchema.safeParse({ headline: 'ok', produced });
    expect(tooMuch.success).toBe(false);
    expect(runFindingSchema.safeParse({ headline: 'ok', extra: 'x'.repeat(17_000) }).success).toBe(false);
  });
});

describe('decideRunStart', () => {
  const base = { host: 'runner' as const, paused: false, running: [], finishedToday: false, schedule: 'daily' as const, force: false, now: NOW };

  it('starts when nothing is in the way', () => {
    expect(decideRunStart(base)).toEqual({ start: true, expire: [] });
  });

  it('refuses a daily or weekly job that already finished today, unless forced', () => {
    expect(decideRunStart({ ...base, finishedToday: true })).toMatchObject({ start: false, reason: 'already_ran_today' });
    expect(decideRunStart({ ...base, finishedToday: true, schedule: 'weekly' })).toMatchObject({ reason: 'already_ran_today' });
    expect(decideRunStart({ ...base, finishedToday: true, force: true })).toMatchObject({ start: true });
    expect(decideRunStart({ ...base, finishedToday: true, schedule: 'other' })).toMatchObject({ start: true });
  });

  it('refuses while another run holds an unexpired lock, and force never overrides that', () => {
    const running = [{ id: 'r1', lockUntil: future }];
    expect(decideRunStart({ ...base, running })).toMatchObject({ start: false, reason: 'locked' });
    expect(decideRunStart({ ...base, running, force: true })).toMatchObject({ start: false, reason: 'locked' });
  });

  it('expires a dead run and starts fresh', () => {
    expect(decideRunStart({ ...base, running: [{ id: 'dead', lockUntil: past }] })).toEqual({ start: true, expire: ['dead'] });
  });

  it('refuses a paused job, and force never overrides that', () => {
    expect(decideRunStart({ ...base, paused: true, force: true })).toMatchObject({ start: false, reason: 'paused' });
  });

  it('never locks or refuses a claude-app or scheduled run, and expires nothing for it', () => {
    const blocked = { ...base, paused: true, running: [{ id: 'live', lockUntil: future }, { id: 'dead', lockUntil: past }], finishedToday: true };
    for (const host of NON_RUNNER_HOSTS) {
      expect(decideRunStart({ ...blocked, host })).toEqual({ start: true, expire: [] });
    }
    expect(decideRunStart(blocked)).toMatchObject({ start: false, reason: 'paused', expire: ['dead'] });
  });

  it('knows which hosts take the lock', () => {
    expect(RUN_HOSTS).toEqual(['claude-app', 'scheduled', 'runner']);
    expect(DEFAULT_RUN_HOST).toBe('claude-app');
    expect(hostTakesLock('runner')).toBe(true);
    for (const host of NON_RUNNER_HOSTS) expect(hostTakesLock(host)).toBe(false);
  });

  it('locks for the timeout plus five minutes', () => {
    expect(lockUntilFor(NOW, 600).getTime() - NOW.getTime()).toBe((600 + LOCK_GRACE_SECONDS) * 1000);
    expect(runDurationSeconds({ startedAt: past, finishedAt: NOW })).toBe(3600);
    expect(runDurationSeconds({ startedAt: past, finishedAt: null })).toBeNull();
  });

});

describe('startRun', () => {
  it('creates a running run with its lock and records it as the job\'s last run', async () => {
    const result = await startRun({ host: 'runner', job: 'weekly-report', timeoutSec: 600, schedule: 'weekly', force: false, startedBy: 'agent:t', now: NOW });
    expect(result).toEqual({ runId: 'run_new', expiredRunIds: [], lockExpiredDecisionIds: [] });
    expect(h.raiseDecision).not.toHaveBeenCalled();
    expect(h.client.agentRun.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ job: 'weekly-report', host: 'runner', status: 'running', lockUntil: lockUntilFor(NOW, 600), startedBy: 'agent:t' }),
      select: { id: true },
    });
    expect(h.client.agentJob.upsert).toHaveBeenCalledWith(expect.objectContaining({ update: { lastRunId: 'run_new' } }));
    // Only runner runs hold the lock, and "finished today" means a runner run done since UTC midnight.
    expect(h.client.agentRun.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { job: 'weekly-report', status: 'running', host: 'runner' } })
    );
    expect(h.client.agentRun.count).toHaveBeenCalledWith({
      where: { job: 'weekly-report', host: 'runner', status: 'done', finishedAt: { gte: new Date('2026-11-27T00:00:00Z') } },
    });
  });

  it('records the first run of a job and its job row under the runs lock', async () => {
    await startRun({ host: 'claude-app', job: 'brief', schedule: 'other', force: false, startedBy: 'user_1', now: NOW });
    expect(h.lock).toHaveBeenCalledWith('quiver:runs');
    expect(h.client.agentJob.upsert).toHaveBeenCalled();
  });

  it('records a claude-app or scheduled run without a lock, even when a runner run would be refused', async () => {
    h.client.agentJob.findFirst.mockResolvedValue({ paused: true });
    h.client.agentRun.findMany.mockResolvedValue([{ id: 'live', lockUntil: future, startedAt: past }]);
    h.client.agentRun.count.mockResolvedValue(1);
    for (const host of NON_RUNNER_HOSTS) {
      h.client.agentRun.create.mockClear();
      const result = await startRun({ host, job: 'daily-review', schedule: 'daily', force: false, startedBy: 'user_1', now: NOW });
      expect(result).toEqual({ runId: 'run_new', expiredRunIds: [], lockExpiredDecisionIds: [] });
      expect(h.client.agentRun.create).toHaveBeenCalledWith({
        data: expect.objectContaining({ job: 'daily-review', host, status: 'running', lockUntil: null, startedBy: 'user_1' }),
        select: { id: true },
      });
    }
    // Nothing a runner holds is read, expired or answered for them (only the abandoned sweep writes).
    expect(h.client.agentRun.updateMany).not.toHaveBeenCalledWith(expect.objectContaining({ data: expect.objectContaining({ error: 'lock expired' }) }));
    expect(h.raiseDecision).not.toHaveBeenCalled();
    expect(h.client.agentJob.upsert).toHaveBeenCalledWith(expect.objectContaining({ update: { lastRunId: 'run_new' } }));
  });

  it('refuses a runner start that has no timeout', async () => {
    await expect(startRun({ host: 'runner', job: 'j', schedule: 'daily', force: false, startedBy: 'a', now: NOW })).rejects.toThrow(/timeout/);
    expect(h.client.agentRun.create).not.toHaveBeenCalled();
  });

  it('marks an expired run failed: lock expired, then starts', async () => {
    h.client.agentRun.findMany.mockResolvedValue([{ id: 'dead', lockUntil: past, startedAt: past }]);
    const result = await startRun({ host: 'runner', job: 'j', timeoutSec: 60, schedule: 'daily', force: false, startedBy: 'a', now: NOW });
    expect(result).toEqual({ runId: 'run_new', expiredRunIds: ['dead'], lockExpiredDecisionIds: ['dec_1'] });
    expect(h.client.agentRun.updateMany).toHaveBeenCalledWith({
      where: { id: { in: ['dead'] }, status: 'running' },
      data: { status: 'failed', error: 'lock expired', finishedAt: NOW },
    });
  });

  it('raises the lock-expired answer decision itself as a system decision, keyed exactly <runId>:lock-expired', async () => {
    h.client.agentRun.findMany.mockResolvedValue([{ id: 'dead', lockUntil: past, startedAt: past }]);
    await startRun({ host: 'runner', job: 'daily-review', timeoutSec: 60, schedule: 'daily', force: false, startedBy: 'agent:t', now: NOW });
    expect(h.raiseDecision).toHaveBeenCalledTimes(1);
    const [kind, input, actor] = h.raiseDecision.mock.calls[0];
    // A system decision: exempt from the workspace's pending-decision cap.
    expect(kind).toBe('lock_expired');
    expect(input).toMatchObject({ type: 'answer', idempotencyKey: 'dead:lock-expired' });
    expect(input.question).toContain('daily-review');
    expect(input.question).toContain('dead');
    expect(actor).toBe('agent:t');
  });

  it('raises it even when the new start is refused, and a failed raise never fails the start', async () => {
    h.client.agentRun.findMany.mockResolvedValue([{ id: 'dead', lockUntil: past, startedAt: past }]);
    h.client.agentJob.findFirst.mockResolvedValue({ paused: true });
    h.raiseDecision.mockRejectedValue(new Error('db down'));
    const result = await startRun({ host: 'runner', job: 'j', timeoutSec: 60, schedule: 'daily', force: false, startedBy: 'a', now: NOW });
    expect(result).toEqual({ refused: true, reason: 'paused', expiredRunIds: ['dead'], lockExpiredDecisionIds: [] });
    expect(h.raiseDecision).toHaveBeenCalledTimes(1);
  });

  it('refuses without creating a run', async () => {
    h.client.agentJob.findFirst.mockResolvedValue({ paused: true });
    expect(await startRun({ host: 'runner', job: 'j', timeoutSec: 60, schedule: 'daily', force: true, startedBy: 'a', now: NOW })).toEqual({
      refused: true,
      reason: 'paused',
      expiredRunIds: [],
      lockExpiredDecisionIds: [],
    });
    expect(h.client.agentRun.create).not.toHaveBeenCalled();
  });
});

describe('abandoned and expired state', () => {
  it('fails claude-app and scheduled runs still running after 24 hours as abandoned, never a runner run', async () => {
    h.client.agentRun.updateMany.mockResolvedValue({ count: 2 });
    expect(await abandonStaleRuns(NOW)).toBe(2);
    expect(h.client.agentRun.updateMany).toHaveBeenCalledWith({
      where: { status: 'running', host: { in: ['claude-app', 'scheduled'] }, startedAt: { lt: new Date(NOW.getTime() - ABANDON_AFTER_MS) } },
      data: { status: 'failed', error: 'abandoned', finishedAt: NOW },
    });
    expect(ABANDON_AFTER_MS).toBe(24 * 3600_000);
  });

  it('list_runs never writes: a stale unlocked run reads as failed, abandoned', async () => {
    const stale = { id: 'r_old', job: 'j', host: 'claude-app', status: 'running', error: null, finishedAt: null, startedAt: new Date(NOW.getTime() - ABANDON_AFTER_MS - 1000) };
    const live = { id: 'r_new', job: 'j', host: 'claude-app', status: 'running', error: null, finishedAt: null, startedAt: past };
    const runner = { ...stale, id: 'r_runner', host: 'runner' };
    h.client.agentRun.findMany.mockResolvedValue([stale, live, runner]);
    const runs = await listRuns({}, NOW);
    expect(h.client.agentRun.updateMany).not.toHaveBeenCalled();
    expect(runs.map((r) => [r.id, r.status, r.error])).toEqual([
      ['r_old', 'failed', 'abandoned'],
      ['r_new', 'running', null],
      ['r_runner', 'running', null],
    ]);
  });

  it('a status filter matches the derived status', async () => {
    await listRuns({ status: 'running' }, NOW);
    expect(h.client.agentRun.findMany).toHaveBeenCalledWith(expect.objectContaining({
      where: expect.objectContaining({ status: 'running', NOT: { host: { in: ['claude-app', 'scheduled'] }, startedAt: { lt: new Date(NOW.getTime() - ABANDON_AFTER_MS) } } }),
    }));
  });

  it('list_jobs never writes either', async () => {
    h.client.agentJob.findMany.mockResolvedValue([]);
    await listJobs(NOW);
    expect(h.client.agentRun.updateMany).not.toHaveBeenCalled();
  });

  it('starting a run sweeps stale unlocked runs to abandoned', async () => {
    await startRun({ host: 'claude-app', job: 'j', schedule: 'other', force: false, startedBy: 'mcp', now: NOW });
    expect(h.client.agentRun.updateMany).toHaveBeenCalledWith(expect.objectContaining({ data: expect.objectContaining({ error: 'abandoned' }) }));
  });


  it('answers a late finisher of an abandoned run with ignored, not an error, sweeping first', async () => {
    h.client.agentRun.updateMany.mockResolvedValue({ count: 0 });
    h.client.agentRun.findFirst.mockResolvedValue({ status: 'failed', error: 'abandoned' });
    await expect(finishRun('r1', { status: 'done' })).resolves.toEqual({ ignored: true, reason: 'abandoned' });
  });

  it('run_finished surfaces the ignored finish of an abandoned run', async () => {
    const server = new McpServer({ name: 't', version: '0' }) as unknown as { handlers: Map<string, (a: unknown) => Promise<{ isError?: boolean; content: { text: string }[] }>> };
    registerAgentRunTools(server as unknown as McpServer);
    h.client.agentRun.updateMany.mockResolvedValue({ count: 0 });
    h.client.agentRun.findFirst.mockResolvedValue({ status: 'failed', error: 'abandoned' });
    const res = await server.handlers.get('run_finished')!({ run_id: 'r1', status: 'done' });
    expect(res.isError).not.toBe(true);
    expect(JSON.parse(res.content[0].text)).toMatchObject({ run_id: 'r1', ignored: true, reason: 'abandoned' });
  });

});

describe('finishRun', () => {
  it('only finishes a running run, and tells a late finisher it was replaced', async () => {
    h.client.agentRun.updateMany.mockResolvedValue({ count: 0 });
    h.client.agentRun.findFirst.mockResolvedValue({ status: 'failed', error: 'lock expired' });
    await expect(finishRun('r1', { status: 'done' })).rejects.toThrow(/lock expired/);
    await expect(finishRun('r1', { status: 'done' })).rejects.toBeInstanceOf(RunStateError);
  });
});

describe('jobs', () => {
  it('lists jobs with their last run and its finding', async () => {
    h.client.agentJob.findMany.mockResolvedValue([{ id: 'j1', job: 'weekly-report', paused: false, lastRunId: 'r9' }]);
    h.client.agentRun.findMany.mockResolvedValue([{ id: 'r9', summary: { headline: '0 unusual moves' } }]);
    const jobs = await listJobs();
    expect(jobs[0].lastRun).toMatchObject({ summary: { headline: '0 unusual moves' } });
  });
});

describe('MCP run-state tools', () => {
  function tools() {
    const server = new McpServer({ name: 't', version: '0' }) as unknown as { handlers: Map<string, (a: unknown) => Promise<{ isError?: boolean; content: { text: string }[] }>> };
    registerAgentRunTools(server as unknown as McpServer);
    return server.handlers;
  }

  it('registers every run-state tool', () => {
    expect([...tools().keys()].sort()).toEqual(['list_jobs', 'list_runs', 'pause_job', 'resume_job', 'run_finished', 'run_started']);
  });

  it('run_started validates the job and timeout and returns the agreed shapes', async () => {
    const run = tools().get('run_started')!;
    expect((await run({ job: 'Weekly Report', timeout_sec: 600 })).isError).toBe(true);
    expect((await run({ job: 'weekly-report', timeout_sec: 0 })).isError).toBe(true);
    const ok = JSON.parse((await run({ job: 'weekly-report', timeout_sec: 600, schedule: 'weekly', host: 'runner' })).content[0].text);
    expect(ok).toEqual({ run_id: 'run_new', host: 'runner', expired_run_ids: [], lock_expired_decision_ids: [] });
    h.client.agentRun.findMany.mockResolvedValue([{ id: 'live', lockUntil: new Date(Date.now() + 60_000) }]);
    const refused = JSON.parse((await run({ job: 'weekly-report', timeout_sec: 600, force: true, host: 'runner' })).content[0].text);
    expect(refused).toEqual({ refused: true, reason: 'locked', host: 'runner', expired_run_ids: [], lock_expired_decision_ids: [] });
  });

  it('run_started defaults to host claude-app, which is recorded and never refused', async () => {
    const run = tools().get('run_started')!;
    h.client.agentJob.findFirst.mockResolvedValue({ paused: true });
    h.client.agentRun.findMany.mockResolvedValue([{ id: 'live', lockUntil: new Date(Date.now() + 60_000) }]);
    const byDefault = JSON.parse((await run({ job: 'weekly-report' })).content[0].text);
    expect(byDefault).toEqual({ run_id: 'run_new', host: 'claude-app', expired_run_ids: [], lock_expired_decision_ids: [] });
    expect(h.client.agentRun.create).toHaveBeenLastCalledWith({
      data: expect.objectContaining({ host: 'claude-app', lockUntil: null }),
      select: { id: true },
    });
    const scheduled = JSON.parse((await run({ job: 'weekly-report', host: 'scheduled', schedule: 'weekly' })).content[0].text);
    expect(scheduled).toMatchObject({ run_id: 'run_new', host: 'scheduled' });
    expect((await run({ job: 'weekly-report', host: 'cron' })).isError).toBe(true);
    // A runner run needs its timeout: the lock is built from it.
    const noTimeout = await run({ job: 'weekly-report', host: 'runner' });
    expect(noTimeout.isError).toBe(true);
    expect(noTimeout.content[0].text).toMatch(/timeout_sec/);
  });

  it('run_finished validates its finding and log URL', async () => {
    const finish = tools().get('run_finished')!;
    expect((await finish({ run_id: 'r', status: 'maybe' })).isError).toBe(true);
    expect((await finish({ run_id: 'r', status: 'done', log_url: 'file:///etc/passwd' })).isError).toBe(true);
    h.client.agentRun.updateMany.mockResolvedValue({ count: 1 });
    h.client.agentRun.findFirst.mockResolvedValue({ id: 'r', job: 'j', status: 'done' });
    const ok = await finish({ run_id: 'r', status: 'done', cost: 0.42, summary: { headline: '0 unusual moves', noted: [], produced: [] } });
    expect(ok.isError).not.toBe(true);
    expect(h.client.agentRun.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 'r', status: 'running' }, data: expect.objectContaining({ costUsd: 0.42, status: 'done' }) })
    );
  });

});

describe('getRun', () => {
  it('reads a run by id with its job, skill, status and host', async () => {
    h.client.agentRun.findFirst.mockResolvedValue({ id: 'r1', job: 'j', skill: null, status: 'running', host: 'claude-app' });
    expect(await getRun('r1')).toMatchObject({ id: 'r1', host: 'claude-app' });
    expect(h.client.agentRun.findFirst).toHaveBeenCalledWith({ where: { id: 'r1' }, select: { id: true, job: true, skill: true, status: true, host: true } });
  });
});
