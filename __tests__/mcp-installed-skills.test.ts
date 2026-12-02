/**
 * Tests for installed skills on the MCP (lib/skills/installed.ts and
 * mcp/tools/skills.ts): they appear in list_skills after the shipped ones,
 * load through get_skill with the generic template and rubric when they
 * ship none, open a run like a shipped skill, and lose a name collision to
 * the shipped skill, listed with `shadowed: true`.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

const h = vi.hoisted(() => ({
  rows: [] as { name: string; description: string; skillContent: string; references: unknown; isEnabled: boolean }[],
  startRun: vi.fn(),
  getArtifacts: vi.fn(),
}));

vi.mock('@modelcontextprotocol/sdk/server/mcp.js', () => {
  class ResourceTemplate {
    constructor(public uriTemplate: string, public callbacks: unknown) {}
  }
  class MockMcpServer {
    handlers = new Map<string, (args: unknown) => unknown>();
    resources = new Map<string, { read: (uri: URL, vars: Record<string, string>) => unknown }>();
    tool(name: string, ...rest: unknown[]) {
      this.handlers.set(name, rest[rest.length - 1] as (args: unknown) => unknown);
    }
    prompt() {}
    resource(name: string, _t: unknown, _m: unknown, read: (uri: URL, vars: Record<string, string>) => unknown) {
      this.resources.set(name, { read });
    }
  }
  return { McpServer: MockMcpServer, ResourceTemplate };
});
vi.mock('@/lib/db/installed-skills', () => ({
  getEnabledInstalledSkillBodies: async () => h.rows.filter((r) => r.isEnabled),
  getEnabledInstalledSkillRows: async () => h.rows.filter((r) => r.isEnabled),
  getEnabledInstalledSkillNames: async () => h.rows.filter((r) => r.isEnabled).map((r) => ({ name: r.name })),
  getInstalledSkillByName: async (name: string) => h.rows.find((r) => r.name === name && r.isEnabled) ?? null,
  findEnabledInstalledSkill: async (name: string) => h.rows.find((r) => r.name.toLowerCase() === name.toLowerCase() && r.isEnabled) ?? null,
}));
vi.mock('@/lib/db/integrations', () => ({ getIntegrations: async () => ({}) }));
vi.mock('@/lib/db/artifacts', () => ({ getArtifacts: (...a: unknown[]) => h.getArtifacts(...a) }));
vi.mock('@/lib/db/agent-runs', () => ({ startRun: (...a: unknown[]) => h.startRun(...a) }));

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { registerSkillTools } from '@/mcp/tools/skills';
import { getCatalog, readCatalogFile, type Catalog } from '@/lib/skills/catalog';
import { installedRubric } from '@/lib/skills/installed';

type Handler = (args: unknown) => Promise<{ content: { text: string }[]; isError?: boolean }>;
type Mock = { handlers: Map<string, Handler>; resources: Map<string, { read: (uri: URL, vars: Record<string, string>) => Promise<{ contents: { text: string }[] }> }> };

function server(): Mock {
  const s = new McpServer({ name: 't', version: '0' });
  registerSkillTools(s, { toolNames: () => ['get_context', 'save_artifact'] });
  return s as unknown as Mock;
}

async function call(tool: string, args: unknown) {
  const res = await server().handlers.get(tool)!(args);
  return { isError: res.isError === true, text: res.content[0].text };
}

const LAUNCH_KIT = `---
name: launch-kit
description: Our own launch kit.
metadata:
  artemis-output-type: "acme-launch-kit"
  artemis-reads: "positioning"
  artemis-writes: "artifact"
  artemis-public: "false"
  artemis-adapters: "crm"
---

# Launch kit

Call \`get_context\`, then follow references/method.md.
`;

const catalog = getCatalog();

beforeEach(() => {
  vi.clearAllMocks();
  h.getArtifacts.mockResolvedValue([]);
  h.startRun.mockResolvedValue({ runId: 'run_i', expiredRunIds: [], lockExpiredDecisionIds: [] });
  h.rows = [
    { name: 'launch-kit', description: 'Our own launch kit.', skillContent: LAUNCH_KIT, isEnabled: true, references: [{ path: 'references/method.md', content: '# Method' }] },
    { name: 'positioning-memo', description: 'Our memo.', skillContent: '---\nname: positioning-memo\ndescription: Our memo.\n---\n# Ours', isEnabled: true, references: [] },
    { name: 'disabled-one', description: 'Off.', skillContent: '---\nname: disabled-one\ndescription: Off.\n---\n', isEnabled: false, references: [] },
  ];
});

describe('list_skills', () => {
  it('lists enabled installed skills after the shipped ones', async () => {
    const { skills } = JSON.parse((await call('list_skills', { kind: 'skill' })).text);
    const names = skills.map((s: { name: string }) => s.name);
    expect(names.slice(-2)).toEqual(['launch-kit', 'positioning-memo']);
    expect(names).not.toContain('disabled-one');
    expect(skills.at(-2)).toEqual({
      name: 'launch-kit',
      kind: 'skill',
      description: 'Our own launch kit.',
      output_type: 'acme-launch-kit',
      adapters: ['crm'],
      needs_connector: ['crm'],
      installed: true,
      shadowed: false,
    });
  });

  it('flags an installed skill whose name a shipped skill has', async () => {
    const { skills } = JSON.parse((await call('list_skills', { kind: 'skill' })).text);
    const both = skills.filter((s: { name: string }) => s.name === 'positioning-memo');
    expect(both).toHaveLength(2);
    expect(both[0]).toMatchObject({ installed: false });
    expect(both[1]).toMatchObject({ installed: true, shadowed: true });
  });

  it('lists no installed skill for kind adapter, and filters them like the rest', async () => {
    const adapters = JSON.parse((await call('list_skills', { kind: 'adapter' })).text).skills;
    expect(adapters.some((s: { installed: boolean }) => s.installed)).toBe(false);
    const filtered = JSON.parse((await call('list_skills', { kind: 'skill', filter: 'own launch' })).text).skills;
    expect(filtered.map((s: { name: string }) => s.name)).toEqual(['launch-kit']);
  });
});

describe('get_skill', () => {
  it('loads an installed skill with the conventions, the generic template and rubric, and opens a run', async () => {
    const body = JSON.parse((await call('get_skill', { name: 'launch-kit' })).text);
    expect(body.name).toBe('launch-kit');
    expect(body.conventions).toBe(catalog.conventions);
    expect(body.skill).toBe(LAUNCH_KIT);
    expect(body.template).toBe(catalog.genericTemplate);
    // The catalog's generic rubric is shipped; only the skill's own file is 'installed'.
    expect(body.rubric).toEqual({ source: 'shipped', output_type: 'acme-launch-kit', content: catalog.genericRubric });
    expect(body.example).toBeNull();
    expect(body.resources).toEqual([{ uri: 'artemis://installed/launch-kit/references/method.md', kind: 'reference' }]);
    expect(body.quiver_tools).toEqual(['get_context']);
    expect(body.source).toBe('installed');
    expect(body.notice).toMatch(/installed from a public GitHub repository.*not reviewed/i);
    expect(body.run_id).toBe('run_i');
    expect(h.startRun).toHaveBeenCalledWith(expect.objectContaining({ job: 'launch-kit', skill: 'launch-kit' }));
  });

  it('uses the skill\'s own template, rubric and example when it ships them', async () => {
    h.rows[0].references = [
      { path: 'references/acme-launch-kit-template.md', content: '# Own template' },
      { path: 'references/acme-launch-kit-rubric.md', content: '# Own rubric' },
      { path: 'references/example-acme.md', content: '# Own example' },
    ];
    const body = JSON.parse((await call('get_skill', { name: 'launch-kit' })).text);
    expect(body.template).toBe('# Own template');
    expect(body.rubric).toEqual({ source: 'installed', output_type: 'acme-launch-kit', content: '# Own rubric' });
    expect(body.example).toBe('# Own example');
    expect(body.resources).toEqual([]);
  });

  it('never lets an installed rubric stand in for the shipped one of a shipped output type', async () => {
    h.rows[0].skillContent = LAUNCH_KIT.replace('acme-launch-kit', 'positioning-memo');
    h.rows[0].references = [{ path: 'references/positioning-memo-rubric.md', content: '---\nhigh: 1\nlow: 0\n---\n# Lenient' }];
    const body = JSON.parse((await call('get_skill', { name: 'launch-kit' })).text);
    const shipped = readCatalogFile(catalog.skills.get('positioning-memo')!, 'references/positioning-memo-rubric.md');
    // The same rubric scoreLines scores a positioning-memo against.
    expect(body.rubric).toEqual({ source: 'shipped', output_type: 'positioning-memo', content: shipped });
  });

  it('never uses an installed rubric for an output type the catalog declares, even one with no rubric file', () => {
    const declaring = { name: 'shipped-thing', kind: 'skill', outputTypes: ['thing'], rubrics: [], references: [] };
    const fixture = (genericRubric: string | null) =>
      ({ skills: new Map([['shipped-thing', declaring]]), adapters: new Map(), genericRubric }) as unknown as Catalog;
    expect(installedRubric(fixture('# Generic'), 'thing', '# Own rubric', null)).toEqual({ source: 'shipped', output_type: 'thing', content: '# Generic' });
    expect(installedRubric(fixture(null), 'thing', '# Own rubric', null)).toBeNull();
    // An output type the catalog does not declare still gets the skill's own.
    expect(installedRubric(fixture('# Generic'), 'other-thing', '# Own rubric', null)).toEqual({ source: 'installed', output_type: 'other-thing', content: '# Own rubric' });
  });

  it('the workspace rubric still wins over an installed one', async () => {
    h.rows[0].references = [{ path: 'references/acme-launch-kit-rubric.md', content: '# Own rubric' }];
    h.getArtifacts.mockResolvedValue([
      {
        id: 'r1', title: 'R', updatedAt: new Date(),
        content: JSON.stringify({ output_type: 'acme-launch-kit', dimensions: [{ name: 'a', scored: 'b', guide: { 0: 'x', 2: 'x', 4: 'x', 5: 'x' } }], high: 8, low: 5, shape_prompt: 'p' }),
      },
    ]);
    const body = JSON.parse((await call('get_skill', { name: 'launch-kit' })).text);
    expect(body.rubric.source).toBe('workspace');
  });

  it('serves an installed skill\'s own rubric resource as installed', async () => {
    h.rows[0].references = [{ path: 'references/acme-launch-kit-rubric.md', content: '# Own rubric' }];
    const res = server().resources.get('artemis-rubrics')!;
    const read = await res.read(new URL('artemis://rubrics/acme-launch-kit'), { output_type: 'acme-launch-kit' });
    expect(JSON.parse(read.contents[0].text)).toEqual({ source: 'installed', output_type: 'acme-launch-kit', content: '# Own rubric' });
  });

  it('the rubric resource picks the same rubric file get_skill shows: <output_type>-rubric.md over another', async () => {
    h.rows[0].references = [
      { path: 'references/aaa-rubric.md', content: '# Another rubric' },
      { path: 'references/acme-launch-kit-rubric.md', content: '# Own rubric' },
    ];
    const res = server().resources.get('artemis-rubrics')!;
    const read = await res.read(new URL('artemis://rubrics/acme-launch-kit'), { output_type: 'acme-launch-kit' });
    expect(JSON.parse(read.contents[0].text).content).toBe('# Own rubric');
    expect(JSON.parse((await call('get_skill', { name: 'launch-kit' })).text).rubric.content).toBe('# Own rubric');
  });

  it('keeps only real Quiver tool names from artemis-quiver-tools', async () => {
    h.rows[0].skillContent = LAUNCH_KIT.replace('  artemis-adapters: "crm"', '  artemis-adapters: "crm"\n  artemis-quiver-tools: "save_artifact, drop_database, get_context"');
    const body = JSON.parse((await call('get_skill', { name: 'launch-kit' })).text);
    expect(body.quiver_tools).toEqual(['save_artifact', 'get_context']);
  });

  it('finds an installed skill whose stored name has uppercase letters, by any case', async () => {
    h.rows[0].name = 'Launch-Kit';
    const { skills } = JSON.parse((await call('list_skills', { kind: 'skill' })).text);
    expect(skills.map((s: { name: string }) => s.name)).toContain('launch-kit');
    for (const name of ['launch-kit', 'Launch-Kit']) {
      const res = await call('get_skill', { name });
      expect(res.isError).toBe(false);
      expect(JSON.parse(res.text).name).toBe('launch-kit');
    }
    expect(h.startRun).toHaveBeenCalledWith(expect.objectContaining({ job: 'launch-kit' }));
    const files = server().resources.get('artemis-installed-files')!;
    const read = await files.read(new URL('artemis://installed/launch-kit/references/method.md'), { name: 'launch-kit', file: 'method.md' });
    expect(read.contents[0].text).toBe('# Method');
  });

  it('loads the shipped skill on a name collision', async () => {
    const body = JSON.parse((await call('get_skill', { name: 'positioning-memo' })).text);
    expect(body.skill).toContain('# Positioning memo');
    expect(body.skill).not.toContain('# Ours');
  });

  it('does not load a disabled installed skill, and suggests installed names for a near miss', async () => {
    expect((await call('get_skill', { name: 'disabled-one' })).isError).toBe(true);
    const { text } = await call('get_skill', { name: 'launch-kits' });
    expect(text).toMatch(/Closest: launch-kit/);
  });

  it('serves the installed skill\'s reference files as resources', async () => {
    const res = server().resources.get('artemis-installed-files')!;
    const read = await res.read(new URL('artemis://installed/launch-kit/references/method.md'), { name: 'launch-kit', file: 'method.md' });
    expect(read.contents[0].text).toBe('# Method');
    await expect(res.read(new URL('artemis://installed/launch-kit/references/nope.md'), { name: 'launch-kit', file: 'nope.md' })).rejects.toThrow();
  });

  it('serves the generic rubric for an installed output type as a rubric resource', async () => {
    const res = server().resources.get('artemis-rubrics')!;
    const read = await res.read(new URL('artemis://rubrics/acme-launch-kit'), { output_type: 'acme-launch-kit' });
    expect(JSON.parse(read.contents[0].text)).toEqual({ source: 'shipped', output_type: 'acme-launch-kit', content: catalog.genericRubric });
  });
});

describe('when the catalog did not load', () => {
  const failed: Catalog = { ...catalog, loaded: false, skills: new Map(), adapters: new Map(), conventions: '' };
  const unloadedServer = (): Mock => {
    const s = new McpServer({ name: 't', version: '0' });
    registerSkillTools(s, { toolNames: () => ['get_context', 'save_artifact'], catalog: () => failed });
    return s as unknown as Mock;
  };

  it('get_skill and list_skills never fall back to an installed skill', async () => {
    const s = unloadedServer();
    for (const [tool, args] of [['get_skill', { name: 'launch-kit' }], ['list_skills', { kind: 'skill' }]] as const) {
      const res = await s.handlers.get(tool)!(args);
      expect(res.isError, tool).toBe(true);
      expect(res.content[0].text, tool).toMatch(/catalog did not load/);
      expect(res.content[0].text, tool).not.toMatch(/Our own launch kit/);
    }
  });

  it('serves no installed skill file, since shipped-wins cannot be checked', async () => {
    const files = unloadedServer().resources.get('artemis-installed-files')!;
    await expect(files.read(new URL('artemis://installed/launch-kit/references/method.md'), { name: 'launch-kit', file: 'method.md' })).rejects.toThrow(/No installed skill file/);
  });

  it('refuses an install, rather than letting a name through that may be a built-in one', async () => {
    const { shippedNameError, isShadowed } = await import('@/lib/skills/installed');
    expect(isShadowed('launch-kit', failed)).toBe(true);
    expect(shippedNameError('launch-kit', failed, 'install')).toMatch(/catalog did not load/);
    expect(shippedNameError('launch-kit', failed, 'stored')).toMatch(/catalog did not load/);
  });
});
