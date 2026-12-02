/**
 * Rescore supersede against a real Postgres: closing the earlier score
 * decisions and raising the new one happen in one transaction under the
 * decisions advisory lock (lib/db/decisions.ts createDecision `supersede`).
 *
 * Runs only when QUIVER_TEST_DATABASE_URL names a throwaway database migrated
 * with `prisma migrate deploy`. It deletes every decision in that database
 * before each test (the cap test needs an empty queue), so never point it at
 * a database whose data matters.
 */
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

const url = process.env.QUIVER_TEST_DATABASE_URL;

describe.skipIf(!url)('rescore supersede on a real database', () => {
  const prefix = `score:dbtest-${process.pid}-`;
  let prisma: typeof import('@/lib/db').prisma;
  let raiseDecision: typeof import('@/lib/decisions/service').raiseDecision;
  let PENDING_DECISION_CAP: number;
  let note: string;

  const keyOf = (artifact: string, outcome: string) => `${prefix}${artifact}:${outcome}`;
  const raise = (artifact: string, outcome: string) =>
    raiseDecision(
      { type: 'yes_no', question: `Rescored ${artifact}: ${outcome}?`, idempotencyKey: keyOf(artifact, outcome) },
      'mcp',
      { serverKey: true, dedupe: 'open', supersede: { keyPrefixes: [`${prefix}${artifact}:`], note } }
    );
  const pendingFor = (artifact: string) =>
    prisma.decision.findMany({ where: { status: 'pending', idempotencyKey: { startsWith: `${prefix}${artifact}:` } } });

  beforeAll(async () => {
    process.env.DATABASE_URL = url;
    ({ prisma } = await import('@/lib/db'));
    ({ raiseDecision } = await import('@/lib/decisions/service'));
    const db = await import('@/lib/db/decisions');
    PENDING_DECISION_CAP = db.PENDING_DECISION_CAP;
    note = db.SUPERSEDED_BY_RESCORE_NOTE;
  });

  beforeEach(async () => {
    await prisma.decision.deleteMany({});
  });

  afterAll(async () => {
    await prisma?.decision.deleteMany({});
    await prisma?.$disconnect();
  });

  it('a rescore closes the earlier score decision and raises the new one', async () => {
    expect((await raise('a1', 'below_low')).ok).toBe(true);
    expect((await raise('a1', 'between')).ok).toBe(true);
    const pending = await pendingFor('a1');
    expect(pending.map((d) => d.idempotencyKey)).toEqual([keyOf('a1', 'between')]);
    const closed = await prisma.decision.findFirst({ where: { idempotencyKey: keyOf('a1', 'below_low') } });
    expect(closed).toMatchObject({ status: 'done', completionNote: note });
  });

  it('two concurrent rescores leave exactly one pending score decision', async () => {
    expect((await raise('a2', 'below_low')).ok).toBe(true);
    for (let round = 0; round < 5; round += 1) {
      const results = await Promise.all([raise('a2', 'between'), raise('a2', 'below_low')]);
      expect(results.every((r) => r.ok)).toBe(true);
      expect(await pendingFor('a2')).toHaveLength(1);
    }
  });

  it('a raise refused at the pending cap rolls the close back: the old decision stays pending', async () => {
    expect((await raise('a3', 'below_low')).ok).toBe(true);
    await prisma.decision.createMany({
      data: Array.from({ length: PENDING_DECISION_CAP - 1 }, (_, i) => ({
        createdBy: 'test',
        type: 'yes_no',
        question: `Filler ${i}?`,
        idempotencyKey: `${prefix}filler:${i}`,
      })),
    });
    const refused = await raise('a3', 'between');
    expect(refused).toMatchObject({ ok: false, status: 429 });
    const pending = await pendingFor('a3');
    expect(pending.map((d) => d.idempotencyKey)).toEqual([keyOf('a3', 'below_low')]);
    expect(await prisma.decision.count({ where: { idempotencyKey: keyOf('a3', 'between') } })).toBe(0);
  });
});
