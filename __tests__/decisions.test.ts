/**
 * Tests for decisions: the rules (lib/decisions/rules.ts), idempotency keys
 * (lib/decisions/idempotency.ts), the data layer's dedupe, key generations,
 * pending cap and state moves (lib/db/decisions.ts with a mocked client), the
 * service (lib/decisions/service.ts) and the MCP tools.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

const { db } = vi.hoisted(() => {
  const client = {
    decision: { findFirst: vi.fn(), create: vi.fn(), updateMany: vi.fn(), findMany: vi.fn(), count: vi.fn() },
    artifact: { findUnique: vi.fn() },
    contentPiece: { findUnique: vi.fn() },
  };
  return { db: client };
});
vi.mock('@/lib/db', () => ({ prisma: db }));
vi.mock('@/lib/db/workspace-lock', () => ({
  LOCK_NAMES: { decisions: 'quiver:decisions', runs: 'quiver:runs' },
  withWorkspaceLock: (_k: string, fn: (tx: unknown) => unknown) => fn(db),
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

import { checkAnswer, completeSchema, newDecisionSchema } from '@/lib/decisions/rules';
import { buildDecisionKey, callerKeyError } from '@/lib/decisions/idempotency';
import { createDecision, DecisionLimitError, DecisionStateError, PENDING_DECISION_CAP } from '@/lib/db/decisions';
import { answerExistingDecision, completeExistingDecision, raiseDecision, raiseSystemDecision, SYSTEM_DECISION_KINDS } from '@/lib/decisions/service';
import { registerDecisionTools } from '@/mcp/tools/decisions';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

const ROW = {
  id: 'd1', type: 'yes_no', status: 'pending', question: 'Publish?', options: null,
  createdAt: new Date(), artifactId: null, contentId: null, answer: null, action: null,
};

beforeEach(() => {
  vi.clearAllMocks();
  db.decision.count.mockResolvedValue(0);
  db.decision.findFirst.mockReset();
  db.decision.create.mockReset();
  db.decision.updateMany.mockReset();
  db.decision.findMany.mockReset();
  db.artifact.findUnique.mockResolvedValue({ id: 'a1' });
  db.contentPiece.findUnique.mockResolvedValue({ id: 'c1' });
});

describe('newDecisionSchema', () => {
  it('defaults to yes_no and needs a question', () => {
    expect(newDecisionSchema.parse({ question: 'Publish?' }).type).toBe('yes_no');
    expect(newDecisionSchema.safeParse({ question: ' ' }).success).toBe(false);
  });

  it('needs two or more unique options for pick_one, and none otherwise', () => {
    const two = [{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }];
    expect(newDecisionSchema.safeParse({ type: 'pick_one', question: 'q', options: [two[0]] }).success).toBe(false);
    expect(newDecisionSchema.safeParse({ type: 'pick_one', question: 'q', options: [two[0], { key: 'a', label: 'B' }] }).success).toBe(false);
    expect(newDecisionSchema.safeParse({ type: 'pick_one', question: 'q', options: two }).success).toBe(true);
    expect(newDecisionSchema.safeParse({ question: 'q', options: [two[0]] }).success).toBe(false);
    expect(newDecisionSchema.safeParse({ type: 'pick_one', question: 'q', options: [{ key: 'Bad Key', label: 'A' }, two[1]] }).success).toBe(false);
  });

  it('caps action.params at 16 KB serialized (bytes, not characters)', () => {
    expect(newDecisionSchema.safeParse({ question: 'q', action: { skill: 's', params: { note: 'a'.repeat(5000) } } }).success).toBe(true);
    const big = newDecisionSchema.safeParse({ question: 'q', action: { skill: 's', params: { note: '€'.repeat(6000) } } });
    expect(big.success).toBe(false);
    if (!big.success) expect(big.error.issues.some((i) => i.path.join('.') === 'action.params')).toBe(true);
  });

  it('accepts only http(s) evidence links and scores out of 10', () => {
    expect(newDecisionSchema.safeParse({ question: 'q', evidenceUrl: 'javascript:alert(1)' }).success).toBe(false);
    expect(newDecisionSchema.safeParse({ question: 'q', score: 8.4 }).success).toBe(true);
    expect(newDecisionSchema.safeParse({ question: 'q', score: 10 }).success).toBe(true);
    expect(newDecisionSchema.safeParse({ question: 'q', score: 10.1 }).success).toBe(false);
    expect(newDecisionSchema.safeParse({ question: 'q', score: 66.7 }).success).toBe(false);
  });
});

describe('checkAnswer', () => {
  const options = [{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }];
  it('takes yes/no for yes_no and yes_with_changes', () => {
    expect(checkAnswer('yes_no', null, { choice: 'yes' })).toEqual({ ok: true, answer: { choice: 'yes' } });
    expect(checkAnswer('yes_with_changes', null, { choice: 'no', note: 'later' })).toEqual({ ok: true, answer: { choice: 'no', note: 'later' } });
    expect(checkAnswer('yes_no', null, { choice: 'pick', text: 'a' }).ok).toBe(false);
  });
  it('takes an option key for pick_one', () => {
    expect(checkAnswer('pick_one', options, { choice: 'pick', text: 'b' })).toEqual({ ok: true, answer: { choice: 'pick', text: 'b' } });
    expect(checkAnswer('pick_one', options, { choice: 'pick', text: 'z' }).ok).toBe(false);
  });
  it('takes text for answer', () => {
    expect(checkAnswer('answer', null, { choice: 'text', text: 'Do it Monday' }).ok).toBe(true);
    expect(checkAnswer('answer', null, { choice: 'text', text: '  ' }).ok).toBe(false);
  });
  it('takes yes_with_changes with a note on any type', () => {
    for (const type of ['yes_no', 'pick_one', 'answer', 'yes_with_changes']) {
      expect(checkAnswer(type, options, { choice: 'yes_with_changes', note: 'Shorter' }).ok).toBe(true);
      expect(checkAnswer(type, options, { choice: 'yes_with_changes' }).ok).toBe(false);
    }
  });
  it('complete takes a result or an error, not both', () => {
    expect(completeSchema.safeParse({ resultUrl: 'https://github.com/x/pull/1' }).success).toBe(true);
    expect(completeSchema.safeParse({ resultUrl: 'https://x.dev', error: 'boom' }).success).toBe(false);
    expect(completeSchema.safeParse({ note: 'Waited for the weekend rate limit' }).success).toBe(true);
  });
});

describe('idempotency keys', () => {
  it('derives the same auto: key for the same decision, ignoring case and spacing', () => {
    const a = buildDecisionKey({ question: 'Ship  IT?' });
    expect(a).toMatch(/^auto:[0-9a-f]{40}$/);
    expect(buildDecisionKey({ question: 'ship it?' })).toBe(a);
    expect(buildDecisionKey({ question: 'ship it?', artifactId: 'a1' })).not.toBe(a);
  });

  it('reserves auto:, # and score: for keys Quiver builds', () => {
    expect(callerKeyError(undefined)).toBeNull();
    expect(callerKeyError('run-1:art-1')).toBeNull();
    for (const key of ['auto:mine', 'plan#2', 'score:a1:between', 'SCORE:a1:x']) {
      expect(callerKeyError(key), key).toMatch(/reserved/);
    }
  });

  it('lets a runner use <run id>:lock-expired, the key Quiver uses too, so both write one decision', () => {
    expect(callerKeyError('run-9:lock-expired')).toBeNull();
  });
});

describe('createDecision', () => {
  it('returns the existing decision for a repeated idempotency key', async () => {
    db.decision.findFirst.mockResolvedValue(ROW);
    const result = await createDecision(newDecisionSchema.parse({ question: 'q', idempotencyKey: 'run-1:art-1' }), 'mcp');
    expect(result).toEqual({ decision: ROW, created: false });
    expect(db.decision.create).not.toHaveBeenCalled();
  });

  it('refuses a new decision once the workspace holds its cap of pending ones, by name', async () => {
    db.decision.findFirst.mockResolvedValue(null);
    db.decision.count.mockResolvedValue(PENDING_DECISION_CAP);
    await expect(createDecision(newDecisionSchema.parse({ question: 'q' }), 'mcp')).rejects.toBeInstanceOf(DecisionLimitError);
    await expect(createDecision(newDecisionSchema.parse({ question: 'q' }), 'mcp')).rejects.toThrow(/^pending_decision_cap:/);
    expect(db.decision.count).toHaveBeenCalledWith({ where: { status: 'pending' } });
    expect(db.decision.create).not.toHaveBeenCalled();

    db.decision.count.mockResolvedValue(PENDING_DECISION_CAP - 1);
    db.decision.create.mockResolvedValue(ROW);
    await expect(createDecision(newDecisionSchema.parse({ question: 'q' }), 'mcp')).resolves.toMatchObject({ created: true });
  });

  const ANSWERED = { ...ROW, id: 'd_old', status: 'answered', idempotencyKey: 'auto:abc' };
  const pendingOnly = (row: typeof ROW | null) =>
    async (args: { where: { status?: string } }) => (args.where.status === 'pending' ? row : ANSWERED);

  it('a derived key: an answered decision with that key does not stop a new one', async () => {
    db.decision.findFirst.mockImplementation(pendingOnly(null));
    db.decision.findMany.mockResolvedValue([{ idempotencyKey: 'auto:abc' }]);
    db.decision.create.mockResolvedValue({ ...ROW, id: 'd_new' });
    const result = await createDecision(newDecisionSchema.parse({ question: 'q', idempotencyKey: 'auto:abc' }), 'mcp', { dedupe: 'pending_only' });
    expect(result).toMatchObject({ created: true, decision: { id: 'd_new' } });
    expect(db.decision.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { status: 'pending', OR: [{ idempotencyKey: 'auto:abc' }, { idempotencyKey: { startsWith: 'auto:abc#' } }] },
      })
    );
    expect(db.decision.create).toHaveBeenCalledWith({ data: expect.objectContaining({ idempotencyKey: 'auto:abc#2' }) });
  });

  it('a derived key: a pending decision with that key is returned, not asked twice', async () => {
    const pending = { ...ROW, id: 'd_pending', idempotencyKey: 'auto:abc#2' };
    db.decision.findFirst.mockImplementation(pendingOnly(pending));
    const result = await createDecision(newDecisionSchema.parse({ question: 'q', idempotencyKey: 'auto:abc' }), 'mcp', { dedupe: 'pending_only' });
    expect(result).toEqual({ decision: pending, created: false });
    expect(db.decision.create).not.toHaveBeenCalled();
  });

  it('the next generation is the highest existing suffix + 1, so a gap cannot collide', async () => {
    db.decision.findFirst.mockImplementation(pendingOnly(null));
    db.decision.findMany.mockResolvedValue([{ idempotencyKey: 'auto:abc' }, { idempotencyKey: 'auto:abc#3' }]);
    db.decision.create.mockResolvedValue({ ...ROW, id: 'd_new' });
    await createDecision(newDecisionSchema.parse({ question: 'q', idempotencyKey: 'auto:abc' }), 'mcp', { dedupe: 'pending_only' });
    expect(db.decision.create).toHaveBeenCalledWith({ data: expect.objectContaining({ idempotencyKey: 'auto:abc#4' }) });
  });

  it('a derived key for a decision about something (open): an answered one is still returned until it is done', async () => {
    const answered = { ...ROW, id: 'd_answered', status: 'answered' };
    db.decision.findFirst.mockImplementation(async (args: { where: { status?: unknown } }) =>
      JSON.stringify(args.where.status) === JSON.stringify({ in: ['pending', 'answered'] }) ? answered : null
    );
    const result = await createDecision(newDecisionSchema.parse({ question: 'q', artifactId: 'a1', idempotencyKey: 'auto:abc' }), 'mcp', { dedupe: 'open' });
    expect(result).toEqual({ decision: answered, created: false });
    expect(db.decision.create).not.toHaveBeenCalled();
  });

  it('a caller-supplied key keeps full dedupe: an answered decision with it is returned', async () => {
    db.decision.findFirst.mockImplementation(pendingOnly(null));
    const result = await createDecision(newDecisionSchema.parse({ question: 'q', idempotencyKey: 'auto:abc' }), 'mcp');
    expect(result).toEqual({ decision: ANSWERED, created: false });
    expect(db.decision.findFirst).toHaveBeenCalledWith({ where: { idempotencyKey: 'auto:abc' } });
  });

  it('refuses a linked artifact or content piece that does not exist', async () => {
    db.decision.findFirst.mockResolvedValue(null);
    db.artifact.findUnique.mockResolvedValue(null);
    await expect(createDecision(newDecisionSchema.parse({ question: 'q', artifactId: 'nope' }), 'mcp')).rejects.toThrow(/No artifact 'nope'/);
    db.artifact.findUnique.mockResolvedValue({ id: 'a1' });
    db.contentPiece.findUnique.mockResolvedValue(null);
    await expect(createDecision(newDecisionSchema.parse({ question: 'q', contentId: 'nope' }), 'mcp')).rejects.toThrow(/No content piece 'nope'/);
    expect(db.decision.create).not.toHaveBeenCalled();
  });
});

describe('raiseDecision', () => {
  it('turns the pending cap into a named 429 refusal', async () => {
    db.decision.findFirst.mockResolvedValue(null);
    db.decision.count.mockResolvedValue(PENDING_DECISION_CAP);
    const result = await raiseDecision({ question: 'Publish?' }, 'mcp');
    expect(result).toMatchObject({ ok: false, status: 429, error: expect.stringMatching(/^pending_decision_cap:/) });
  });

  it('turns a missing link into a 400', async () => {
    db.decision.findFirst.mockResolvedValue(null);
    db.artifact.findUnique.mockResolvedValue(null);
    expect(await raiseDecision({ question: 'Publish?', artifactId: 'gone' }, 'mcp')).toMatchObject({ ok: false, status: 400 });
  });

  it('never lets tool input mark a decision as system', async () => {
    db.decision.findFirst.mockResolvedValue(null);
    db.decision.count.mockResolvedValue(PENDING_DECISION_CAP);
    expect(await raiseDecision({ question: 'Publish?', system: true }, 'mcp')).toMatchObject({ ok: false, status: 429 });
    expect(newDecisionSchema.parse({ question: 'q', system: true })).not.toHaveProperty('system');
  });

  it('raises a system decision past the pending cap', async () => {
    expect(SYSTEM_DECISION_KINDS).toContain('lock_expired');
    db.decision.findFirst.mockResolvedValue(null);
    db.decision.count.mockResolvedValue(PENDING_DECISION_CAP + 50);
    db.decision.create.mockResolvedValue(ROW);
    expect(await raiseSystemDecision('lock_expired', { type: 'answer', question: 'Lock expired?' }, 'mcp')).toMatchObject({ ok: true, created: true });
    expect(db.decision.count).not.toHaveBeenCalled();
  });

  it('when a system decision still cannot be created, logs it and returns the failure', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    db.decision.findFirst.mockResolvedValue(null);
    db.decision.create.mockRejectedValue(new Error('db down'));
    expect(await raiseSystemDecision('lock_expired', { question: 'Lock expired?' }, 'mcp')).toMatchObject({ ok: false });
    expect(log.mock.calls.flat().join(' ')).toMatch(/Lock expired\?/);
    log.mockRestore();
  });

  it('refuses invalid input with a 400 and the field', async () => {
    const result = await raiseDecision({ type: 'pick_one', question: 'q' }, 'mcp');
    expect(result).toMatchObject({ ok: false, status: 400 });
    if (!result.ok) expect(result.error).toMatch(/options/);
  });

  it('refuses a reserved idempotency key before reading or writing', async () => {
    for (const key of ['auto:mine', 'plan#2', ' auto:padded']) {
      const result = await raiseDecision({ question: 'Ship?', idempotencyKey: key }, 'mcp');
      expect(result).toMatchObject({ ok: false, status: 400, error: expect.stringMatching(/reserved.*auto:.*#/) });
    }
    expect(db.decision.findFirst).not.toHaveBeenCalled();
    expect(db.decision.create).not.toHaveBeenCalled();
  });

  it('refuses a server-built key from a caller, and keeps it from server code', async () => {
    expect(await raiseDecision({ question: 'Ship it?', artifactId: 'a1', idempotencyKey: 'score:a1:between' }, 'mcp')).toMatchObject({ ok: false, status: 400 });
    expect(db.decision.create).not.toHaveBeenCalled();
    db.decision.findFirst.mockResolvedValue(null);
    db.decision.create.mockResolvedValue(ROW);
    expect(await raiseDecision({ question: 'Ship it?', artifactId: 'a1', idempotencyKey: 'score:a1:between' }, 'mcp', { serverKey: true })).toMatchObject({ ok: true });
    expect(db.decision.create).toHaveBeenLastCalledWith({ data: expect.objectContaining({ idempotencyKey: 'score:a1:between' }) });
    expect(await raiseSystemDecision('lock_expired', { type: 'answer', question: 'Lock?', idempotencyKey: 'run-9:lock-expired' }, 'mcp')).toMatchObject({ ok: true });
    expect(db.decision.create).toHaveBeenLastCalledWith({ data: expect.objectContaining({ idempotencyKey: 'run-9:lock-expired' }) });
  });

  it('derives the auto: key itself when asked to, and never takes one from the input', async () => {
    db.decision.findFirst.mockResolvedValue(null);
    db.decision.findMany.mockResolvedValue([]);
    db.decision.create.mockResolvedValue(ROW);
    expect(await raiseDecision({ question: 'Ship?' }, 'mcp', { deriveKey: true })).toMatchObject({ ok: true });
    expect(db.decision.create).toHaveBeenLastCalledWith({ data: expect.objectContaining({ idempotencyKey: expect.stringMatching(/^auto:[0-9a-f]{40}$/) }) });
    expect(await raiseDecision({ question: 'Ship?' }, 'mcp')).toMatchObject({ ok: true });
    expect(db.decision.create).toHaveBeenLastCalledWith({ data: expect.objectContaining({ idempotencyKey: null }) });
  });
});

describe('answerExistingDecision and completeExistingDecision', () => {
  it('answers a pending decision', async () => {
    db.decision.findFirst.mockResolvedValue(ROW);
    db.decision.updateMany.mockResolvedValue({ count: 1 });
    expect((await answerExistingDecision('d1', { choice: 'yes' }, 'mcp')).ok).toBe(true);
    expect(db.decision.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 'd1', status: 'pending' }, data: expect.objectContaining({ status: 'answered', answeredBy: 'mcp' }) })
    );
  });

  it('is a 409 once it is no longer pending, and a 404 when unknown', async () => {
    db.decision.findFirst.mockResolvedValue({ ...ROW, status: 'answered' });
    expect(await answerExistingDecision('d1', { choice: 'yes' }, 'mcp')).toMatchObject({ ok: false, status: 409 });
    db.decision.findFirst.mockResolvedValue(null);
    expect(await answerExistingDecision('dx', { choice: 'yes' }, 'mcp')).toMatchObject({ ok: false, status: 404 });
  });

  it('loses a race with a 409 rather than answering twice', async () => {
    db.decision.findFirst.mockResolvedValueOnce(ROW).mockResolvedValueOnce({ status: 'answered' });
    db.decision.updateMany.mockResolvedValue({ count: 0 });
    expect(await answerExistingDecision('d1', { choice: 'no' }, 'mcp')).toMatchObject({ ok: false, status: 409 });
    expect(new DecisionStateError('x')).toBeInstanceOf(Error);
  });

  it('completes only an answered decision', async () => {
    db.decision.updateMany.mockResolvedValue({ count: 0 });
    db.decision.findFirst.mockResolvedValue({ status: 'pending' });
    expect(await completeExistingDecision('d1', { resultUrl: 'https://x.dev/p' })).toMatchObject({ ok: false, status: 409, error: expect.stringMatching(/not been answered/) });
  });
});

describe('MCP decision tools', () => {
  type Handler = (a: unknown) => Promise<{ isError?: boolean; content: { text: string }[] }>;
  function tools() {
    const server = new McpServer({ name: 't', version: '0' }) as unknown as { handlers: Map<string, Handler> };
    registerDecisionTools(server as unknown as McpServer);
    return server.handlers;
  }

  it('registers create, list, get, answer and complete', () => {
    expect([...tools().keys()].sort()).toEqual(['answer_decision', 'complete_decision', 'create_decision', 'get_decision', 'list_decisions']);
  });

  it('create_decision passes content_id and the idempotency key through', async () => {
    db.decision.findFirst.mockResolvedValue(null);
    db.decision.create.mockResolvedValue({ ...ROW, contentId: 'c1' });
    const result = await tools().get('create_decision')!({ question: 'Publish?', content_id: 'c1', idempotency_key: 'run:c1' });
    expect(result.isError).not.toBe(true);
    expect(db.decision.create).toHaveBeenCalledWith({ data: expect.objectContaining({ contentId: 'c1', idempotencyKey: 'run:c1', createdBy: 'mcp' }) });
  });

  it('create_decision without idempotency_key dedupes only against pending decisions', async () => {
    const answered = { ...ROW, id: 'd_old', status: 'answered' };
    db.decision.findFirst.mockImplementation(async (args: { where: { status?: string } }) => (args.where.status === 'pending' ? null : answered));
    db.decision.findMany.mockResolvedValue([{ idempotencyKey: 'x' }]);
    db.decision.create.mockResolvedValue({ ...ROW, id: 'd_new' });
    const result = await tools().get('create_decision')!({ question: "Approve next week's plan?" });
    expect(JSON.parse(result.content[0].text)).toMatchObject({ id: 'd_new', created: true });
    expect(db.decision.create).toHaveBeenCalledWith({ data: expect.objectContaining({ idempotencyKey: expect.stringMatching(/^auto:[0-9a-f]{40}#2$/) }) });
  });

  it('create_decision without idempotency_key, about an artifact or with an action: answered still counts until done', async () => {
    const answered = { ...ROW, id: 'd_answered', status: 'answered', artifactId: 'a1' };
    db.decision.findFirst.mockImplementation(async (args: { where: { status?: unknown } }) =>
      JSON.stringify(args.where.status) === JSON.stringify({ in: ['pending', 'answered'] }) ? answered : null
    );
    for (const extra of [{ artifact_id: 'a1' }, { content_id: 'c1' }, { action: { skill: 'publish', params: {} } }]) {
      const result = await tools().get('create_decision')!({ question: 'Publish it?', ...extra });
      expect(JSON.parse(result.content[0].text)).toMatchObject({ id: 'd_answered', created: false });
    }
    expect(db.decision.create).not.toHaveBeenCalled();
  });

  it('create_decision refuses a caller key Quiver reserves', async () => {
    for (const key of ['auto:mine', 'plan#2', 'score:a1:between']) {
      const result = await tools().get('create_decision')!({ question: 'Ship?', idempotency_key: key });
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toMatch(/idempotency_key .* is reserved/);
    }
    expect(db.decision.create).not.toHaveBeenCalled();
  });

  it('list_decisions filters by status and since', async () => {
    db.decision.findMany.mockResolvedValue([]);
    await tools().get('list_decisions')!({ status: 'answered', since: '2026-11-01T00:00:00Z' });
    expect(db.decision.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { status: 'answered', createdAt: { gte: new Date('2026-11-01T00:00:00Z') } } })
    );
  });

  it('answer_decision validates the answer against the type', async () => {
    db.decision.findFirst.mockResolvedValue(ROW);
    const result = await tools().get('answer_decision')!({ id: 'd1', answer: { choice: 'pick', text: 'a' } });
    expect(result.isError).toBe(true);
    expect(db.decision.updateMany).not.toHaveBeenCalled();
  });

  it('complete_decision stores the note', async () => {
    db.decision.updateMany.mockResolvedValue({ count: 1 });
    db.decision.findFirst.mockResolvedValue({ ...ROW, status: 'done' });
    await tools().get('complete_decision')!({ id: 'd1', result_url: 'https://x.dev/p', note: 'Ran after 30 hours' });
    expect(db.decision.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 'd1', status: 'answered' }, data: expect.objectContaining({ completionNote: 'Ran after 30 hours', status: 'done' }) })
    );
  });
});
