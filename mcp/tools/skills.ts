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
 * The workspace's enabled installed skills (Settings, Skills) are listed
 * after the shipped ones and load through the same `get_skill`. A shipped
 * skill or adapter wins on a name collision: the installed row is listed with
 * `shadowed: true` and never loads.
 *
 * `get_skill` of a skill opens a run (`startRun`, job = the skill name unless
 * `job` is given) with its `host`. Only a `runner` run can be refused; the
 * skill is still returned, with `run_id: null` and `refused: { reason }`.
 *
 * Both tools are on the read-only allowlist. For the read-only key,
 * `get_skill` opens no run (it never writes) and returns `run_id: null`, and
 * `quiver_tools` lists only the Quiver tools that key can call.
 */

import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { getArtifacts } from '@/lib/db/artifacts';
import { getIntegrations } from '@/lib/db/integrations';
import { RUBRIC_ARTIFACT_TYPE, selectRubric, serializeRubric } from '@/lib/artifacts/rubric';
import { catalogUnavailableMessage, findCatalogEntry, getCatalog, parseSkillMeta, readCatalogFile, rubricFileFor, type Catalog } from '@/lib/skills/catalog';
import { findEnabledInstalledSkill, getEnabledInstalledSkillBodies, getEnabledInstalledSkillNames, getEnabledInstalledSkillRows } from '@/lib/db/installed-skills';
import { buildInstalledPayload, installedListRow, installedOwnRubric, installedReferences, installedRubric, INSTALLED_URI_PREFIX, isShadowed } from '@/lib/skills/installed';
import {
  buildSkillPayload,
  closestNames,
  fileUri,
  listSkillRows,
  parseFileUri,
  rubricUri,
  type SkillPayload,
  type SkillRubric,
} from '@/lib/skills/skill-payload';
import { startRun } from '@/lib/db/agent-runs';
import { DEFAULT_RUN_HOST, JOB_SLUG, MAX_TIMEOUT_SECONDS, RUN_HOSTS, RUN_SCHEDULES, type RunRefusalReason } from '@/lib/agent/run-rules';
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
  host: z.enum(RUN_HOSTS).optional().describe('Who runs it: "claude-app" (default), "scheduled" (a Claude scheduled task) or "runner" (the self-hosted Artemis runner)'),
  job: z.string().trim().max(64).optional().describe('Run name; defaults to the skill name, so two runner jobs using one skill have separate locks'),
  timeout_sec: z.number().int().positive().max(MAX_TIMEOUT_SECONDS).optional().describe('Runner only, required there: the lock is this plus five minutes'),
  schedule: z.enum(RUN_SCHEDULES).optional().describe('"daily", "weekly" or "other"; a daily or weekly runner job runs once a day'),
  force: z.boolean().optional().describe('Runner only: start even though the job already ran today (never overrides paused or locked)'),
};

/** Who MCP writes are recorded as. */
const MCP_ACTOR = 'mcp';

type RunArgs = {
  host?: (typeof RUN_HOSTS)[number];
  job?: string;
  timeout_sec?: number;
  schedule?: (typeof RUN_SCHEDULES)[number];
  force?: boolean;
};

type RunOpening =
  | { run_id: string; expired_run_ids: string[] }
  | { run_id: null; refused?: { reason: RunRefusalReason }; expired_run_ids: string[] };

/**
 * Open the run for a skill (run_started with the skill as the job). Only a
 * runner run can be refused; the refusal is returned, never thrown.
 */
async function openRun(skill: string, args: RunArgs): Promise<RunOpening | { error: string }> {
  const host = args.host ?? DEFAULT_RUN_HOST;
  const job = (args.job ?? skill).toLowerCase();
  if (!JOB_SLUG.test(job)) return { error: `job '${args.job}' is not a slug: lowercase letters, digits, - and _.` };
  if (host === 'runner' && args.timeout_sec === undefined) {
    return { error: 'A runner run needs timeout_sec: its lock is the timeout plus five minutes.' };
  }
  const result = await startRun({
    job,
    host,
    timeoutSec: args.timeout_sec,
    schedule: args.schedule ?? 'other',
    force: host === 'runner' ? args.force ?? false : false,
    startedBy: MCP_ACTOR,
    skill,
  });
  if ('refused' in result) return { run_id: null, refused: { reason: result.reason }, expired_run_ids: result.expiredRunIds };
  return { run_id: result.runId, expired_run_ids: result.expiredRunIds };
}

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
  // An installed skill's output type: its own rubric file, picked as get_skill
  // picks it (installed), else the generic one (shipped). One query; a
  // shadowed skill is not served, so it does not count.
  for (const row of await getEnabledInstalledSkillRows()) {
    if (isShadowed(row.name.toLowerCase(), catalog)) continue;
    if (parseSkillMeta(row.skillContent).outputTypes[0] !== outputType) continue;
    const rubric = installedRubric(catalog, outputType, installedOwnRubric(row, outputType), null);
    if (rubric) return rubric;
  }
  return null;
}

export function unknownSkillMessage(name: string, catalog: Catalog, installedNames: readonly string[] = []): string {
  const names = Array.from(new Set(Array.from(catalog.skills.keys()).concat(Array.from(catalog.adapters.keys()), installedNames)));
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
        const shipped = listSkillRows(catalog, { kind, filter, integrations });
        // The workspace's enabled installed skills, after the shipped ones.
        const needle = filter?.trim().toLowerCase() ?? '';
        const installed = kind === 'adapter'
          ? []
          : (await getEnabledInstalledSkillBodies())
              .map((row) => installedListRow(row, catalog, integrations))
              .filter((r) => !needle || r.name.toLowerCase().includes(needle) || r.description.toLowerCase().includes(needle));
        const skills = shipped.concat(installed);
        return text(JSON.stringify({ catalog_version: catalog.version, skills }, null, 2));
      } catch (err) {
        console.error('[quiver-mcp] list_skills error:', err);
        return error(err instanceof Error ? err.message : 'Failed to list skills');
      }
    }
  );

  server.tool('get_skill', GET_SKILL_DESCRIPTION, getSkillArgs, async ({ name, audience, ...runArgs }) => {
    try {
      const catalog = catalogOf();
      if (!catalog.loaded) return error(catalogUnavailableMessage(catalog));
      const wanted = name.toLowerCase();
      const valid = NAME.test(wanted);
      // Shipped wins on a name collision; an installed skill loads only when no shipped one has its name.
      const entry = valid ? findCatalogEntry(wanted, catalog) : null;
      const installed = valid && !entry ? await findEnabledInstalledSkill(wanted) : null;
      if (!entry && !installed) {
        const names = (await getEnabledInstalledSkillNames()).map((r) => r.name.toLowerCase());
        return error(unknownSkillMessage(name, catalog, names));
      }
      const slug = audience && AUDIENCE.test(audience.toLowerCase()) ? audience.toLowerCase() : null;
      const integrations = await getIntegrations();
      let payload: SkillPayload;
      if (entry) {
        const outputType = entry.kind === 'skill' ? entry.outputTypes[0] ?? null : null;
        payload = buildSkillPayload({
          catalog,
          entry,
          integrations,
          workspaceRubric: outputType ? await workspaceRubric(outputType, slug) : null,
          audience: slug,
          toolNames: options.toolNames(),
        });
      } else {
        const row = installed!;
        const outputType = parseSkillMeta(row.skillContent).outputTypes[0] ?? null;
        payload = buildInstalledPayload({
          catalog,
          row,
          integrations,
          workspaceRubric: outputType ? await workspaceRubric(outputType, slug) : null,
          audience: slug,
          toolNames: options.toolNames(),
        });
      }
      const visible = { ...payload, quiver_tools: payload.quiver_tools.filter((t) => canCallTool(role, t)) };
      // An adapter is not a run: a skill loads it, inside the skill's own run.
      // The read-only key never writes, so it opens none either.
      const noRun: RunOpening = { run_id: null, expired_run_ids: [] };
      const run = payload.kind === 'skill' && role === 'full' ? await openRun(payload.name, runArgs) : noRun;
      if ('error' in run) return error(run.error);
      return text(JSON.stringify({ ...visible, ...run }, null, 2));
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

  server.resource(
    'artemis-installed-files',
    new ResourceTemplate(`${INSTALLED_URI_PREFIX}{name}/references/{file}`, { list: undefined }),
    { description: "Reference files of the workspace's installed skills", mimeType: 'text/markdown' },
    async (uri: URL, variables: Record<string, string | string[]>) => {
      const name = firstValue(variables.name).toLowerCase();
      const path = `references/${firstValue(variables.file)}`;
      // A shadowed installed skill is never served, here as in get_skill.
      const row = NAME.test(name) && !isShadowed(name, catalogOf()) ? await findEnabledInstalledSkill(name) : null;
      const ref = row ? installedReferences(row.references).find((r) => r.path === path) : undefined;
      if (!ref) throw new Error(`No installed skill file at ${uri.href}.`);
      return markdown(uri.href, ref.content);
    }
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
