/**
 * Rubric bodies and scores on the MCP artifact tools (mcp/tools/artifacts.ts).
 *
 * What this verifies:
 *   - save_artifact with type "rubric" refuses a body that is not a valid
 *     rubric and stores a valid one normalized.
 *   - update_artifact with only `score` stores the score on the artifact in
 *     place: no new version, the same id.
 *   - update_artifact with new content and a score puts the score on the new
 *     version; new content without a score starts the version unscored.
 *   - an invalid score is refused before anything is written.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@modelcontextprotocol/sdk/server/mcp.js', () => {
  class MockMcpServer {
    handlers = new Map<string, (args: unknown) => unknown>();
    tool(name: string, ...rest: unknown[]) {
      this.handlers.set(name, rest[rest.length - 1] as (args: unknown) => unknown);
    }
  }
  return { McpServer: MockMcpServer };
});

vi.mock('@/lib/db', () => ({
  prisma: {
    artifact: { findFirst: vi.fn(async () => null), findUnique: vi.fn(), update: vi.fn() },
    decision: { updateMany: vi.fn(async () => ({ count: 0 })) },
  },
}));

vi.mock('@/lib/db/artifacts', () => ({
  getArtifact: vi.fn(),
  getArtifacts: vi.fn(async () => []),
  createArtifact: vi.fn(async (data: Record<string, unknown>) => ({ id: 'new-1', ...data })),
  createArtifactVersion: vi.fn(async () => ({ id: 'v2' })),
  updateArtifact: vi.fn(async (id: string) => ({ id })),
  transitionArtifactStatus: vi.fn(),
  deleteArtifact: vi.fn(),
}));

// A score is routed like a save: the decision service is stubbed.
vi.mock('@/lib/decisions/service', () => ({ raiseDecision: vi.fn(async () => ({ ok: true, decision: { id: 'dec_1' }, created: true })) }));
vi.mock('@/lib/db/agent-runs', () => ({ getRun: vi.fn(async () => null), startRun: vi.fn() }));
vi.mock('../mcp/lib/resolvers.js', () => ({ resolveCampaignId: vi.fn(async () => 'campaign-1') }));

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { registerArtifactTools } from '@/mcp/tools/artifacts';
import { createArtifact, createArtifactVersion, getArtifact, updateArtifact } from '@/lib/db/artifacts';

type Result = { content: { text: string }[]; isError?: boolean };
type Handler = (args: unknown) => Promise<Result>;

function handlers(): Map<string, Handler> {
  const server = new McpServer({ name: 't', version: '0' }) as unknown as { handlers: Map<string, Handler> };
  registerArtifactTools(server as unknown as McpServer);
  return server.handlers;
}

const guide = { '0': 'Missing', '2': 'Generic', '4': 'Specific', '5': 'Proven' };
const RUBRIC = {
  output_type: 'content-draft',
  dimensions: [{ name: 'Specificity', scored: 'Names and numbers', guide }],
  sure_yes: [],
  sure_no: [],
  high: 8,
  low: 5,
  shape_prompt: 'Say where the gaps cluster.',
};

const EXISTING = { id: 'art-1', title: 'Draft', type: 'copywriting', content: '# Draft', tags: [], skillUsed: null };

beforeEach(() => {
  vi.mocked(createArtifact).mockClear();
  vi.mocked(createArtifactVersion).mockClear();
  vi.mocked(updateArtifact).mockClear();
  vi.mocked(getArtifact).mockResolvedValue(EXISTING as never);
});

describe('save_artifact with type rubric', () => {
  it('refuses a body that is not a rubric', async () => {
    const result = await handlers().get('save_artifact')!({ title: 'R', type: 'rubric', content: '# prose' });
    expect(result.isError).toBe(true);
    expect(result.content[0].text).toMatch(/Not a valid rubric/);
    expect(createArtifact).not.toHaveBeenCalled();
  });

  it('stores a valid rubric normalized', async () => {
    const result = await handlers().get('save_artifact')!({
      title: 'R',
      type: 'rubric',
      content: JSON.stringify({ ...RUBRIC, extra: 'dropped' }),
    });
    expect(result.isError).toBeUndefined();
    const stored = vi.mocked(createArtifact).mock.calls[0][0] as { content: string };
    expect(JSON.parse(stored.content)).not.toHaveProperty('extra');
    expect(JSON.parse(stored.content).high).toBe(8);
  });
});

describe('update_artifact with a score', () => {
  const score = { value: 7, max: 10, rubric_output_type: 'content-draft', reason: 'Close' };

  it('stores a score alone in place, with no new version', async () => {
    const result = await handlers().get('update_artifact')!({ artifact_id: 'art-1', score });
    expect(result.isError).toBeUndefined();
    expect(createArtifactVersion).not.toHaveBeenCalled();
    const [id, data] = vi.mocked(updateArtifact).mock.calls[0] as [string, { score: Record<string, unknown> }];
    expect(id).toBe('art-1');
    expect(data.score).toMatchObject({ value: 7, max: 10, rubric_output_type: 'content-draft', scoredBy: 'mcp', sure_no_hits: [] });
  });

  it('puts the score on the new version when the content changes', async () => {
    await handlers().get('update_artifact')!({ artifact_id: 'art-1', content: '# New', score });
    const data = vi.mocked(createArtifactVersion).mock.calls[0][1] as { score?: Record<string, unknown> };
    expect(data.score).toMatchObject({ value: 7 });
  });

  it('starts a new version unscored when no score is given', async () => {
    await handlers().get('update_artifact')!({ artifact_id: 'art-1', content: '# New' });
    const data = vi.mocked(createArtifactVersion).mock.calls[0][1] as { score?: unknown };
    expect(data.score).toBeUndefined();
  });

  it('refuses a score over its max', async () => {
    const result = await handlers().get('update_artifact')!({ artifact_id: 'art-1', score: { ...score, value: 11 } });
    expect(result.isError).toBe(true);
    expect(result.content[0].text).toMatch(/Invalid score/);
    expect(updateArtifact).not.toHaveBeenCalled();
  });

  it('keeps a rubric artifact a valid rubric', async () => {
    vi.mocked(getArtifact).mockResolvedValue({ ...EXISTING, type: 'rubric', content: JSON.stringify(RUBRIC) } as never);
    const result = await handlers().get('update_artifact')!({ artifact_id: 'art-1', content: '# prose' });
    expect(result.isError).toBe(true);
    expect(createArtifactVersion).not.toHaveBeenCalled();
  });
});
