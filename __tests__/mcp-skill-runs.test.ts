/**
 * Tests for run records on the Artemis skill tools: get_skill opens a run
 * with its host and the runner args (lib/db/agent-runs.ts startRun, mocked),
 * a refused runner run still returns the skill with `refused: { reason }`,
 * and save_artifact / save_content carry `run_id` onto what they write.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

const h = vi.hoisted(() => ({
  startRun: vi.fn(),
  getRun: vi.fn(),
  createArtifact: vi.fn(),
  createContentPiece: vi.fn(),
}));

vi.mock('@modelcontextprotocol/sdk/server/mcp.js', () => {
  class ResourceTemplate {}
  class MockMcpServer {
    handlers = new Map<string, (args: unknown) => unknown>();
    tool(name: string, ...rest: unknown[]) {
      this.handlers.set(name, rest[rest.length - 1] as (args: unknown) => unknown);
    }
    prompt() {}
    resource() {}
  }
  return { McpServer: MockMcpServer, ResourceTemplate };
});
vi.mock('@/lib/db/agent-runs', () => ({
  startRun: (...a: unknown[]) => h.startRun(...a),
  getRun: (...a: unknown[]) => h.getRun(...a),
}));
vi.mock('@/lib/db/integrations', () => ({ getIntegrations: async () => ({}) }));
vi.mock('@/lib/db/artifacts', () => ({
  getArtifacts: async () => [],
  getArtifact: vi.fn(),
  createArtifact: (...a: unknown[]) => h.createArtifact(...a),
  createArtifactVersion: vi.fn(),
  updateArtifact: vi.fn(),
  transitionArtifactStatus: vi.fn(),
  deleteArtifact: vi.fn(),
}));
vi.mock('@/lib/db', () => ({
  prisma: { artifact: { findFirst: vi.fn(async () => null) }, contentPiece: { findFirst: vi.fn(async () => null) } },
}));
vi.mock('../mcp/lib/resolvers.js', () => ({ resolveCampaignId: vi.fn(async () => 'campaign-1') }));
vi.mock('@/lib/db/context', () => ({ getActiveContext: vi.fn(async () => null) }));
vi.mock('@/lib/db/content', () => ({
  createContentPiece: (...a: unknown[]) => h.createContentPiece(...a),
  updateContentPiece: vi.fn(),
  getContentPiece: vi.fn(),
  getContentPieceBySlug: vi.fn(),
  getContentPieces: vi.fn(),
  addDistribution: vi.fn(),
  addMetricSnapshot: vi.fn(),
  getMetricSnapshots: vi.fn(),
  generateSlug: vi.fn(async (s: string) => s),
  getContentPerformanceSignal: vi.fn(),
  findContentPiecesByTitle: vi.fn(),
  getContentPiecesForCalendar: vi.fn(),
  deleteContentPiece: vi.fn(),
}));

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { registerSkillTools } from '@/mcp/tools/skills';
import { registerArtifactTools } from '@/mcp/tools/artifacts';
import { registerContentTools } from '@/mcp/tools/content';

const memoExample = readFileSync(join(process.cwd(), 'skills/positioning-memo/references/example-lumen-relay.md'), 'utf8');

type Handler = (args: unknown) => Promise<{ content: { text: string }[]; isError?: boolean }>;

function handlers(role: 'full' | 'readonly' = 'full'): Map<string, Handler> {
  const s = new McpServer({ name: 't', version: '0' }) as unknown as { handlers: Map<string, Handler> };
  registerSkillTools(s as unknown as McpServer, { toolNames: () => [], role });
  registerArtifactTools(s as unknown as McpServer);
  registerContentTools(s as unknown as McpServer);
  return s.handlers;
}

async function call(tool: string, args: unknown, role: 'full' | 'readonly' = 'full') {
  const res = await handlers(role).get(tool)!(args);
  return { isError: res.isError === true, text: res.content[0].text };
}

beforeEach(() => {
  vi.clearAllMocks();
  h.startRun.mockResolvedValue({ runId: 'run_1', expiredRunIds: [], lockExpiredDecisionIds: [] });
  h.getRun.mockResolvedValue({ id: 'run_1', job: 'positioning-memo', skill: 'positioning-memo', status: 'running', host: 'claude-app' });
  h.createArtifact.mockImplementation(async (d: object) => ({ id: 'art_1', ...d }));
  h.createContentPiece.mockImplementation(async (d: object) => ({ id: 'cp_1', slug: 's', ...d }));
});

describe('get_skill opens a run', () => {
  it('opens a claude-app run named for the skill by default', async () => {
    const body = JSON.parse((await call('get_skill', { name: 'positioning-memo' })).text);
    expect(h.startRun).toHaveBeenCalledWith({
      job: 'positioning-memo',
      host: 'claude-app',
      timeoutSec: undefined,
      schedule: 'other',
      force: false,
      startedBy: 'mcp',
      skill: 'positioning-memo',
    });
    expect(body.run_id).toBe('run_1');
    expect(body.expired_run_ids).toEqual([]);
    expect(body).not.toHaveProperty('refused');
  });

  it('passes the runner args through: job, timeout_sec, schedule, force', async () => {
    await call('get_skill', { name: 'weekly-report', host: 'runner', job: 'monday-report', timeout_sec: 900, schedule: 'weekly', force: true });
    expect(h.startRun).toHaveBeenCalledWith(
      expect.objectContaining({ job: 'monday-report', host: 'runner', timeoutSec: 900, schedule: 'weekly', force: true, skill: 'weekly-report' })
    );
  });

  it('returns the skill with run_id null and refused: { reason } when the runner is refused, never an error', async () => {
    h.startRun.mockResolvedValue({ refused: true, reason: 'already_ran_today', expiredRunIds: ['run_old'], lockExpiredDecisionIds: [] });
    const { isError, text } = await call('get_skill', { name: 'weekly-report', host: 'runner', timeout_sec: 600, schedule: 'daily' });
    expect(isError).toBe(false);
    const body = JSON.parse(text);
    expect(body.run_id).toBeNull();
    expect(body.refused).toEqual({ reason: 'already_ran_today' });
    expect(body.expired_run_ids).toEqual(['run_old']);
    expect(body.skill).toContain('weekly');
  });

  it.each(['paused', 'locked'])('reports a %s refusal the same way', async (reason) => {
    h.startRun.mockResolvedValue({ refused: true, reason, expiredRunIds: [], lockExpiredDecisionIds: [] });
    const body = JSON.parse((await call('get_skill', { name: 'weekly-report', host: 'runner', timeout_sec: 60 })).text);
    expect(body.refused).toEqual({ reason });
  });

  it('returns the expired run ids a start failed', async () => {
    h.startRun.mockResolvedValue({ runId: 'run_2', expiredRunIds: ['run_dead'], lockExpiredDecisionIds: ['dec_1'] });
    const body = JSON.parse((await call('get_skill', { name: 'weekly-report', host: 'runner', timeout_sec: 60 })).text);
    expect(body.run_id).toBe('run_2');
    expect(body.expired_run_ids).toEqual(['run_dead']);
  });

  it('opens no run for an adapter', async () => {
    const body = JSON.parse((await call('get_skill', { name: 'crm-hubspot' })).text);
    expect(body.run_id).toBeNull();
    expect(h.startRun).not.toHaveBeenCalled();
  });

  it('refuses a runner run with no timeout', async () => {
    const noTimeout = await call('get_skill', { name: 'weekly-report', host: 'runner' });
    expect(noTimeout.isError).toBe(true);
    expect(noTimeout.text).toMatch(/timeout_sec/);
    expect(h.startRun).not.toHaveBeenCalled();
  });

  it('ignores force off the runner: a claude-app run is never refused anyway', async () => {
    const body = JSON.parse((await call('get_skill', { name: 'weekly-report', force: true })).text);
    expect(body.run_id).toBe('run_1');
    expect(h.startRun).toHaveBeenCalledWith(expect.objectContaining({ host: 'claude-app', force: false }));
  });

  it('refuses a job name that is not a slug', async () => {
    const { isError, text } = await call('get_skill', { name: 'weekly-report', job: 'Bad Job!' });
    expect(isError).toBe(true);
    expect(text).toMatch(/job/);
  });
});

describe('the read-only key', () => {
  it('gets the skill with no run opened and nothing written', async () => {
    const body = JSON.parse((await call('get_skill', { name: 'positioning-memo' }, 'readonly')).text);
    expect(body.run_id).toBeNull();
    expect(body.expired_run_ids).toEqual([]);
    expect(body.skill).toContain('# Positioning memo');
    expect(h.startRun).not.toHaveBeenCalled();
  });
});

describe('save tools carry run_id', () => {
  it('save_artifact stores the run id', async () => {
    const { isError } = await call('save_artifact', { title: 'Memo', type: 'other', content: memoExample, run_id: 'run_1' });
    expect(isError).toBe(false);
    expect(h.getRun).toHaveBeenCalledWith('run_1');
    expect(h.createArtifact).toHaveBeenCalledWith(expect.objectContaining({ runId: 'run_1' }));
  });

  it('save_artifact and save_content refuse a run that is no longer running', async () => {
    h.getRun.mockResolvedValue({ id: 'run_1', job: 'j', skill: 'positioning-memo', status: 'done', host: 'claude-app' });
    const artifact = await call('save_artifact', { title: 'Memo', type: 'other', content: '# Memo', run_id: 'run_1' });
    expect(artifact.isError).toBe(true);
    expect(artifact.text).toMatch(/Run 'run_1' is done/);
    const content = await call('save_content', { title: 'Post', body: 'Body', content_type: 'blog_post', status: 'draft', run_id: 'run_1' });
    expect(content.isError).toBe(true);
    expect(h.createArtifact).not.toHaveBeenCalled();
    expect(h.createContentPiece).not.toHaveBeenCalled();
  });

  it('save_artifact refuses a run that is not in the workspace', async () => {
    h.getRun.mockResolvedValue(null);
    const { isError, text } = await call('save_artifact', { title: 'Memo', type: 'positioning', content: '# Memo', run_id: 'run_x' });
    expect(isError).toBe(true);
    expect(text).toMatch(/No run 'run_x'/);
    expect(h.createArtifact).not.toHaveBeenCalled();
  });

  it('save_content stores the run id', async () => {
    const { isError } = await call('save_content', { title: 'Post', body: 'Body', content_type: 'blog_post', status: 'draft', run_id: 'run_1' });
    expect(isError).toBe(false);
    expect(h.createContentPiece).toHaveBeenCalledWith(expect.objectContaining({ runId: 'run_1' }));
  });



  it('save_content with a run_id and an explicit output_type runs that template\'s shape check', async () => {
    const { isError, text } = await call('save_content', { title: 'Post', body: '## 1. Decision\nB.\n', content_type: 'blog_post', status: 'draft', run_id: 'run_1', output_type: 'positioning-memo' });
    expect(isError).toBe(true);
    expect(JSON.parse(text)).toMatchObject({ error: 'missing_sections', output_type: 'positioning-memo' });
    expect(h.createContentPiece).not.toHaveBeenCalled();
    expect((await call('save_content', { title: 'Post', body: memoExample, content_type: 'blog_post', status: 'draft', run_id: 'run_1', output_type: 'positioning-memo' })).isError).toBe(false);
  });
  it('save_content with a skill_used runs the same check, and says to load the skill', async () => {
    const { isError, text } = await call('save_content', { title: 'Post', body: 'Body', content_type: 'blog_post', status: 'draft', skill_used: 'artemis:positioning-memo' });
    expect(isError).toBe(true);
    expect(JSON.parse(text).message).toMatch(/get_skill/);
    expect(h.createContentPiece).not.toHaveBeenCalled();
  });

  it('save_content never publishes over MCP: draft or review only', async () => {
    for (const status of ['published', 'approved']) {
      const res = await call('save_content', { title: 'Post', body: 'Body', content_type: 'blog_post', status });
      expect(res.isError, status).toBe(true);
      expect(res.text).toMatch(/published only in the Quiver app/);
    }
    expect(h.createContentPiece).not.toHaveBeenCalled();
    expect((await call('save_content', { title: 'Post', body: 'Body', content_type: 'blog_post', status: 'review' })).isError).toBe(false);
  });

  it('update_content cannot move a piece to approved or published over MCP', async () => {
    for (const status of ['published', 'approved']) {
      const res = await call('update_content', { content_id: 'cp_1', status });
      expect(res.isError, status).toBe(true);
      expect(res.text).toMatch(/published only in the Quiver app/);
    }
  });

  it('save_content without run_id stores none', async () => {
    await call('save_content', { title: 'Post', body: 'Body', content_type: 'blog_post', status: 'draft' });
    expect(h.getRun).not.toHaveBeenCalled();
    expect(h.createContentPiece).toHaveBeenCalledWith(expect.objectContaining({ runId: undefined }));
  });
});
