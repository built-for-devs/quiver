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

  const fillTo = (count: number) =>
    prisma.decision.createMany({
      data: Array.from({ length: count }, (_, i) => ({
        createdBy: 'test',
        type: 'yes_no',
        question: `Filler ${i}?`,
        idempotencyKey: `${prefix}filler:${i}`,
      })),
    });

  it('at exactly the cap, a rescore swaps the earlier decision for the new one', async () => {
    expect((await raise('a3', 'below_low')).ok).toBe(true);
    await fillTo(PENDING_DECISION_CAP - 1);
    expect(await prisma.decision.count({ where: { status: 'pending' } })).toBe(PENDING_DECISION_CAP);
    expect((await raise('a3', 'between')).ok).toBe(true);
    expect((await pendingFor('a3')).map((d) => d.idempotencyKey)).toEqual([keyOf('a3', 'between')]);
    expect(await prisma.decision.count({ where: { status: 'pending' } })).toBe(PENDING_DECISION_CAP);
  });

  it('refuses at the cap when the artifact has no earlier decision to close', async () => {
    await fillTo(PENDING_DECISION_CAP);
    expect(await raise('a4', 'between')).toMatchObject({ ok: false, status: 429 });
    expect(await prisma.decision.count({ where: { idempotencyKey: { startsWith: `${prefix}a4:` } } })).toBe(0);
  });

  it('a raise that fails in the database rolls the close back: the old decision stays pending', async () => {
    expect((await raise('a5', 'below_low')).ok).toBe(true);
    // A throwaway trigger makes the insert of the new decision fail inside the transaction.
    await prisma.$executeRawUnsafe(`CREATE OR REPLACE FUNCTION quiver_test_fail_insert() RETURNS trigger AS $$
      BEGIN IF NEW."idempotencyKey" LIKE '%a5:between%' THEN RAISE EXCEPTION 'test insert failure'; END IF; RETURN NEW; END $$ LANGUAGE plpgsql`);
    await prisma.$executeRawUnsafe('CREATE TRIGGER quiver_test_fail_insert BEFORE INSERT ON decisions FOR EACH ROW EXECUTE FUNCTION quiver_test_fail_insert()');
    try {
      await expect(raise('a5', 'between')).rejects.toThrow(/test insert failure/);
    } finally {
      await prisma.$executeRawUnsafe('DROP TRIGGER IF EXISTS quiver_test_fail_insert ON decisions');
      await prisma.$executeRawUnsafe('DROP FUNCTION IF EXISTS quiver_test_fail_insert()');
    }
    expect((await pendingFor('a5')).map((d) => d.idempotencyKey)).toEqual([keyOf('a5', 'below_low')]);
  });
});
