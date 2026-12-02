/**
 * A rescore supersedes the earlier pending score decisions for the artifact
 * (lib/db/decisions.ts supersedePendingDecisions and the `supersede` option
 * of createDecision; mcp/lib/skill-save.ts supersedeScoreDecisions). The
 * transaction itself is tested against a real database in
 * score-decision-supersede.db.test.ts.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const { db, order } = vi.hoisted(() => {
  const order: string[] = [];
  const db = {
    decision: {
      updateMany: vi.fn(async () => { order.push('supersede'); return { count: 1 }; }),
      findFirst: vi.fn(async () => null),
      findMany: vi.fn(async () => []),
      count: vi.fn(async () => { order.push('count'); return 0; }),
      create: vi.fn(async () => { order.push('create'); return { id: 'd_new' }; }),
    },
  };
  return { db, order };
});
vi.mock('@/lib/db', () => ({ prisma: db }));
vi.mock('@/lib/db/workspace-lock', () => ({
  LOCK_NAMES: { decisions: 'quiver:decisions' },
  withWorkspaceLock: (_name: string, fn: (tx: unknown) => unknown) => { order.push('lock'); return fn(db); },
}));

import { createDecision, DecisionLimitError, PENDING_DECISION_CAP, SUPERSEDED_BY_RESCORE_NOTE, supersedePendingDecisions } from '@/lib/db/decisions';
import { supersedeScoreDecisions } from '@/mcp/lib/skill-save';

beforeEach(() => {
  vi.clearAllMocks();
  order.length = 0;
});

describe('supersedePendingDecisions', () => {
  it('completes only pending decisions under the prefixes, keeping one key family', async () => {
    const count = await supersedePendingDecisions({ keyPrefixes: ['score:art_1:'], keepKey: 'score:art_1:below_low', note: 'n' });
    expect(count).toBe(1);
    const { where, data } = db.decision.updateMany.mock.calls[0][0] as never as { where: Record<string, unknown>; data: Record<string, unknown> };
    expect(where.status).toBe('pending');
    expect(where.OR).toEqual([{ idempotencyKey: { startsWith: 'score:art_1:' } }]);
    expect(where.NOT).toEqual({
      OR: [{ idempotencyKey: 'score:art_1:below_low' }, { idempotencyKey: { startsWith: 'score:art_1:below_low#' } }],
    });
    expect(data).toMatchObject({ status: 'done', completionNote: 'n' });
    expect(data.completedAt).toBeInstanceOf(Date);
  });

  it('does nothing with no prefixes', async () => {
    expect(await supersedePendingDecisions({ keyPrefixes: [], keepKey: null, note: 'n' })).toBe(0);
    expect(db.decision.updateMany).not.toHaveBeenCalled();
  });
});

describe('createDecision with supersede', () => {
  const input = { type: 'yes_no' as const, question: 'Ship?', idempotencyKey: 'score:art_1:between' };
  const supersede = { keyPrefixes: ['score:art_1:'], note: SUPERSEDED_BY_RESCORE_NOTE };

  it('closes the earlier decisions, then checks the cap, then creates, all inside the lock', async () => {
    await createDecision(input, 'mcp', { dedupe: 'open', supersede });
    expect(order).toEqual(['lock', 'supersede', 'count', 'create']);
    const { where } = db.decision.updateMany.mock.calls[0][0] as never as { where: { NOT: unknown } };
    expect(where.NOT).toEqual({ OR: [{ idempotencyKey: 'score:art_1:between' }, { idempotencyKey: { startsWith: 'score:art_1:between#' } }] });
  });

  it('at the cap after the close, refuses inside the transaction, so the close rolls back with it', async () => {
    db.decision.count.mockImplementationOnce(async () => { order.push('count'); return PENDING_DECISION_CAP; });
    await expect(createDecision(input, 'mcp', { dedupe: 'open', supersede })).rejects.toBeInstanceOf(DecisionLimitError);
    expect(order).toEqual(['lock', 'supersede', 'count']);
    expect(db.decision.create).not.toHaveBeenCalled();
  });
});

describe('supersedeScoreDecisions (no new decision)', () => {
  it('closes every pending score decision for the artifacts under the lock', async () => {
    await supersedeScoreDecisions(['art_1', 'art_v2', 'art_1']);
    expect(order).toEqual(['lock', 'supersede']);
    const { where } = db.decision.updateMany.mock.calls[0][0] as never as { where: { OR: unknown; NOT?: unknown } };
    expect(where.OR).toEqual([{ idempotencyKey: { startsWith: 'score:art_1:' } }, { idempotencyKey: { startsWith: 'score:art_v2:' } }]);
    expect(where.NOT).toBeUndefined();
  });

  it('logs and returns 0 when the database refuses, since the rescore itself is stored', async () => {
    db.decision.updateMany.mockRejectedValueOnce(new Error('connection lost'));
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(await supersedeScoreDecisions(['art_1'])).toBe(0);
    expect(log).toHaveBeenCalledWith(expect.stringMatching(/not superseded/), expect.any(Error));
    log.mockRestore();
  });
});
