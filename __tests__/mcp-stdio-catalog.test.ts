/**
 * The stdio server finds the vendored catalog next to its bundle, whatever
 * directory a client starts it from, and the skill tools refuse to answer
 * from a catalog that did not load (mcp/lib/stdio-skills-dir.ts,
 * lib/skills/catalog.ts, mcp/tools/skills.ts).
 */
import { afterAll, describe, it, expect, vi } from 'vitest';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// Importing the stdio module sets QUIVER_SKILLS_DIR; put it back afterwards.
const originalSkillsDir = vi.hoisted(() => process.env.QUIVER_SKILLS_DIR);
afterAll(() => {
  if (originalSkillsDir === undefined) delete process.env.QUIVER_SKILLS_DIR;
  else process.env.QUIVER_SKILLS_DIR = originalSkillsDir;
});

vi.mock('@prisma/client', () => {
  class MockPrismaClient {}
  return { PrismaClient: MockPrismaClient, Prisma: { AnyNull: null, DbNull: null, InputJsonValue: null } };
});
vi.mock('@anthropic-ai/sdk', () => {
  class MockAnthropic {}
  return { default: MockAnthropic };
});
vi.mock('@/lib/db/artifacts', () => ({ getArtifacts: vi.fn(async () => []) }));
vi.mock('@/lib/db/integrations', () => ({ getIntegrations: vi.fn(async () => ({})) }));
vi.mock('@modelcontextprotocol/sdk/server/mcp.js', () => {
  class ResourceTemplate {
    constructor(_uri: string, _callbacks: unknown) {}
  }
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

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { catalogUnavailableMessage, indexCatalog } from '@/lib/skills/catalog';
import { bundledSkillsDir, catalogStartupError } from '@/mcp/lib/stdio-skills-dir';
import { registerSkillTools } from '@/mcp/tools/skills';

const repoRoot = process.cwd();

describe('stdio catalog location', () => {
  it('resolves the catalog relative to the bundle, not the working directory', () => {
    const bundle = pathToFileURL(join(repoRoot, 'mcp', 'dist', 'index.js')).href;
    expect(bundledSkillsDir({}, bundle)).toBe(join(repoRoot, 'skills'));
    // The same holds for the source module run with tsx.
    const source = pathToFileURL(join(repoRoot, 'mcp', 'lib', 'stdio-skills-dir.ts')).href;
    expect(bundledSkillsDir({}, source)).toBe(join(repoRoot, 'skills'));
  });

  it('keeps QUIVER_SKILLS_DIR when it is set', () => {
    expect(bundledSkillsDir({ QUIVER_SKILLS_DIR: '/srv/skills' }, 'file:///x/mcp/dist/index.js')).toBe('/srv/skills');
  });

  it('names the missing conventions file at startup', () => {
    expect(catalogStartupError(join(repoRoot, 'skills'))).toBeNull();
    const message = catalogStartupError('/nonexistent-catalog-root');
    expect(message).toMatch(/\/nonexistent-catalog-root/);
    expect(message).toMatch(/conventions\/SKILL\.md/);
    expect(message).toMatch(/QUIVER_SKILLS_DIR/);
  });
});

describe('a catalog that did not load', () => {
  const failed = indexCatalog('/nonexistent-catalog-root');

  it('is marked as not loaded, and the real one is', () => {
    expect(failed.loaded).toBe(false);
    expect(indexCatalog(join(repoRoot, 'skills')).loaded).toBe(true);
    expect(catalogUnavailableMessage(failed)).toMatch(/QUIVER_SKILLS_DIR/);
  });

  it('makes list_skills and get_skill return an error, not an empty or partial answer', async () => {
    const s = new McpServer({ name: 't', version: '0' }) as unknown as { handlers: Map<string, (a: unknown) => Promise<{ isError?: boolean; content: { text: string }[] }>> };
    registerSkillTools(s as unknown as McpServer, { toolNames: () => [], catalog: () => failed });
    for (const [tool, args] of [['list_skills', {}], ['get_skill', { name: 'positioning-memo' }]] as const) {
      const result = await s.handlers.get(tool)!(args);
      expect(result.isError, tool).toBe(true);
      expect(result.content[0].text, tool).toMatch(/catalog did not load/i);
    }
  });
});
