/**
 * Tests for rubric artifacts: the body's validation and normalization
 * (lib/artifacts/rubric.ts), rubric selection for get_rubric (audience
 * first, then general, then any), the MCP get_rubric tool, and the write
 * rule on PATCH /api/artifacts/[id] (a rubric's body must stay valid).
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('next/server', () => ({ NextResponse: { json: (b: unknown, i?: ResponseInit) => Response.json(b, i) } }));
vi.mock('@/lib/auth', () => ({ requireRole: vi.fn().mockResolvedValue({ id: 'user-1', role: 'member' }) }));
const getArtifacts = vi.fn();
vi.mock('@/lib/db/artifacts', () => ({
  getArtifact: vi.fn(),
  updateArtifact: vi.fn(async () => ({ id: 'art-1' })),
  getArtifacts: (...a: unknown[]) => getArtifacts(...a),
}));
vi.mock('@/lib/db', () => ({ prisma: { artifact: { update: vi.fn() } } }));
vi.mock('@modelcontextprotocol/sdk/server/mcp.js', () => {
  class MockMcpServer {
    handlers = new Map<string, (args: unknown) => unknown>();
    tool(name: string, ...rest: unknown[]) {
      this.handlers.set(name, rest[rest.length - 1] as (args: unknown) => unknown);
    }
  }
  return { McpServer: MockMcpServer };
});

import { checkArtifactContent, parseRubric, selectRubric, serializeRubric } from '@/lib/artifacts/rubric';
import { registerRubricTools } from '@/mcp/tools/rubrics';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { PATCH } from '@/app/api/artifacts/[id]/route';
import { getArtifact, updateArtifact } from '@/lib/db/artifacts';
import { ARTIFACT_TYPES } from '@/types';

const guide = { '0': 'Missing', '2': 'Generic', '4': 'Specific', '5': 'Specific and proven' };
const RUBRIC = {
  output_type: 'content-draft',
  dimensions: [{ name: 'Specificity', scored: 'Named customers and numbers', guide, maps_to: 'First Value' }],
  sure_yes: ['Names a real customer result'],
  sure_no: ['Invents a statistic'],
  high: 8,
  low: 5,
  shape_prompt: 'Say where the strengths and gaps cluster.',
  shipped: true,
};

function body(overrides: Record<string, unknown> = {}) {
  return JSON.stringify({ ...RUBRIC, ...overrides });
}

describe('parseRubric', () => {
  it('accepts a full rubric and a fenced one', () => {
    const parsed = parseRubric(body({ audience: 'Platform-Engineers' }));
    expect(parsed.ok && parsed.rubric).toMatchObject({ output_type: 'content-draft', audience: 'platform-engineers', high: 8, shipped: true });
    expect(parseRubric('```json\n' + body() + '\n```').ok).toBe(true);
  });

  it('lists every problem', () => {
    const parsed = parseRubric(
      JSON.stringify({ output_type: 'Bad Type', dimensions: [{ name: 'x', guide: { '0': 'a' } }], high: 3, low: 5 })
    );
    expect(parsed.ok).toBe(false);
    if (parsed.ok) return;
    expect(parsed.errors.join(' ')).toMatch(/output_type/);
    expect(parsed.errors.join(' ')).toMatch(/guide\.2/);
    expect(parsed.errors.join(' ')).toMatch(/low is below high/);
    expect(parsed.errors.join(' ')).toMatch(/shape_prompt/);
    expect(parseRubric('not json').ok).toBe(false);
    expect(parseRubric(body({ dimensions: [] })).ok).toBe(false);
    expect(parseRubric(body({ high: 'eight' })).ok).toBe(false);
  });

  it('normalizes on write and passes other artifact types through', () => {
    const checked = checkArtifactContent('rubric', body({ extra: 'dropped' }));
    expect(checked.ok).toBe(true);
    if (checked.ok) expect(JSON.parse(checked.content)).not.toHaveProperty('extra');
    expect(checkArtifactContent('rubric', '{}').ok).toBe(false);
    expect(checkArtifactContent('copywriting', 'anything')).toEqual({ ok: true, content: 'anything' });
    expect(ARTIFACT_TYPES).toContain('rubric');
  });
});

describe('selectRubric', () => {
  const r = (id: string, audience: string | null, updatedAt: string, outputType = 'content-draft') => ({
    id,
    title: id,
    updatedAt,
    content: body({ audience, output_type: outputType }),
  });
  const candidates = [
    r('general-old', null, '2026-01-01'),
    r('general-new', null, '2026-06-01'),
    r('devs', 'devs', '2026-02-01'),
    r('founders', 'founders', '2026-07-01'),
    r('other-type', null, '2026-08-01', 'launch'),
    { id: 'broken', title: 'b', updatedAt: '2026-09-01', content: '{' },
  ];

  it('prefers the audience, then the newest general, then any', () => {
    expect(selectRubric(candidates, 'content-draft', 'devs')).toMatchObject({ artifactId: 'devs', match: 'audience' });
    expect(selectRubric(candidates, 'content-draft', 'nobody')).toMatchObject({ artifactId: 'general-new', match: 'general' });
    expect(selectRubric(candidates, 'content-draft')).toMatchObject({ artifactId: 'general-new' });
    expect(selectRubric([r('devs', 'devs', '2026-01-01')], 'content-draft')).toMatchObject({ match: 'other_audience' });
    expect(selectRubric(candidates, 'nope')).toBeNull();
  });
});

describe('get_rubric', () => {
  function handler() {
    const server = new McpServer({ name: 't', version: '0' }) as unknown as {
      handlers: Map<string, (a: unknown) => Promise<{ content: { text: string }[]; isError?: boolean }>>;
    };
    registerRubricTools(server as unknown as McpServer);
    return server.handlers.get('get_rubric')!;
  }

  beforeEach(() => getArtifacts.mockReset());

  it('reads non-archived rubric artifacts in the workspace and returns the selected one', async () => {
    const parsed = parseRubric(body());
    if (!parsed.ok) throw new Error('fixture must parse');
    getArtifacts.mockResolvedValue([{ id: 'a1', title: 'Drafts', updatedAt: '2026-01-01', content: serializeRubric(parsed.rubric) }]);
    const result = await handler()({ output_type: 'content-draft' });
    expect(getArtifacts).toHaveBeenCalledWith({ type: 'rubric', excludeArchived: true });
    expect(JSON.parse(result.content[0].text)).toMatchObject({ artifact_id: 'a1', output_type: 'content-draft', high: 8 });
  });

  it('says to create one when none matches', async () => {
    getArtifacts.mockResolvedValue([]);
    const result = await handler()({ output_type: 'content-draft' });
    expect(result.isError).toBe(true);
    expect(result.content[0].text).toMatch(/save_artifact/);
  });
});

describe('PATCH /api/artifacts/[id] on a rubric', () => {
  const RUBRIC_ARTIFACT = { id: 'art-1', type: 'rubric', content: body(), title: 'R', status: 'draft' };
  const patch = (payload: unknown) =>
    PATCH(new Request('http://localhost/api/artifacts/art-1', { method: 'PATCH', body: JSON.stringify(payload) }), { params: { id: 'art-1' } });

  beforeEach(() => {
    vi.mocked(getArtifact).mockResolvedValue(RUBRIC_ARTIFACT as never);
    vi.mocked(updateArtifact).mockClear();
  });

  it('refuses content that is not a valid rubric', async () => {
    const res = await patch({ content: '# just prose' });
    expect(res.status).toBe(400);
    expect(updateArtifact).not.toHaveBeenCalled();
  });

  it('stores a valid edit normalized', async () => {
    const res = await patch({ content: body({ high: 9 }) });
    expect(res.status).toBe(200);
    const written = vi.mocked(updateArtifact).mock.calls[0][1] as { content: string };
    expect(JSON.parse(written.content).high).toBe(9);
  });

  it('refuses switching another artifact to rubric when its body is not one', async () => {
    vi.mocked(getArtifact).mockResolvedValue({ ...RUBRIC_ARTIFACT, type: 'copywriting', content: '# prose' } as never);
    const res = await patch({ type: 'rubric' });
    expect(res.status).toBe(400);
  });
});
