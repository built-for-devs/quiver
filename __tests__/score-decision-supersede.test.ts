/**
 * A rescore supersedes the earlier pending score decision for the artifact
 * (lib/db/decisions.ts supersedePendingDecisions, mcp/lib/skill-save.ts
 * supersedeScoreDecisions): it is marked done with a note, so it stops
 * counting toward the pending cap.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const { db } = vi.hoisted(() => ({ db: { decision: { updateMany: vi.fn() } } }));
vi.mock('@/lib/db', () => ({ prisma: db }));

import { SUPERSEDED_BY_RESCORE_NOTE, supersedePendingDecisions } from '@/lib/db/decisions';
import { supersedeScoreDecisions } from '@/mcp/lib/skill-save';

beforeEach(() => {
  vi.clearAllMocks();
  db.decision.updateMany.mockResolvedValue({ count: 1 });
});

describe('supersedePendingDecisions', () => {
  it('completes only pending decisions under the prefixes, keeping one key family', async () => {
    const count = await supersedePendingDecisions({ keyPrefixes: ['score:art_1:'], keepKey: 'score:art_1:below_low', note: 'n' });
    expect(count).toBe(1);
    const { where, data } = db.decision.updateMany.mock.calls[0][0];
    expect(where.status).toBe('pending');
    expect(where.OR).toEqual([{ idempotencyKey: { startsWith: 'score:art_1:' } }]);
    expect(where.NOT).toEqual({
      OR: [{ idempotencyKey: 'score:art_1:below_low' }, { idempotencyKey: { startsWith: 'score:art_1:below_low#' } }],
    });
    expect(data).toMatchObject({ status: 'done', completionNote: 'n' });
    expect(data.completedAt).toBeInstanceOf(Date);
  });

  it('keeps nothing when there is no new decision, and does nothing with no prefixes', async () => {
    await supersedePendingDecisions({ keyPrefixes: ['score:a:'], keepKey: null, note: 'n' });
    expect(db.decision.updateMany.mock.calls[0][0].where.NOT).toBeUndefined();
    db.decision.updateMany.mockClear();
    expect(await supersedePendingDecisions({ keyPrefixes: [], keepKey: null, note: 'n' })).toBe(0);
    expect(db.decision.updateMany).not.toHaveBeenCalled();
  });
});

describe('supersedeScoreDecisions', () => {
  it('covers the rescored artifact and the version it was forked from, keeping the new outcome', async () => {
    await supersedeScoreDecisions({ artifactIds: ['art_1', 'art_v2'], keep: { artifactId: 'art_v2', outcome: 'between' } });
    const { where, data } = db.decision.updateMany.mock.calls[0][0];
    expect(where.OR).toEqual([
      { idempotencyKey: { startsWith: 'score:art_1:' } },
      { idempotencyKey: { startsWith: 'score:art_v2:' } },
    ]);
    expect(where.NOT.OR[0]).toEqual({ idempotencyKey: 'score:art_v2:between' });
    expect(data.completionNote).toBe(SUPERSEDED_BY_RESCORE_NOTE);
  });

  it('supersedes every pending score decision when the rescore clears the high line', async () => {
    await supersedeScoreDecisions({ artifactIds: ['art_1', 'art_1'], keep: null });
    const { where } = db.decision.updateMany.mock.calls[0][0];
    expect(where.OR).toEqual([{ idempotencyKey: { startsWith: 'score:art_1:' } }]);
    expect(where.NOT).toBeUndefined();
  });
});

describe('supersedeScoreDecisions when the database refuses', () => {
  it('logs and returns 0, since the rescore itself is already stored', async () => {
    db.decision.updateMany.mockRejectedValueOnce(new Error('connection lost'));
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(await supersedeScoreDecisions({ artifactIds: ['art_1'], keep: null })).toBe(0);
    expect(log).toHaveBeenCalledWith(expect.stringMatching(/not superseded/), expect.any(Error));
    log.mockRestore();
  });
});
