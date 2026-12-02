/**
 * Tests for the rules the MCP handlers enforce in code for skill
 * deliverables: deliverable shape (lib/skills/shape.ts), rubric score lines
 * (lib/skills/score-routing.ts and save_artifact), the score decisions keyed
 * in code, the output_type checks (lib/skills/output-types.ts), and the
 * same rules on update_artifact, update_artifact_status and save_content.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

const h = vi.hoisted(() => ({
  getArtifacts: vi.fn(),
  getArtifact: vi.fn(),
  findUnique: vi.fn(),
  findFirst: vi.fn(async () => null),
  updateArtifact: vi.fn(),
  createArtifactVersion: vi.fn(),
  transitionArtifactStatus: vi.fn(),
  createArtifact: vi.fn(),
  getRun: vi.fn(),
  raiseDecision: vi.fn(),
  supersedePendingDecisionsLocked: vi.fn(async () => 0),
  installed: [] as { id: string; name: string; description: string; skillContent: string; references: unknown; isEnabled: boolean }[],
  reads: [] as string[],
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
vi.mock('@/lib/db', () => ({
  prisma: {
    artifact: { findFirst: (...a: unknown[]) => h.findFirst(...a), findUnique: (...a: unknown[]) => h.findUnique(...a) },
    contentPiece: { findFirst: vi.fn(async () => null) },
  },
}));
vi.mock('@/lib/db/agent-runs', () => ({ getRun: (...a: unknown[]) => h.getRun(...a), startRun: vi.fn() }));
vi.mock('@/lib/db/decisions', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/db/decisions')>()),
  supersedePendingDecisionsLocked: (...a: unknown[]) => h.supersedePendingDecisionsLocked(...a),
}));
vi.mock('@/lib/decisions/service', () => ({ raiseDecision: (...a: unknown[]) => h.raiseDecision(...a) }));
vi.mock('@/lib/db/installed-skills', () => ({
  getEnabledInstalledSkillRows: async () => h.reads.push('rows') && h.installed.filter((r) => r.isEnabled),
  getEnabledInstalledSkillBodies: async () => h.reads.push('bodies') && h.installed.filter((r) => r.isEnabled).map(({ name, description, skillContent }) => ({ name, description, skillContent })),
}));
vi.mock('../mcp/lib/resolvers.js', () => ({ resolveCampaignId: vi.fn(async () => 'campaign-1') }));
vi.mock('@/lib/db/context', () => ({ getActiveContext: vi.fn(async () => null) }));
vi.mock('@/lib/db/artifacts', () => ({
  getArtifacts: (...a: unknown[]) => h.getArtifacts(...a),
  getArtifact: (...a: unknown[]) => h.getArtifact(...a),
  createArtifact: (...a: unknown[]) => h.createArtifact(...a),
  createArtifactVersion: (...a: unknown[]) => h.createArtifactVersion(...a),
  updateArtifact: (...a: unknown[]) => h.updateArtifact(...a),
  transitionArtifactStatus: (...a: unknown[]) => h.transitionArtifactStatus(...a),
  deleteArtifact: vi.fn(),
}));

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { getCatalog, readCatalogFile } from '@/lib/skills/catalog';
import { missingSections, requiredSections, templateForOutputType } from '@/lib/skills/shape';
import { routeScore, shippedThresholds, scoreDecisionKey } from '@/lib/skills/score-routing';
import { buildDecisionKey } from '@/lib/decisions/idempotency';
import { registerArtifactTools } from '@/mcp/tools/artifacts';
import { registerContentTools } from '@/mcp/tools/content';

type Handler = (args: unknown) => Promise<{ content: { text: string }[]; isError?: boolean }>;

function tools(register: (s: McpServer) => void): Map<string, Handler> {
  const s = new McpServer({ name: 't', version: '0' });
  register(s);
  return (s as unknown as { handlers: Map<string, Handler> }).handlers;
}

async function call(map: Map<string, Handler>, tool: string, args: unknown) {
  const res = await map.get(tool)!(args);
  return { isError: res.isError === true, text: res.content[0].text };
}

const catalog = getCatalog();
const memoTemplate = readFileSync(join(process.cwd(), 'skills/positioning-memo/references/positioning-memo-template.md'), 'utf8');
const memoExample = readFileSync(join(process.cwd(), 'skills/positioning-memo/references/example-lumen-relay.md'), 'utf8');
const assetAuditExample = readFileSync(join(process.cwd(), 'skills/competitors/references/example-spoolhouse.md'), 'utf8');
const comparisonExample = readFileSync(join(process.cwd(), 'skills/competitors/references/example-quillbase.md'), 'utf8');

const BRIEF_SKILL = [
  '---',
  'name: brief-writer',
  'description: Writes launch briefs.',
  'metadata:',
  '  artemis-output-type: "launch-brief"',
  '  artemis-reads: "positioning"',
  '  artemis-writes: "artifact"',
  '  artemis-public: "false"',
  '---',
  '# Brief writer',
].join('\n');
const BRIEF_RUBRIC = '---\noutput_type: launch-brief\nhigh: 80\nlow: 50\n---\n# Launch brief rubric\n';
const briefRow = (over: Partial<(typeof h.installed)[number]> = {}) => ({
  id: 'i1',
  name: 'brief-writer',
  description: 'Writes launch briefs.',
  skillContent: BRIEF_SKILL,
  references: [{ path: 'references/launch-brief-rubric.md', content: BRIEF_RUBRIC }],
  isEnabled: true,
  ...over,
});
const workspaceRubricArtifact = (outputType: string, high: number, low: number) => ({
  id: 'r1',
  title: 'Rubric',
  updatedAt: new Date(),
  content: JSON.stringify({
    output_type: outputType,
    dimensions: [{ name: 'a', scored: 'b', guide: { 0: 'x', 2: 'x', 4: 'x', 5: 'x' } }],
    high,
    low,
    shape_prompt: 'p',
  }),
});

beforeEach(() => {
  vi.clearAllMocks();
  h.installed = [];
  h.reads = [];
  h.getArtifacts.mockResolvedValue([]);
  h.getRun.mockResolvedValue({ id: 'run_1', job: 'positioning-memo', skill: 'positioning-memo', status: 'running', host: 'claude-app' });
  h.createArtifact.mockImplementation(async (d: { status?: string }) => ({ id: 'art_1', status: d.status ?? 'draft', ...d }));
  h.createArtifactVersion.mockImplementation(async () => ({ id: 'art_v2' }));
  h.updateArtifact.mockImplementation(async (id: string) => ({ id }));
  h.raiseDecision.mockResolvedValue({ ok: true, decision: { id: 'dec_1' }, created: true });
  h.findFirst.mockResolvedValue(null);
});

describe('shape', () => {
  it('requires every specified template section except the title block and conditional ones', () => {
    const sections = requiredSections(memoTemplate);
    expect(sections[0]).toBe('1. Decision');
    expect(sections).toContain('Open decisions');
    expect(sections).not.toContain('Title block');
    const t = '## A\n- **Purpose:** x\n## B (optional)\n- **Purpose:** y\n## Notes for the writer\nno purpose here\n';
    expect(requiredSections(t)).toEqual(['A']);
  });

  it('matches headings by name, ignoring numbering, case and level; "A or B" accepts either', () => {
    const t = '## 1. Decision\n**Purpose:** a\n## 5. Slide content or workshop plan\n**Purpose:** b\n';
    expect(missingSections(t, '# Doc\n### decision\n## 5) Slide content\n')).toEqual([]);
    expect(missingSections(t, '## Decision summary\n')).toEqual(['5. Slide content or workshop plan']);
    expect(missingSections(t, '```\n## 1. Decision\n```\n')).toEqual(['1. Decision', '5. Slide content or workshop plan']);
  });

  it('treats a section as optional when its heading says (optional) or its Purpose or Voice notes say to leave it out', () => {
    const t = [
      '## A', '- **Purpose:** x',
      '## B (optional)', '- **Purpose:** y',
      '## C', '- **Purpose:** z', '- **Voice notes:** leave the section out when nothing is open. Never pad it.',
      '## D', '- **Purpose:** z', '- **Voice notes:** leave out until the revisit run.',
      '## E', '- **Purpose:** z', '- **Voice notes:** one line each. Leave out the section when nothing is missing.',
      '## F', '- **Purpose:** z', '- **Voice notes:** omit the section when nothing was held back.',
      '## G', '- **Purpose:** z', '- **Voice notes:** omitted when empty.',
      '## H', '- **Purpose:** only when the classification scored below the low line twice.',
      '## I', '- **Purpose:** z', '- **Voice notes:** never the value. Leave the section out when nothing was redacted, and say so in one line.',
      '## J', '- **Purpose:** z', '- **Voice notes:** the section can be omitted when empty.',
    ].join('\n');
    expect(requiredSections(t)).toEqual(['A']);
  });

  it('only an (optional) or conditional parenthetical in a heading makes a section optional', () => {
    const t = [
      '## A (internal)', '- **Purpose:** x',
      '## B (Playbook)', '- **Purpose:** x',
      '## C (optional)', '- **Purpose:** x',
      '## D (deep only)', '- **Purpose:** x',
      '## E (partner mode)', '- **Purpose:** x',
      '## F (only when more than one page is requested)', '- **Purpose:** x',
      '## G (if applicable)', '- **Purpose:** x',
      '## H', '- **Purpose:** x', '- **Voice notes:** leave the section out in define mode.',
    ].join('\n');
    expect(requiredSections(t)).toEqual(['A (internal)', 'B (Playbook)']);
  });

  it('a parenthetical naming a part the template defines is a mode, so optional', () => {
    const preamble = '# T\n\nIt produces two artifacts: the strategy (sections 1 to 2) and the playbook (section P1).\n\n';
    const t = preamble + ['## 1. Plan', '- **Purpose:** x', '## P1. Failure modes (Playbook)', '- **Purpose:** x', '## 2. Notes (internal)', '- **Purpose:** x'].join('\n');
    expect(requiredSections(t)).toEqual(['1. Plan', '2. Notes (internal)']);
    // Another heading's condition defines the mode too: "(multimodal only)" makes multimodal a mode.
    const v = ['## 3. Key moments (visual and multimodal)', '- **Purpose:** x', '## 8. Observations (multimodal only)', '- **Purpose:** x', '## 9. Sources', '- **Purpose:** x'].join('\n');
    expect(requiredSections(v)).toEqual(['9. Sources']);
  });

  it('a part counts only when the preamble names it as a separate part: "<part> (sections …)" or "sections … are <part>"', () => {
    const roadmap = '# T\n\nSections 1 and 2 are public. Sections 3 and 4 are internal and are saved as an artifact.\n\n';
    const r = roadmap + ['## 1. Post', '- **Purpose:** x', '## 3. Held back (internal)', '- **Purpose:** x'].join('\n');
    expect(requiredSections(r)).toEqual(['1. Post']);
    // A preamble that merely uses the word does not define a part.
    const mentions = '# T\n\nThe reader gets a short summary up top and the evidence below it.\n\n';
    const s = mentions + ['## 1. Findings', '- **Purpose:** x', '## 2. Recap (Summary)', '- **Purpose:** x', '## 3. Notes (evidence)', '- **Purpose:** x'].join('\n');
    expect(requiredSections(s)).toEqual(['1. Findings', '2. Recap (Summary)', '3. Notes (evidence)']);
  });

  it('a mode pair "A (mode) or B (mode)" is required: one of the two must be present', () => {
    const t = ['## 7. Market (investor mode) or What each side brings (partner mode)', '- **Purpose:** x', '## 8. Team', '- **Purpose:** x'].join('\n');
    expect(requiredSections(t)).toEqual(['7. Market (investor mode) or What each side brings (partner mode)', '8. Team']);
    expect(missingSections(t, '## 7. Market\n## 8. Team\n')).toEqual([]);
    expect(missingSections(t, '## 7. What each side brings\n## 8. Team\n')).toEqual([]);
    expect(missingSections(t, '## 8. Team\n')).toEqual(['7. Market (investor mode) or What each side brings (partner mode)']);
    // An "or" inside a parenthetical is not a pair: still a condition, still optional.
    expect(requiredSections('## 9. Transcript (transcript mode, or linked)\n- **Purpose:** x\n')).toEqual([]);
  });

  it('pitch: the ask/proposal and market/what-each-side-brings pairs are required one of two', () => {
    const template = templateForOutputType(catalog, 'pitch')!.template;
    const example = readFileSync(join(process.cwd(), 'skills/pitch/references/example-quillstream.md'), 'utf8');
    expect(missingSections(template, example)).toEqual([]);
    const partner = example.replace('## 7. Market and business model', '## 7. What each side brings').replace('## 10. The ask', '## 10. The proposal');
    expect(missingSections(template, partner)).toEqual([]);
    const neither = example.replace('## 7. Market and business model', '## 7. Numbers').replace('## 10. The ask', '## 10. Next');
    expect(missingSections(template, neither)).toEqual([
      '7. Market and business model (investor mode) or What each side brings (partner mode)',
      '10. The ask (investor mode) or The proposal (partner mode)',
    ]);
  });

  it('save_artifact refuses a pitch with neither the ask nor the proposal', async () => {
    const map = tools(registerArtifactTools);
    const example = readFileSync(join(process.cwd(), 'skills/pitch/references/example-quillstream.md'), 'utf8');
    const { isError, text } = await call(map, 'save_artifact', { title: 'Pitch', type: 'other', content: example.replace('## 10. The ask', '## 10. Next'), output_type: 'pitch' });
    expect(isError).toBe(true);
    expect(JSON.parse(text).missing).toEqual(['10. The ask (investor mode) or The proposal (partner mode)']);
  });

  it('keeps a section required when only its items may be left out', () => {
    const t = [
      '## A', '- **Purpose:** x', '- **Voice notes:** leave out any item that is not a real choice. Never pad it.',
      '## B', '- **Purpose:** x', '- **Voice notes:** "steady" themes are omitted.',
      '## C', '- **Purpose:** x', '- **Voice notes:** one decision per proposal in the call. Leave out nothing; never pad it.',
      '## D', '- **Purpose:** x', '- **Voice notes:** a skip names the existing artifact. A command confirmed only by the old README is left out.',
      '## E', '- **Purpose:** x', '- **Voice notes:** only problem_aware prompts; leave the table out and write "No gaps this run." when there are none.',
    ].join('\n');
    expect(requiredSections(t)).toEqual(['A', 'B', 'C', 'D', 'E']);
  });

  it('accepts the heading a section\'s Structure line names', () => {
    const t = '## 3. Contradictions and uncertainty\n- **Purpose:** x\n- **Structure:** `## Contradictions / uncertainty`, one bullet per disagreement.\n';
    expect(missingSections(t, '## Contradictions / uncertainty\n- none found\n')).toEqual([]);
    expect(missingSections(t, '## Contradictions and uncertainty\n')).toEqual([]);
    expect(missingSections(t, '## Gaps\n')).toEqual(['3. Contradictions and uncertainty']);
  });

  it('passes every shipped example against its own template, for every output type', () => {
    const failures: Record<string, string[]> = {};
    for (const entry of Array.from(catalog.skills.values())) {
      const examples = entry.references.filter((p) => p.startsWith('references/example-'));
      const templates = entry.outputTypes.length
        ? entry.outputTypes.map((t) => ({ name: t, found: templateForOutputType(catalog, t, entry.name) }))
        : entry.templatePath
          ? [{ name: entry.templatePath, found: { skill: entry.name, template: readCatalogFile(entry, entry.templatePath)! } }]
          : [];
      for (const { name, found } of templates) {
        if (!found) {
          failures[`${entry.name}:${name}`] = ['no template'];
          continue;
        }
        if (examples.length === 0) continue;
        // Each template has an example that carries every required section…
        const best = examples
          .map((p) => missingSections(found.template, readCatalogFile(entry, p)!))
          .sort((a, b) => a.length - b.length)[0];
        if (best.length) failures[`${entry.name}:${name}`] = best;
      }
      // …and each example fits one of its skill's templates.
      for (const p of examples) {
        if (templates.length === 0) continue;
        const fits = templates.some(({ found }) => found && missingSections(found.template, readCatalogFile(entry, p)!).length === 0);
        if (!fits) failures[`${entry.name}:${p}`] = ['fits no template'];
      }
    }
    expect(failures).toEqual({});
  });

  it('save_artifact refuses a deliverable missing sections, naming them, and says to load the skill without a run', async () => {
    const map = tools(registerArtifactTools);
    const draft = '# Positioning memo: devs\n## 1. Decision\nB.\n';
    const { isError, text } = await call(map, 'save_artifact', { title: 'Memo', type: 'positioning', content: draft, skill_used: 'artemis:positioning-memo' });
    expect(isError).toBe(true);
    const body = JSON.parse(text);
    expect(body.error).toBe('missing_sections');
    expect(body.output_type).toBe('positioning-memo');
    expect(body.missing).toContain('2. Evidence base');
    expect(body.missing).not.toContain('1. Decision');
    expect(body.message).toMatch(/Load the skill with get_skill \(name "positioning-memo"\) first/);
    expect(h.createArtifact).not.toHaveBeenCalled();
  });

  it('with a run_id, the refusal names the sections without sending the caller to get_skill', async () => {
    const map = tools(registerArtifactTools);
    const { text } = await call(map, 'save_artifact', { title: 'Memo', type: 'positioning', content: '## 1. Decision\n', run_id: 'run_1' });
    expect(JSON.parse(text).message).not.toMatch(/get_skill/);
  });

  it('saves a deliverable with every section, and anything with no known output type', async () => {
    const map = tools(registerArtifactTools);
    expect((await call(map, 'save_artifact', { title: 'Memo', type: 'positioning', content: memoExample, run_id: 'run_1' })).isError).toBe(false);
    expect((await call(map, 'save_artifact', { title: 'Note', type: 'other', content: 'free text' })).isError).toBe(false);
    expect(h.createArtifact).toHaveBeenCalledTimes(2);
  });
});

describe('the template for a deliverable', () => {
  const competitorsRun = { id: 'run_c', job: 'competitors', skill: 'competitors', status: 'running', host: 'claude-app' };

  it('a skill with several output types: the one whose template the artifact matches', async () => {
    h.getRun.mockResolvedValue(competitorsRun);
    const map = tools(registerArtifactTools);
    for (const [content, outputType] of [[assetAuditExample, 'competitive-asset-audit'], [comparisonExample, 'comparison-page']] as const) {
      h.createArtifact.mockClear();
      const res = await call(map, 'save_artifact', { title: 'Audit', type: 'competitive', content, run_id: 'run_c', score: { value: 20, max: 25 } });
      expect(res.isError).toBe(false);
      expect(h.createArtifact).toHaveBeenCalledWith(expect.objectContaining({ score: expect.objectContaining({ rubric_output_type: outputType }) }));
    }
  });

  it('an explicit output_type picks the template, over the run\'s skill', async () => {
    const map = tools(registerArtifactTools);
    // Run of positioning-memo, but the second deliverable is an asset audit.
    expect((await call(map, 'save_artifact', { title: 'Audit', type: 'competitive', content: assetAuditExample, run_id: 'run_1', output_type: 'competitive-asset-audit' })).isError).toBe(false);
    const refused = await call(map, 'save_artifact', { title: 'Memo', type: 'positioning', content: memoExample, run_id: 'run_1', output_type: 'competitive-asset-audit' });
    expect(refused.isError).toBe(true);
    expect(JSON.parse(refused.text).output_type).toBe('competitive-asset-audit');
  });

  it('the refusal says the output_type argument selects the template, and names the skill\'s choices', async () => {
    h.getRun.mockResolvedValue(competitorsRun);
    const { text } = await call(tools(registerArtifactTools), 'save_artifact', { title: 'x', type: 'competitive', content: '## Nothing\n', run_id: 'run_c' });
    const body = JSON.parse(text);
    expect(body.message).toMatch(/The output_type argument selects the template/);
    expect(body.message).toMatch(/comparison-page, competitive-asset-audit/);
  });
});

describe('update_artifact and update_artifact_status on a skill deliverable', () => {
  const memo = { id: 'art_1', type: 'positioning', title: 'Memo', status: 'draft', content: memoExample, skillUsed: 'artemis:positioning-memo', runId: null, score: null };

  beforeEach(() => {
    h.getArtifact.mockResolvedValue(memo);
    h.transitionArtifactStatus.mockImplementation(async (id: string, status: string) => ({ ...memo, id, status }));
  });

  it('update_artifact refuses new content that drops a required section of a skill-linked artifact', async () => {
    const res = await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_1', content: '## 1. Decision\nB.\n' });
    expect(res.isError).toBe(true);
    const body = JSON.parse(res.text);
    expect(body).toMatchObject({ error: 'missing_sections', output_type: 'positioning-memo' });
    expect(body.missing).toContain('2. Evidence base');
    expect(body.message).toMatch(/removes .* the positioning-memo template requires: .*2\. Evidence base/);
    expect(body.message).toMatch(/pass output_type to update_artifact/);
    expect(body.message).not.toMatch(/run_id/);
    expect(h.createArtifactVersion).not.toHaveBeenCalled();
  });

  it('update_artifact on a legacy artifact: sections already missing do not block, a dropped one does', async () => {
    h.getArtifact.mockResolvedValue({ ...memo, content: '## 1. Decision\nB.\n' });
    const map = tools(registerArtifactTools);
    expect((await call(map, 'update_artifact', { artifact_id: 'art_1', content: '## 1. Decision\nC.\n' })).isError).toBe(false);
    const dropped = await call(map, 'update_artifact', { artifact_id: 'art_1', content: 'Just text.' });
    expect(dropped.isError).toBe(true);
    expect(JSON.parse(dropped.text).missing).toEqual(['1. Decision']);
  });

  it('update_artifact uses the stored output type before a best-fit guess, and an explicit output_type over both', async () => {
    const both = `${comparisonExample}\n${assetAuditExample}`;
    h.getArtifact.mockResolvedValue({
      ...memo, type: 'competitive', skillUsed: 'artemis:competitors', content: both,
      score: { value: 8, max: 10, rubric_output_type: 'competitive-asset-audit' },
    });
    const map = tools(registerArtifactTools);
    expect(JSON.parse((await call(map, 'update_artifact', { artifact_id: 'art_1', content: 'x' })).text).output_type).toBe('competitive-asset-audit');
    expect(JSON.parse((await call(map, 'update_artifact', { artifact_id: 'art_1', content: 'x', output_type: 'comparison-page' })).text).output_type).toBe('comparison-page');
  });

  it('update_artifact resolves the skill from the artifact\'s run too', async () => {
    h.getArtifact.mockResolvedValue({ ...memo, skillUsed: null, runId: 'run_1' });
    const res = await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_1', content: '## 1. Decision\n' });
    expect(res.isError).toBe(true);
    expect(h.getRun).toHaveBeenCalledWith('run_1');
  });

  it('update_artifact allows complete content, a title-only edit, and any content on an unlinked artifact', async () => {
    const map = tools(registerArtifactTools);
    expect((await call(map, 'update_artifact', { artifact_id: 'art_1', content: memoExample + '\nMore.' })).isError).toBe(false);
    expect((await call(map, 'update_artifact', { artifact_id: 'art_1', title: 'New title' })).isError).toBe(false);
    h.getArtifact.mockResolvedValue({ ...memo, skillUsed: null, type: 'other' });
    expect((await call(map, 'update_artifact', { artifact_id: 'art_1', content: 'free text' })).isError).toBe(false);
    expect(h.createArtifactVersion).toHaveBeenCalledTimes(3);
  });

  it('update_artifact_status to review refuses a skill-linked artifact with no score', async () => {
    h.findUnique.mockResolvedValue(memo);
    const res = await call(tools(registerArtifactTools), 'update_artifact_status', { artifact_id: 'art_1', status: 'review' });
    expect(res.isError).toBe(true);
    expect(res.text).toMatch(/no rubric score/);
    expect(h.transitionArtifactStatus).not.toHaveBeenCalled();
  });

  it('update_artifact_status allows review once scored, other statuses, and unlinked artifacts', async () => {
    const map = tools(registerArtifactTools);
    h.findUnique.mockResolvedValue({ ...memo, score: { value: 8, max: 10 } });
    expect((await call(map, 'update_artifact_status', { artifact_id: 'art_1', status: 'review' })).isError).toBe(false);
    h.findUnique.mockResolvedValue(memo);
    expect((await call(map, 'update_artifact_status', { artifact_id: 'art_1', status: 'archived' })).isError).toBe(false);
    h.findUnique.mockResolvedValue({ ...memo, skillUsed: null, type: 'other' });
    expect((await call(map, 'update_artifact_status', { artifact_id: 'art_1', status: 'review' })).isError).toBe(false);
    expect(h.transitionArtifactStatus).toHaveBeenCalledTimes(3);
  });
});

describe('score lines', () => {
  it('routes on the rubric scale: above high, between (inclusive), below low', () => {
    expect(routeScore({ value: 27, max: 30 }, { high: 8, low: 5 })).toMatchObject({ outcome: 'above_high', scaled: 9, scale: 10, status: 'review' });
    expect(routeScore({ value: 24, max: 30 }, { high: 8, low: 5 })).toMatchObject({ outcome: 'between', scaled: 8, status: 'review' });
    expect(routeScore({ value: 12, max: 30 }, { high: 8, low: 5 })).toMatchObject({ outcome: 'below_low', scaled: 4, status: 'draft', out_of_10: 4 });
    expect(routeScore({ value: 70, max: 100 }, { high: 80, low: 50 })).toMatchObject({ outcome: 'between', scale: 100 });
  });

  it('reads high and low from a shipped rubric\'s frontmatter', () => {
    expect(shippedThresholds('---\noutput_type: x\nhigh: 8\nlow: 5\n---\n# R')).toEqual({ high: 8, low: 5 });
    expect(shippedThresholds('# no frontmatter')).toBeNull();
    expect(shippedThresholds('---\nhigh: 5\nlow: 8\n---\n')).toBeNull();
  });

  const save = (score: { value: number; max: number }) =>
    call(tools(registerArtifactTools), 'save_artifact', {
      title: 'Memo',
      type: 'positioning',
      content: memoExample,
      run_id: 'run_1',
      score,
      score_notes: 'Strong evidence, weak proof.',
    });

  it('above high: saved for review, no decision', async () => {
    const body = JSON.parse((await save({ value: 27, max: 30 })).text);
    expect(h.createArtifact).toHaveBeenCalledWith(expect.objectContaining({ status: 'review', score: expect.objectContaining({ value: 27, max: 30, rubric_output_type: 'positioning-memo' }) }));
    expect(h.raiseDecision).not.toHaveBeenCalled();
    expect(body.score_route).toMatchObject({ outcome: 'above_high', high: 8, low: 5, rubric: 'shipped', decision_id: null });
  });

  it('between: saved for review and a yes_no decision keyed on the artifact', async () => {
    const body = JSON.parse((await save({ value: 20, max: 30 })).text);
    expect(h.createArtifact).toHaveBeenCalledWith(expect.objectContaining({ status: 'review' }));
    expect(h.raiseDecision).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'yes_no', artifactId: 'art_1', idempotencyKey: 'score:art_1:between', score: 6.7 }),
      'mcp',
      expect.objectContaining({ serverKey: true, dedupe: 'open' })
    );
    expect(body.score_route).toMatchObject({ outcome: 'between', decision_id: 'dec_1' });
  });

  it('below low: saved as a draft and a redraft decision that carries the skill', async () => {
    await save({ value: 6, max: 30 });
    expect(h.createArtifact).toHaveBeenCalledWith(expect.objectContaining({ status: 'draft' }));
    expect(h.raiseDecision).toHaveBeenCalledWith(
      expect.objectContaining({
        question: expect.stringMatching(/^Redraft "Memo"\?/),
        idempotencyKey: scoreDecisionKey('art_1', 'below_low'),
        action: { skill: 'positioning-memo', params: { step: 'redraft', artifact_id: 'art_1' } },
      }),
      'mcp',
      expect.objectContaining({ serverKey: true, dedupe: 'open' })
    );
  });

  it('reports a decision the pending cap refused, and keeps the save', async () => {
    h.raiseDecision.mockResolvedValue({ ok: false, status: 429, error: 'pending_decision_cap' });
    const { isError, text } = await save({ value: 20, max: 30 });
    expect(isError).toBe(false);
    expect(JSON.parse(text).score_route).toMatchObject({ outcome: 'between', decision_id: null, decision_error: 'pending_decision_cap' });
  });

  it('uses the workspace rubric\'s lines over the shipped ones', async () => {
    h.getArtifacts.mockResolvedValue([
      {
        id: 'r1',
        title: 'Rubric',
        updatedAt: new Date(),
        content: JSON.stringify({
          output_type: 'positioning-memo',
          dimensions: [{ name: 'a', scored: 'b', guide: { 0: 'x', 2: 'x', 4: 'x', 5: 'x' } }],
          high: 9.5,
          low: 9,
          shape_prompt: 'p',
        }),
      },
    ]);
    const body = JSON.parse((await save({ value: 27, max: 30 })).text);
    expect(body.score_route).toMatchObject({ outcome: 'between', rubric: 'workspace', high: 9.5, low: 9 });
  });

  it('stores a score with no lines to route on, and says so', async () => {
    const body = JSON.parse(
      (await call(tools(registerArtifactTools), 'save_artifact', { title: 'Note', type: 'other', content: 'x', score: { value: 3, max: 5 } })).text
    );
    expect(body.score_route.outcome).toBeNull();
    expect(h.raiseDecision).not.toHaveBeenCalled();
  });
});

describe('an explicit output_type', () => {
  const unlinked = { id: 'art_9', type: 'other', title: 'Memo', status: 'draft', content: memoExample, skillUsed: null, runId: null, score: null };

  it('update_artifact runs the shape check for it on an artifact with no skill or run', async () => {
    h.getArtifact.mockResolvedValue(unlinked);
    const map = tools(registerArtifactTools);
    const dropped = await call(map, 'update_artifact', { artifact_id: 'art_9', content: '## 1. Decision\nB.\n', output_type: 'positioning-memo' });
    expect(dropped.isError).toBe(true);
    expect(JSON.parse(dropped.text)).toMatchObject({ error: 'missing_sections', output_type: 'positioning-memo' });
    expect(JSON.parse(dropped.text).missing).toContain('2. Evidence base');
    expect(h.createArtifactVersion).not.toHaveBeenCalled();
    expect((await call(map, 'update_artifact', { artifact_id: 'art_9', content: memoExample + '\nMore.', output_type: 'positioning-memo' })).isError).toBe(false);
    // Without output_type an unlinked artifact is still not checked.
    expect((await call(map, 'update_artifact', { artifact_id: 'art_9', content: 'free text' })).isError).toBe(false);
  });

  it('update_artifact refuses an output_type nothing declares, naming the closest valid ones', async () => {
    h.getArtifact.mockResolvedValue(unlinked);
    const res = await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_9', content: memoExample, output_type: 'positioning-memoo' });
    expect(res.isError).toBe(true);
    const body = JSON.parse(res.text);
    expect(body).toMatchObject({ error: 'unknown_output_type', output_type: 'positioning-memoo' });
    expect(body.closest).toContain('positioning-memo');
    expect(body.message).toMatch(/Unknown output_type "positioning-memoo".*positioning-memo.*list_skills/);
    expect(h.createArtifactVersion).not.toHaveBeenCalled();
  });

  it('save_artifact and save_content refuse an unknown output_type before writing', async () => {
    const artifact = await call(tools(registerArtifactTools), 'save_artifact', { title: 'x', type: 'other', content: 'x', output_type: 'no-such-type' });
    expect(artifact.isError).toBe(true);
    expect(JSON.parse(artifact.text).error).toBe('unknown_output_type');
    expect(h.createArtifact).not.toHaveBeenCalled();
    const content = await call(tools(registerContentTools), 'save_content', { title: 'x', content_type: 'blog_post', body: 'x', output_type: 'no-such-type' });
    expect(content.isError).toBe(true);
    expect(JSON.parse(content.text).error).toBe('unknown_output_type');
  });

});
describe('output types the workspace knows', () => {
  it('accepts an installed skill\'s output type and one the workspace has a rubric for', async () => {
    h.installed = [briefRow()];
    const map = tools(registerArtifactTools);
    expect((await call(map, 'save_artifact', { title: 'Brief', type: 'other', content: 'x', output_type: 'launch-brief' })).isError).toBe(false);
    h.getArtifacts.mockResolvedValue([workspaceRubricArtifact('field-notes', 8, 5)]);
    expect((await call(map, 'save_artifact', { title: 'Notes', type: 'other', content: 'x', output_type: 'field-notes' })).isError).toBe(false);
    // "none" is the catalog's own value for a skill with no deliverable.
    expect((await call(map, 'save_artifact', { title: 'Note', type: 'other', content: 'x', output_type: 'none' })).isError).toBe(false);
    // A disabled installed skill declares nothing.
    h.installed = [briefRow({ isEnabled: false })];
    expect((await call(map, 'save_artifact', { title: 'Brief', type: 'other', content: 'x', output_type: 'launch-brief' })).isError).toBe(true);
  });

  it('accepts one the workspace has a rubric for, and "none"', async () => {
    const map = tools(registerArtifactTools);
    h.getArtifacts.mockResolvedValue([workspaceRubricArtifact('field-notes', 8, 5)]);
    expect((await call(map, 'save_artifact', { title: 'Notes', type: 'other', content: 'x', output_type: 'field-notes' })).isError).toBe(false);
    expect((await call(map, 'save_artifact', { title: 'Note', type: 'other', content: 'x', output_type: 'none' })).isError).toBe(false);
  });
});

describe('output_type "none" and rubric artifacts', () => {
  const memo = { id: 'art_1', type: 'positioning', title: 'Memo', status: 'draft', content: memoExample, skillUsed: 'artemis:positioning-memo', runId: null, score: null };

  it('save_artifact treats output_type "none" as no override: the run\'s skill is still checked', async () => {
    const res = await call(tools(registerArtifactTools), 'save_artifact', { title: 'Memo', type: 'positioning', content: '## 1. Decision\n', run_id: 'run_1', output_type: 'none' });
    expect(res.isError).toBe(true);
    expect(JSON.parse(res.text)).toMatchObject({ error: 'missing_sections', output_type: 'positioning-memo' });
    expect(h.createArtifact).not.toHaveBeenCalled();
  });

  it('update_artifact treats output_type "none" as no override', async () => {
    h.getArtifact.mockResolvedValue(memo);
    const map = tools(registerArtifactTools);
    const res = await call(map, 'update_artifact', { artifact_id: 'art_1', content: '## 1. Decision\nB.\n', output_type: 'NONE' });
    expect(res.isError).toBe(true);
    expect(JSON.parse(res.text)).toMatchObject({ error: 'missing_sections', output_type: 'positioning-memo' });
    // On an unlinked artifact "none" names no type, so nothing is checked.
    h.getArtifact.mockResolvedValue({ ...memo, skillUsed: null });
    expect((await call(map, 'update_artifact', { artifact_id: 'art_1', content: 'free text', output_type: 'none' })).isError).toBe(false);
  });

  it('save_content treats output_type "none" as no override', async () => {
    const res = await call(tools(registerContentTools), 'save_content', { title: 'x', content_type: 'blog_post', body: '## 1. Decision\n', skill_used: 'artemis:positioning-memo', output_type: 'none' });
    expect(res.isError).toBe(true);
    expect(JSON.parse(res.text)).toMatchObject({ error: 'missing_sections', output_type: 'positioning-memo' });
  });

  it('a rubric artifact may name an output type nothing declares yet: the rubric defines it', async () => {
    const rubric = JSON.stringify({
      output_type: 'field-notes',
      dimensions: [{ name: 'a', scored: 'b', guide: { 0: 'x', 2: 'x', 4: 'x', 5: 'x' } }],
      high: 8,
      low: 5,
      shape_prompt: 'p',
    });
    const map = tools(registerArtifactTools);
    expect((await call(map, 'save_artifact', { title: 'Rubric', type: 'rubric', content: rubric, output_type: 'field-notes' })).isError).toBe(false);
    h.getArtifact.mockResolvedValue({ id: 'r1', type: 'rubric', title: 'Rubric', status: 'draft', content: rubric, skillUsed: null, runId: null, score: null });
    expect((await call(map, 'update_artifact', { artifact_id: 'r1', content: rubric, output_type: 'field-notes' })).isError).toBe(false);
  });
});

describe('installed skills are read once per call', () => {
  it('save_artifact reads the installed skills at most once per call', async () => {
    h.installed = [briefRow()];
    h.getRun.mockResolvedValue({ id: 'run_b', job: 'brief-writer', skill: 'brief-writer', status: 'running', host: 'claude-app' });
    await call(tools(registerArtifactTools), 'save_artifact', { title: 'Brief', type: 'other', content: 'x', run_id: 'run_b', output_type: 'launch-brief', score: { value: 60, max: 100 } });
    expect(h.reads).toHaveLength(1);
  });
});

describe('score.rubric_output_type on update_artifact', () => {
  const note = { id: 'art_5', type: 'other', title: 'Note', status: 'draft', content: 'x', skillUsed: null, runId: null, score: null };
  const scoreOf = (rubric_output_type: string) => ({ value: 7, max: 10, rubric_output_type });

  it('refuses a score whose rubric_output_type nothing declares, naming the closest', async () => {
    h.getArtifact.mockResolvedValue(note);
    const res = await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_5', score: scoreOf('positioning-memoo') });
    expect(res.isError).toBe(true);
    expect(JSON.parse(res.text)).toMatchObject({ error: 'unknown_output_type', output_type: 'positioning-memoo' });
    expect(JSON.parse(res.text).closest).toContain('positioning-memo');
    expect(h.updateArtifact).not.toHaveBeenCalled();
    expect(h.createArtifactVersion).not.toHaveBeenCalled();
  });

  it('accepts a known one, "none", and "unknown", the value Quiver stores for a score with no output type', async () => {
    h.getArtifact.mockResolvedValue(note);
    const map = tools(registerArtifactTools);
    for (const t of ['positioning-memo', 'none', 'unknown']) {
      expect((await call(map, 'update_artifact', { artifact_id: 'art_5', score: scoreOf(t) })).isError).toBe(false);
    }
  });

  it('exempts a rubric artifact, as for output_type', async () => {
    h.getArtifact.mockResolvedValue({ ...note, type: 'rubric' });
    expect((await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_5', score: scoreOf('field-notes') })).isError).toBe(false);
  });
  it('reads the installed skills once for both checks', async () => {
    h.installed = [briefRow()];
    h.getArtifact.mockResolvedValue(note);
    // output_type is known only through the installed skill; the score's type is checked after it.
    const res = await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_5', output_type: 'launch-brief', score: scoreOf('launch-briefz') });
    expect(JSON.parse(res.text)).toMatchObject({ error: 'unknown_output_type', output_type: 'launch-briefz' });
    expect(h.reads).toHaveLength(1);
  });
});

describe('score lines for an installed skill', () => {
  const briefRun = { id: 'run_b', job: 'brief-writer', skill: 'brief-writer', status: 'running', host: 'claude-app' };
  const save = (score: { value: number; max: number }, extra: Record<string, unknown> = { run_id: 'run_b' }) =>
    call(tools(registerArtifactTools), 'save_artifact', { title: 'Brief', type: 'other', content: '# Brief\nText.', score, ...extra });

  beforeEach(() => {
    h.installed = [briefRow()];
    h.getRun.mockResolvedValue(briefRun);
  });

  it('routes on the installed skill\'s own rubric when the catalog does not ship its output type', async () => {
    const above = JSON.parse((await save({ value: 90, max: 100 })).text);
    expect(above.score_route).toMatchObject({ outcome: 'above_high', high: 80, low: 50, scale: 100, rubric: 'installed', decision_id: null });
    expect(h.createArtifact).toHaveBeenLastCalledWith(expect.objectContaining({ status: 'review', score: expect.objectContaining({ rubric_output_type: 'launch-brief' }) }));

    const between = JSON.parse((await save({ value: 60, max: 100 })).text);
    expect(between.score_route).toMatchObject({ outcome: 'between', rubric: 'installed', decision_id: 'dec_1' });
    expect(h.raiseDecision).toHaveBeenLastCalledWith(expect.objectContaining({ question: expect.stringMatching(/^Ship "Brief" as it is\?/), idempotencyKey: 'score:art_1:between' }), 'mcp', expect.objectContaining({ serverKey: true, dedupe: 'open' }));

    await save({ value: 30, max: 100 });
    expect(h.createArtifact).toHaveBeenLastCalledWith(expect.objectContaining({ status: 'draft' }));
    expect(h.raiseDecision).toHaveBeenLastCalledWith(
      expect.objectContaining({ idempotencyKey: 'score:art_1:below_low', action: { skill: 'brief-writer', params: { step: 'redraft', artifact_id: 'art_1' } } }),
      'mcp',
      expect.objectContaining({ serverKey: true, dedupe: 'open' })
    );
  });

  it('finds the installed skill from skill_used too, and from an explicit output_type', async () => {
    h.getRun.mockResolvedValue(null);
    expect(JSON.parse((await save({ value: 60, max: 100 }, { skill_used: 'brief-writer' })).text).score_route).toMatchObject({ rubric: 'installed', outcome: 'between' });
    expect(JSON.parse((await save({ value: 60, max: 100 }, { output_type: 'launch-brief' })).text).score_route).toMatchObject({ rubric: 'installed', outcome: 'between' });
  });

  it('the workspace rubric still wins over the installed one', async () => {
    h.getArtifacts.mockResolvedValue([workspaceRubricArtifact('launch-brief', 9.5, 9)]);
    expect(JSON.parse((await save({ value: 90, max: 100 })).text).score_route).toMatchObject({ rubric: 'workspace', high: 9.5, low: 9, outcome: 'between' });
  });

  it('never applies an installed rubric to a shipped output type', async () => {
    h.installed = [briefRow({ skillContent: BRIEF_SKILL.replace('launch-brief', 'positioning-memo'), references: [{ path: 'references/positioning-memo-rubric.md', content: '---\nhigh: 2\nlow: 1\n---\n' }] })];
    const body = JSON.parse((await save({ value: 27, max: 30 }, { run_id: 'run_b', content: memoExample })).text);
    expect(body.score_route).toMatchObject({ rubric: 'shipped', high: 8, low: 5 });
  });

  it('with no rubric of its own, routes on the generic rubric get_skill shows', async () => {
    h.installed = [briefRow({ references: [] })];
    expect(JSON.parse((await save({ value: 6, max: 10 })).text).score_route).toMatchObject({ rubric: 'shipped', high: 8, low: 5, outcome: 'between' });
  });

  it('a shipped skill with the same name wins: its rubric, not the installed one', async () => {
    h.installed = [briefRow({ name: 'positioning-memo' })];
    h.getRun.mockResolvedValue({ ...briefRun, skill: 'positioning-memo' });
    const body = JSON.parse((await save({ value: 27, max: 30 }, { run_id: 'run_b', content: memoExample })).text);
    expect(body.score_route).toMatchObject({ rubric: 'shipped', high: 8, low: 5 });
  });

  it('update_artifact_status to review needs a score for an installed deliverable with lines', async () => {
    const draft = { id: 'art_b', type: 'other', title: 'Brief', status: 'draft', content: 'x', skillUsed: 'brief-writer', runId: null, score: null };
    h.findUnique.mockResolvedValue(draft);
    h.getArtifact.mockResolvedValue(draft);
    const res = await call(tools(registerArtifactTools), 'update_artifact_status', { artifact_id: 'art_b', status: 'review' });
    expect(res.isError).toBe(true);
    expect(res.text).toMatch(/launch-brief has no rubric score.*high 80, low 50/);
  });
});

describe('score decisions, redrafts and rescoring', () => {
  const memo = { id: 'art_1', type: 'positioning', title: 'Memo', status: 'draft', content: memoExample, skillUsed: 'artemis:positioning-memo', runId: null, score: null };
  const scoreOf = (value: number) => ({ value, max: 30, rubric_output_type: 'positioning-memo' });

  it('stores the decision score out of 10, as the rubrics put it', async () => {
    await call(tools(registerArtifactTools), 'save_artifact', { title: 'Memo', type: 'positioning', content: memoExample, run_id: 'run_1', score: { value: 6, max: 30 } });
    expect(h.raiseDecision).toHaveBeenCalledWith(expect.objectContaining({ score: 2 }), 'mcp', expect.objectContaining({ serverKey: true, dedupe: 'open' }));
  });

  it('a redraft saved within 60 seconds is saved and routed, not swallowed as a retry', async () => {
    h.findFirst.mockResolvedValue({ id: 'art_0', title: 'Memo', type: 'positioning', content: 'older draft', createdAt: new Date() });
    const res = await call(tools(registerArtifactTools), 'save_artifact', { title: 'Memo', type: 'positioning', content: memoExample, run_id: 'run_1', score: { value: 27, max: 30 } });
    expect(JSON.parse(res.text)._duplicate).toBeUndefined();
    expect(h.createArtifact).toHaveBeenCalledTimes(1);
    expect(JSON.parse(res.text).score_route).toMatchObject({ outcome: 'above_high' });
  });

  it('a plain retry with the same content is still returned as the duplicate', async () => {
    h.findFirst.mockResolvedValue({ id: 'art_0', title: 'Note', type: 'other', content: 'free text', createdAt: new Date() });
    const res = await call(tools(registerArtifactTools), 'save_artifact', { title: 'Note', type: 'other', content: 'free text' });
    expect(JSON.parse(res.text)).toMatchObject({ id: 'art_0', _duplicate: true });
    expect(h.createArtifact).not.toHaveBeenCalled();
  });

  it('update_artifact routes a score like a save: status, then the decision', async () => {
    h.getArtifact.mockResolvedValue(memo);
    const between = JSON.parse((await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_1', score: scoreOf(20) })).text);
    expect(h.updateArtifact).toHaveBeenCalledWith('art_1', expect.objectContaining({ status: 'review' }));
    expect(h.raiseDecision).toHaveBeenLastCalledWith(expect.objectContaining({ idempotencyKey: 'score:art_1:between' }), 'mcp', expect.objectContaining({ serverKey: true, dedupe: 'open' }));
    expect(between.score_route).toMatchObject({ outcome: 'between', decision_id: 'dec_1' });

    h.updateArtifact.mockClear();
    h.getArtifact.mockResolvedValue({ ...memo, status: 'review' });
    await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_1', score: scoreOf(6) });
    expect(h.updateArtifact).toHaveBeenCalledWith('art_1', expect.objectContaining({ status: 'draft' }));
    expect(h.raiseDecision).toHaveBeenLastCalledWith(expect.objectContaining({ idempotencyKey: 'score:art_1:below_low' }), 'mcp', expect.objectContaining({ serverKey: true, dedupe: 'open' }));
  });

  it('update_artifact with new content and a score routes the new version', async () => {
    h.getArtifact.mockResolvedValue(memo);
    await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_1', content: memoExample + '\nMore.', score: scoreOf(20) });
    expect(h.updateArtifact).toHaveBeenCalledWith('art_v2', expect.objectContaining({ status: 'review' }));
    expect(h.raiseDecision).toHaveBeenLastCalledWith(expect.objectContaining({ idempotencyKey: 'score:art_v2:between' }), 'mcp', expect.objectContaining({ serverKey: true, dedupe: 'open' }));
  });

  it('a rescore closes the earlier score decisions in the same call that raises the new one', async () => {
    h.getArtifact.mockResolvedValue(memo);
    await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_1', score: scoreOf(6) });
    expect(h.raiseDecision).toHaveBeenLastCalledWith(
      expect.objectContaining({ idempotencyKey: 'score:art_1:below_low' }),
      'mcp',
      expect.objectContaining({ dedupe: 'open', supersede: expect.objectContaining({ keyPrefixes: ['score:art_1:'] }) })
    );
    expect(h.supersedePendingDecisionsLocked).not.toHaveBeenCalled();
  });

  it('a rescore that clears the high line closes the earlier score decisions on its own, for both versions', async () => {
    h.getArtifact.mockResolvedValue(memo);
    await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_1', content: memoExample + '\nMore.', score: scoreOf(29) });
    expect(h.raiseDecision).not.toHaveBeenCalled();
    expect(h.supersedePendingDecisionsLocked).toHaveBeenCalledWith(
      expect.objectContaining({ keyPrefixes: ['score:art_1:', 'score:art_v2:'], keepKey: null })
    );
  });

  it('a save, not a rescore, closes nothing', async () => {
    await call(tools(registerArtifactTools), 'save_artifact', { title: 'Memo', type: 'positioning', content: memoExample, run_id: 'run_1', score: { value: 6, max: 30 } });
    expect(h.raiseDecision.mock.calls[0][2]).not.toHaveProperty('supersede');
  });

  it('a rescore never moves an approved or live artifact back', async () => {
    h.getArtifact.mockResolvedValue({ ...memo, status: 'live' });
    await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_1', score: scoreOf(6) });
    expect(h.updateArtifact).not.toHaveBeenCalledWith('art_1', expect.objectContaining({ status: expect.anything() }));
    expect(h.raiseDecision).toHaveBeenCalled();
  });

  it('update_artifact_status refuses review when the stored score is below the low line', async () => {
    h.findUnique.mockResolvedValue({ ...memo, score: scoreOf(6) });
    const res = await call(tools(registerArtifactTools), 'update_artifact_status', { artifact_id: 'art_1', status: 'review' });
    expect(res.isError).toBe(true);
    expect(res.text).toMatch(/below the rubric's low line/);
    expect(h.transitionArtifactStatus).not.toHaveBeenCalled();
  });

  it('keeps a score decision question within 500 characters, however long the title', async () => {
    await call(tools(registerArtifactTools), 'save_artifact', { title: 'T'.repeat(450), type: 'positioning', content: memoExample, run_id: 'run_1', score: { value: 20, max: 30 } });
    const question = (h.raiseDecision.mock.calls[0][0] as { question: string }).question;
    expect(question.length).toBeLessThanOrEqual(500);
    expect(question).toMatch(/…" as it is\?/);
  });

  it('never splits an emoji when it shortens a title for the question', async () => {
    const title = `${'T'.repeat(198)}😀😀tail`;
    await call(tools(registerArtifactTools), 'save_artifact', { title, type: 'positioning', content: memoExample, run_id: 'run_1', score: { value: 20, max: 30 } });
    const question = (h.raiseDecision.mock.calls[0][0] as { question: string }).question;
    expect(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(question)).toBe(false);
  });

  it('says in update_artifact_status that a below-low score goes to review only in the app', () => {
    const described = new Map<string, string>();
    registerArtifactTools({ tool: (name: string, description: string) => described.set(name, description) } as unknown as McpServer);
    expect(described.get('update_artifact_status')).toMatch(/below the rubric's low line .* only in the Quiver app/);
  });

  it('update_artifact reads the shape of an artifact whose run has finished', async () => {
    h.getRun.mockResolvedValue({ id: 'run_1', job: 'positioning-memo', skill: 'positioning-memo', status: 'done', host: 'claude-app' });
    h.getArtifact.mockResolvedValue({ ...memo, skillUsed: null, runId: 'run_1' });
    const res = await call(tools(registerArtifactTools), 'update_artifact', { artifact_id: 'art_1', content: '## 1. Decision\n' });
    expect(JSON.parse(res.text)).toMatchObject({ error: 'missing_sections' });
  });
});

describe('decision idempotency keys built in code', () => {
  it('is the same for the same decision, whatever the spacing and case of the question', () => {
    const a = buildDecisionKey({ type: 'yes_no', question: 'Ship  the memo?', artifactId: 'art_1' });
    const b = buildDecisionKey({ type: 'yes_no', question: 'ship the memo?', artifactId: 'art_1' });
    expect(a).toBe(b);
    expect(a).toMatch(/^auto:[0-9a-f]{40}$/);
  });

  it('differs for another artifact, type, step or option set', () => {
    const base = { type: 'yes_no', question: 'Ship?', artifactId: 'art_1' };
    const key = buildDecisionKey(base);
    expect(buildDecisionKey({ ...base, artifactId: 'art_2' })).not.toBe(key);
    expect(buildDecisionKey({ ...base, type: 'answer' })).not.toBe(key);
    expect(buildDecisionKey({ ...base, action: { skill: 's', params: { step: 'propose' } } })).not.toBe(key);
    expect(buildDecisionKey({ ...base, options: [{ key: 'a' }, { key: 'b' }] })).not.toBe(key);
  });
});
