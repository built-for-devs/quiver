/**
 * Skill payloads (lib/skills/skill-payload.ts)
 *
 * What it does: The pure half of the MCP skill tools: the `list_skills`
 *   rows, the `get_skill` body (conventions on top, SKILL.md, template,
 *   rubric, example, the adapters for the categories the workspace's
 *   integrations config names, resources and the Quiver tools the skill
 *   calls), the 120,000-character split, resource URIs, and the three
 *   closest names for an unknown skill.
 *
 * What it reads from: a `Catalog` (lib/skills/catalog.ts), the workspace's
 *   integrations config and rubric, passed in. No I/O beyond the catalog's
 *   on-demand file reads.
 *
 * What it produces: `listSkillRows`, `buildSkillPayload`, `closestNames`,
 *   `quiverToolsFor`, `adaptersFor`, `rubricUri`, `fileUri`, `parseFileUri`,
 *   `MAX_SKILL_PAYLOAD_CHARS`.
 *
 * Edge cases:
 *   - Oversized: when conventions + SKILL.md + template + rubric + example +
 *     adapters exceed MAX_SKILL_PAYLOAD_CHARS, the rubric and the example
 *     are not inlined and are listed as resources instead (`rubric: null`,
 *     `example: null`). Conventions, SKILL.md, the template and the adapters
 *     stay inline.
 *   - `needs_connector` lists every declared adapter category (optional ones
 *     included) the integrations config does not name.
 *   - A configured category whose tool has no adapter in the catalog is left
 *     out of `adapters`; the skill's own text says what to do then.
 *   - Quiver tool names are matched in SKILL.md only as `name` in backticks
 *     or `name(`, so words like "recall" in prose do not count.
 */

import type { IntegrationsConfig } from '@/lib/integrations/config';
import {
  readCatalogFile,
  rubricFileFor,
  type Catalog,
  type CatalogEntry,
  type CatalogKind,
} from '@/lib/skills/catalog';

export const MAX_SKILL_PAYLOAD_CHARS = 120_000;
export const SKILL_URI_PREFIX = 'artemis://skills/';
export const ADAPTER_URI_PREFIX = 'artemis://adapters/';
export const RUBRIC_URI_PREFIX = 'artemis://rubrics/';

export type ResourceKind = 'rubric' | 'example' | 'reference';

export interface SkillResource {
  uri: string;
  kind: ResourceKind;
}

/**
 * Where a rubric came from: the workspace's own rubric artifact, a file the
 * vetted catalog ships, or an installed skill's own file (`installed`, not
 * vetted; it never stands in for a shipped output type's rubric).
 */
export interface SkillRubric {
  source: 'workspace' | 'shipped' | 'installed';
  output_type: string;
  content: string;
}

export interface SkillListRow {
  name: string;
  kind: CatalogKind;
  description: string;
  output_type: string | null;
  adapters: string[];
  needs_connector: string[];
  installed: boolean;
  /** Installed skills only: a shipped skill has the same name and wins in get_skill. */
  shadowed?: boolean;
}

export interface SkillPayload {
  name: string;
  kind: CatalogKind;
  catalog_version: string;
  conventions: string;
  skill: string;
  template: string | null;
  rubric: SkillRubric | null;
  example: string | null;
  adapters: { name: string; content: string }[];
  resources: SkillResource[];
  quiver_tools: string[];
}

export function fileUri(entry: Pick<CatalogEntry, 'kind' | 'name'>, relPath: string): string {
  return `${entry.kind === 'adapter' ? ADAPTER_URI_PREFIX : SKILL_URI_PREFIX}${entry.name}/${relPath}`;
}

export function rubricUri(outputType: string, audience?: string | null): string {
  return `${RUBRIC_URI_PREFIX}${outputType}${audience ? `/${audience}` : ''}`;
}

/** `{ kind, name, relPath }` for a skill or adapter file URI, else null. */
export function parseFileUri(uri: string): { kind: CatalogKind; name: string; relPath: string } | null {
  const match = uri.match(/^artemis:\/\/(skills|adapters)\/([a-z0-9][a-z0-9_-]*)\/(references\/[A-Za-z0-9][A-Za-z0-9._-]*\.md)$/);
  if (!match) return null;
  return { kind: match[1] === 'adapters' ? 'adapter' : 'skill', name: match[2], relPath: match[3] };
}

function configured(integrations: IntegrationsConfig, category: string): boolean {
  return Object.prototype.hasOwnProperty.call(integrations, category);
}

export function listSkillRows(
  catalog: Catalog,
  options: { kind: CatalogKind | 'all'; filter?: string; integrations: IntegrationsConfig }
): SkillListRow[] {
  const needle = options.filter?.trim().toLowerCase() ?? '';
  const entries = [
    ...(options.kind !== 'adapter' ? Array.from(catalog.skills.values()) : []),
    ...(options.kind !== 'skill' ? Array.from(catalog.adapters.values()) : []),
  ];
  return entries
    .filter((e) => !needle || e.name.toLowerCase().includes(needle) || e.description.toLowerCase().includes(needle))
    .map((e) => ({
      name: e.name,
      kind: e.kind,
      description: e.description,
      output_type: e.outputTypes[0] ?? null,
      adapters: e.adapters.map((a) => a.category),
      needs_connector: e.adapters.filter((a) => !configured(options.integrations, a.category)).map((a) => a.category),
      installed: false,
    }));
}

/** The adapter for each declared category the workspace configured, in declaration order. */
export function adaptersFor(entry: Pick<CatalogEntry, 'adapters'>, catalog: Catalog, integrations: IntegrationsConfig): CatalogEntry[] {
  const out: CatalogEntry[] = [];
  for (const use of entry.adapters) {
    const config = integrations[use.category];
    if (!config) continue;
    const adapter = Array.from(catalog.adapters.values()).find(
      (a) => a.adapterCategory === use.category && a.adapterTool === config.tool
    );
    if (adapter && !out.includes(adapter)) out.push(adapter);
  }
  return out;
}

export function quiverToolsFor(entry: Pick<CatalogEntry, 'quiverToolsMeta'>, skillMd: string, toolNames: readonly string[]): string[] {
  if (entry.quiverToolsMeta) return entry.quiverToolsMeta;
  return toolNames.filter((tool) => {
    const escaped = tool.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\`${escaped}\`|\\b${escaped}\\(`).test(skillMd);
  });
}

export function payloadSize(parts: (string | null | undefined)[]): number {
  return size(parts);
}

function size(parts: (string | null | undefined)[]): number {
  return parts.reduce((sum, p) => sum + (p?.length ?? 0), 0);
}

export interface BuildPayloadInput {
  catalog: Catalog;
  entry: CatalogEntry;
  integrations: IntegrationsConfig;
  /** The workspace's own rubric for the skill's output type, when it has one. */
  workspaceRubric: SkillRubric | null;
  audience?: string | null;
  toolNames: readonly string[];
  maxChars?: number;
}

export function buildSkillPayload(input: BuildPayloadInput): SkillPayload {
  const { catalog, entry } = input;
  const skill = readCatalogFile(entry, 'SKILL.md') ?? '';
  const base = {
    name: entry.name,
    kind: entry.kind,
    catalog_version: catalog.version,
    conventions: catalog.conventions,
    skill,
    quiver_tools: quiverToolsFor(entry, skill, input.toolNames),
  };

  if (entry.kind === 'adapter') {
    return {
      ...base,
      template: null,
      rubric: null,
      example: null,
      adapters: [],
      resources: entry.references.map((p) => ({ uri: fileUri(entry, p), kind: 'reference' as const })),
    };
  }

  const outputType = entry.outputTypes[0] ?? null;
  const template = entry.templatePath ? readCatalogFile(entry, entry.templatePath) : null;
  const example = entry.examplePath ? readCatalogFile(entry, entry.examplePath) : null;
  const shippedRubricFile = rubricFileFor(entry, outputType);
  const rubric: SkillRubric | null =
    input.workspaceRubric ??
    (shippedRubricFile && outputType
      ? { source: 'shipped', output_type: outputType, content: readCatalogFile(entry, shippedRubricFile.path) ?? '' }
      : null);
  const adapters = adaptersFor(entry, catalog, input.integrations).map((a) => ({
    name: a.name,
    content: readCatalogFile(a, 'SKILL.md') ?? '',
  }));

  const total = size([base.conventions, skill, template, rubric?.content, example, ...adapters.map((a) => a.content)]);
  const split = total > (input.maxChars ?? MAX_SKILL_PAYLOAD_CHARS);

  const resources: SkillResource[] = [];
  if (split && rubric) resources.push({ uri: rubricUri(rubric.output_type, input.audience), kind: 'rubric' });
  if (split && entry.examplePath) resources.push({ uri: fileUri(entry, entry.examplePath), kind: 'example' });
  for (const path of entry.references) {
    if (path === entry.templatePath || path === entry.examplePath) continue;
    const rubricFile = entry.rubrics.find((r) => r.path === path);
    if (rubricFile?.outputType) {
      if (rubricFile === shippedRubricFile) continue;
      resources.push({ uri: rubricUri(rubricFile.outputType, input.audience), kind: 'rubric' });
      continue;
    }
    resources.push({ uri: fileUri(entry, path), kind: /^references\/example-/.test(path) ? 'example' : 'reference' });
  }

  return {
    ...base,
    template,
    rubric: split ? null : rubric,
    example: split ? null : example,
    adapters,
    resources,
  };
}

function levenshtein(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = temp;
    }
  }
  return row[b.length];
}

/** The `count` names nearest to `name`: a name containing it (or contained in it) first, then edit distance. */
export function closestNames(name: string, names: readonly string[], count = 3): string[] {
  const wanted = name.trim().toLowerCase();
  return [...names]
    .map((n) => ({
      n,
      contains: n.includes(wanted) || wanted.includes(n) ? 0 : 1,
      distance: levenshtein(wanted, n),
    }))
    .sort((a, b) => a.contains - b.contains || a.distance - b.distance || a.n.localeCompare(b.n))
    .slice(0, count)
    .map((x) => x.n);
}
