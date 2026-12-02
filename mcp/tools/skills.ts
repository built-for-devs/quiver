/**
 * MCP skill tools (mcp/tools/skills.ts)
 *
 * The Artemis catalog over MCP. `list_skills` is what a client reads to
 * decide; `get_skill` returns the method to follow: the conventions on top,
 * SKILL.md, the template, the rubric (the workspace's own when it has one,
 * else the shipped file), one example, the adapters for the categories the
 * workspace's integrations config names, the reference files as resources
 * and the Quiver tools the skill calls. Each shipped skill is also an MCP
 * prompt of the same name, and each template, rubric, example and reference
 * file an MCP resource; `get_skill` is the floor that works in every client.
 *
 * Both tools only read, so both are on the read-only allowlist. A read-only
 * caller is shown only the Quiver tools it can call in `quiver_tools`.
 */

import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { getArtifacts } from '@/lib/db/artifacts';
import { getIntegrations } from '@/lib/db/integrations';
import { RUBRIC_ARTIFACT_TYPE, selectRubric, serializeRubric } from '@/lib/artifacts/rubric';
import { catalogUnavailableMessage, findCatalogEntry, getCatalog, readCatalogFile, rubricFileFor, type Catalog } from '@/lib/skills/catalog';
import {
  buildSkillPayload,
  closestNames,
  fileUri,
  listSkillRows,
  parseFileUri,
  rubricUri,
  type SkillRubric,
} from '@/lib/skills/skill-payload';
import { canCallTool, type McpRole } from '../lib/read-only-tools.js';
import { text, error } from '../lib/response.js';

const NAME = /^[a-z0-9][a-z0-9_-]{0,63}$/;
const AUDIENCE = /^[a-z0-9][a-z0-9_-]{0,63}$/;

export const GET_SKILL_DESCRIPTION =
  'Load the Artemis method before producing any marketing deliverable: positioning, messaging, content strategy, blog or social drafts, launch plans, sales kits, lifecycle email, SEO or AI-visibility audits, competitor work, weekly reports, research synthesis. Call this first, then follow the method it returns.';

export const listSkillsArgs = {
  kind: z.enum(['skill', 'adapter', 'all']).optional().default('skill').describe('"skill" (default), "adapter" or "all"'),
  filter: z.string().trim().max(100).optional().describe('Only names or descriptions containing this text'),
};

export const getSkillArgs = {
  name: z.string().trim().min(1).max(64).describe('The skill or adapter name from list_skills'),
  audience: z.string().trim().max(64).optional().describe('Audience slug; picks the audience-specific workspace rubric'),
};

/** The workspace's own rubric for an output type, as `get_skill` and rubric resources return it. */
export async function workspaceRubric(outputType: string, audience?: string | null): Promise<SkillRubric | null> {
  const candidates = await getArtifacts({ type: RUBRIC_ARTIFACT_TYPE, excludeArchived: true });
  const selected = selectRubric(candidates, outputType, audience ?? null);
  return selected ? { source: 'workspace', output_type: outputType, content: serializeRubric(selected.rubric) } : null;
}

/** Workspace over shipped, for a rubric resource. Null when neither exists. */
export async function resolveRubric(catalog: Catalog, outputType: string, audience?: string | null): Promise<SkillRubric | null> {
  const own = await workspaceRubric(outputType, audience);
  if (own) return own;
  for (const entry of Array.from(catalog.skills.values())) {
    if (!entry.outputTypes.includes(outputType)) continue;
    const file = rubricFileFor(entry, outputType);
    const content = file ? readCatalogFile(entry, file.path) : null;
    if (content) return { source: 'shipped', output_type: outputType, content };
  }
  return null;
}

export function unknownSkillMessage(name: string, catalog: Catalog): string {
  const names = Array.from(catalog.skills.keys()).concat(Array.from(catalog.adapters.keys()));
  return `No skill or adapter named '${name}'. Closest: ${closestNames(name, names).join(', ')}. list_skills shows them all.`;
}

export interface SkillToolOptions {
  /** Every Quiver MCP tool name, for `quiver_tools` when a skill declares none. */
  toolNames: () => readonly string[];
  /** The caller's role: `quiver_tools` lists only the tools it can call. Default `full`. */
  role?: McpRole;
  catalog?: () => Catalog;
}

export function registerSkillTools(server: McpServer, options: SkillToolOptions) {
  const catalogOf = options.catalog ?? getCatalog;
  const role = options.role ?? 'full';

  server.tool(
    'list_skills',
    'List the Artemis skills (or adapters) this workspace can run: name, one-line description, output type, the adapter categories each uses and which of those the workspace has not configured. Read this to pick a skill, then load it with get_skill.',
    listSkillsArgs,
    async ({ kind, filter }) => {
      try {
        const catalog = catalogOf();
        if (!catalog.loaded) return error(catalogUnavailableMessage(catalog));
        const integrations = await getIntegrations();
        const skills = listSkillRows(catalog, { kind, filter, integrations });
        return text(JSON.stringify({ catalog_version: catalog.version, skills }, null, 2));
      } catch (err) {
        console.error('[quiver-mcp] list_skills error:', err);
        return error(err instanceof Error ? err.message : 'Failed to list skills');
      }
    }
  );

  server.tool('get_skill', GET_SKILL_DESCRIPTION, getSkillArgs, async ({ name, audience }) => {
    try {
      const catalog = catalogOf();
      if (!catalog.loaded) return error(catalogUnavailableMessage(catalog));
      const wanted = name.toLowerCase();
      const entry = NAME.test(wanted) ? findCatalogEntry(wanted, catalog) : null;
      if (!entry) return error(unknownSkillMessage(name, catalog));
      const slug = audience && AUDIENCE.test(audience.toLowerCase()) ? audience.toLowerCase() : null;
      const outputType = entry.kind === 'skill' ? entry.outputTypes[0] ?? null : null;
      const payload = buildSkillPayload({
        catalog,
        entry,
        integrations: await getIntegrations(),
        workspaceRubric: outputType ? await workspaceRubric(outputType, slug) : null,
        audience: slug,
        toolNames: options.toolNames(),
      });
      const visible = { ...payload, quiver_tools: payload.quiver_tools.filter((t) => canCallTool(role, t)) };
      return text(JSON.stringify(visible, null, 2));
    } catch (err) {
      console.error('[quiver-mcp] get_skill error:', err);
      return error(err instanceof Error ? err.message : 'Failed to load the skill');
    }
  });

  registerSkillPrompts(server, catalogOf());
  registerSkillResources(server, catalogOf);
}

/**
 * The prompt's `audience`, checked against AUDIENCE before it goes into the
 * prompt text: a client could otherwise put any instruction there. Empty is
 * none; anything that is not a slug is refused.
 */
export function promptAudience(audience: string | undefined): string | null {
  const value = audience?.trim().toLowerCase() ?? '';
  if (!value) return null;
  if (!AUDIENCE.test(value)) throw new Error('audience must be a slug: lowercase letters, digits, - and _, at most 64 characters.');
  return value;
}

/** One prompt per shipped skill, same name; it hands the client to get_skill so runs and rubrics resolve. */
function registerSkillPrompts(server: McpServer, catalog: Catalog) {
  for (const entry of Array.from(catalog.skills.values())) {
    server.prompt(
      entry.name,
      entry.description,
      { audience: z.string().optional().describe('Audience slug') },
      ({ audience }) => {
        const slug = promptAudience(audience);
        return {
          description: entry.description,
          messages: [
            {
              role: 'user' as const,
              content: {
                type: 'text' as const,
                text:
                  `Run the Artemis skill "${entry.name}". Call get_skill with name "${entry.name}"` +
                  (slug ? ` and audience "${slug}"` : '') +
                  ', then follow the conventions and the method it returns.',
              },
            },
          ],
        };
      }
    );
  }
}

function markdown(uri: string, body: string) {
  return { contents: [{ uri, mimeType: 'text/markdown', text: body }] };
}

function firstValue(v: string | string[] | undefined): string {
  return (Array.isArray(v) ? v[0] : v) ?? '';
}

function registerSkillResources(server: McpServer, catalogOf: () => Catalog) {
  const fileList = (kind: 'skill' | 'adapter') => () => {
    const catalog = catalogOf();
    const entries = kind === 'skill' ? catalog.skills : catalog.adapters;
    const resources = Array.from(entries.values()).flatMap((entry) =>
      entry.references
        .filter((path) => !entry.rubrics.some((r) => r.path === path && r.outputType))
        .map((path) => ({ uri: fileUri(entry, path), name: `${entry.name}/${path}`, mimeType: 'text/markdown' }))
    );
    return { resources };
  };

  const readFile = async (uri: URL) => {
    const parsed = parseFileUri(uri.href);
    const catalog = catalogOf();
    const entry = parsed ? (parsed.kind === 'skill' ? catalog.skills.get(parsed.name) : catalog.adapters.get(parsed.name)) : null;
    const body = entry && parsed ? readCatalogFile(entry, parsed.relPath) : null;
    if (body === null) throw new Error(`No catalog file at ${uri.href}.`);
    return markdown(uri.href, body);
  };

  server.resource(
    'artemis-skill-files',
    new ResourceTemplate('artemis://skills/{name}/references/{file}', { list: fileList('skill') }),
    { description: 'Templates, examples and reference files of the Artemis skills', mimeType: 'text/markdown' },
    readFile
  );
  server.resource(
    'artemis-adapter-files',
    new ResourceTemplate('artemis://adapters/{name}/references/{file}', { list: fileList('adapter') }),
    { description: 'Reference files of the Artemis adapters', mimeType: 'text/markdown' },
    readFile
  );

  const rubricList = () => {
    const types = new Set<string>();
    for (const entry of Array.from(catalogOf().skills.values())) entry.rubrics.forEach((r) => r.outputType && types.add(r.outputType));
    return {
      resources: Array.from(types).sort().map((t) => ({ uri: rubricUri(t), name: `rubric: ${t}`, mimeType: 'application/json' })),
    };
  };
  const readRubric = async (uri: URL, variables: Record<string, string | string[]>) => {
    const outputType = firstValue(variables.output_type).toLowerCase();
    const audience = firstValue(variables.audience).toLowerCase() || null;
    if (!NAME.test(outputType) || (audience && !AUDIENCE.test(audience))) throw new Error(`Not a rubric URI: ${uri.href}.`);
    const rubric = await resolveRubric(catalogOf(), outputType, audience);
    if (!rubric) throw new Error(`No rubric for output type '${outputType}'.`);
    return { contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(rubric, null, 2) }] };
  };
  server.resource(
    'artemis-rubrics',
    new ResourceTemplate('artemis://rubrics/{output_type}', { list: rubricList }),
    { description: 'The rubric for an output type: the workspace rubric when it has one, else the shipped one', mimeType: 'application/json' },
    readRubric
  );
  server.resource(
    'artemis-audience-rubrics',
    new ResourceTemplate('artemis://rubrics/{output_type}/{audience}', { list: undefined }),
    { description: 'The rubric for an output type and audience', mimeType: 'application/json' },
    readRubric
  );
}
