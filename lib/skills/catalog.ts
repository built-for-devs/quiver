/**
 * The vendored Artemis catalog (lib/skills/catalog.ts)
 *
 * What it does: Indexes /skills (written by scripts/vendor-artemis.mjs) into
 *   skills and adapters with their Artemis frontmatter, and finds each
 *   skill's template, rubric(s), example and other reference files. File
 *   bodies are read on demand. This is what the MCP skill tools serve.
 *
 * What it reads from: QUIVER_SKILLS_DIR (optional), skills/PINNED_VERSION, skills/conventions/SKILL.md,
 *   skills/<skill>/SKILL.md + references/*.md, skills/_adapters/<adapter>/...
 *
 * What it produces: `getCatalog()` (cached for the process; the directory only
 *   changes with a deploy), `readCatalogFile(entry, relPath)`, and the pure
 *   helpers the tests use: `parseSkillMeta`, `pickTemplate`, `pickExample`.
 *
 * Edge cases:
 *   - `_` prefixed directories (`_template`, `_adapters`) and `conventions`
 *     are not skills. A directory without SKILL.md is skipped.
 *   - `artemis-output-type` may list several deliverables ("a, b"); the first
 *     is the skill's output type, each rubric is matched by its frontmatter
 *     `output_type`. `"none"` means the skill doesn't score.
 *   - `artemis-adapters` marks optional categories with "(optional)".
 *   - Template and example: the file named for the output type wins, else
 *     the one SKILL.md cites first, else the first by name.
 *   - Reference paths are only ever `references/<file>.md` under the entry's
 *     own directory; anything else reads as null.
 */

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';

/**
 * Where the catalog is: QUIVER_SKILLS_DIR when set (the stdio MCP server can
 * be started from any directory), else ./skills, else ../skills (started
 * from mcp/).
 */
export function skillsRoot(env: Record<string, string | undefined> = process.env, cwd: string = process.cwd()): string {
  if (env.QUIVER_SKILLS_DIR) return env.QUIVER_SKILLS_DIR;
  const here = join(cwd, 'skills');
  const parent = join(cwd, '..', 'skills');
  return !existsSync(here) && existsSync(join(parent, 'conventions', 'SKILL.md')) ? parent : here;
}

/**
 * The catalog in the deployed app: a literal `process.cwd()` path, which the
 * Next.js file tracer follows, so the routes that read it ship with it
 * (next.config.mjs also lists them; scripts/check-skills-traced.mjs checks).
 * QUIVER_SKILLS_DIR, or ../skills for the stdio server started from mcp/,
 * applies only where ./skills is absent.
 */
const DEPLOYED_SKILLS_ROOT = join(process.cwd(), 'skills');

export const SKILLS_ROOT = existsSync(DEPLOYED_SKILLS_ROOT) && !process.env.QUIVER_SKILLS_DIR ? DEPLOYED_SKILLS_ROOT : skillsRoot();
export const ADAPTERS_SUBDIR = '_adapters';
export const CONVENTIONS_SKILL = 'conventions';
const REFERENCE_FILE = /^[A-Za-z0-9][A-Za-z0-9._-]*\.md$/;

export type CatalogKind = 'skill' | 'adapter';

export interface AdapterUse {
  category: string;
  optional: boolean;
}

export interface CatalogRubricFile {
  path: string;
  outputType: string | null;
}

export interface CatalogEntry {
  name: string;
  kind: CatalogKind;
  description: string;
  /** Absolute directory of the entry. */
  dir: string;
  /** Every declared output type, first is the primary; empty when the skill doesn't score. */
  outputTypes: string[];
  adapters: AdapterUse[];
  /** `artemis-quiver-tools` when the skill declares it, else null. */
  quiverToolsMeta: string[] | null;
  /** Adapter entries: the category and tool they implement. */
  adapterCategory: string | null;
  adapterTool: string | null;
  /** `references/<file>.md` paths, sorted. */
  references: string[];
  templatePath: string | null;
  rubrics: CatalogRubricFile[];
  examplePath: string | null;
}

export interface Catalog {
  /** False when the root has no conventions/SKILL.md: the catalog did not load, and nothing is served from it. */
  loaded: boolean;
  version: string;
  root: string;
  conventions: string;
  /** `_template/references/deliverable-template.md`: the template an installed skill without one uses. */
  genericTemplate: string | null;
  /** `_template/references/deliverable-rubric.md`: the rubric an installed skill without one uses. */
  genericRubric: string | null;
  skills: Map<string, CatalogEntry>;
  adapters: Map<string, CatalogEntry>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function list(raw: unknown): string[] {
  if (typeof raw !== 'string') return [];
  const value = raw.trim();
  if (!value || value.toLowerCase() === 'none') return [];
  return value.split(',').map((v) => v.trim()).filter(Boolean);
}

export interface SkillMeta {
  description: string;
  outputTypes: string[];
  adapters: AdapterUse[];
  quiverToolsMeta: string[] | null;
  adapterCategory: string | null;
  adapterTool: string | null;
}

/** Read the Artemis contract from a SKILL.md's frontmatter. Never throws. */
export function parseSkillMeta(skillMd: string): SkillMeta {
  let data: Record<string, unknown> = {};
  try {
    data = matter(skillMd).data as Record<string, unknown>;
  } catch {
    data = {};
  }
  const meta = isRecord(data.metadata) ? data.metadata : {};
  const adapters = list(meta['artemis-adapters']).map((raw) => {
    const optional = /\(optional\)/i.test(raw);
    return { category: raw.replace(/\(optional\)/i, '').trim(), optional };
  });
  const tools = meta['artemis-quiver-tools'];
  return {
    description: typeof data.description === 'string' ? data.description.trim() : '',
    outputTypes: list(meta['artemis-output-type']),
    adapters: adapters.filter((a) => a.category),
    quiverToolsMeta: typeof tools === 'string' ? list(tools) : null,
    adapterCategory: typeof meta['artemis-adapter-category'] === 'string' ? meta['artemis-adapter-category'].trim() : null,
    adapterTool: typeof meta['artemis-adapter-tool'] === 'string' ? meta['artemis-adapter-tool'].trim() : null,
  };
}

/** The order SKILL.md cites `references/<file>` in. */
function citationOrder(skillMd: string): string[] {
  const seen: string[] = [];
  for (const match of Array.from(skillMd.matchAll(/references\/([A-Za-z0-9._-]+\.md)/g))) {
    const path = `references/${match[1]}`;
    if (!seen.includes(path)) seen.push(path);
  }
  return seen;
}

function pickByRule(candidates: string[], skillMd: string, preferred: string | null): string | null {
  if (candidates.length === 0) return null;
  if (preferred && candidates.includes(preferred)) return preferred;
  const cited = citationOrder(skillMd).find((p) => candidates.includes(p));
  return cited ?? [...candidates].sort()[0];
}

export { citationOrder };

export function pickTemplate(references: string[], skillMd: string, outputType: string | null): string | null {
  const templates = references.filter((p) => p.endsWith('-template.md'));
  return pickByRule(templates, skillMd, outputType ? `references/${outputType}-template.md` : null);
}

export function pickExample(references: string[], skillMd: string): string | null {
  return pickByRule(references.filter((p) => /^references\/example-/.test(p)), skillMd, null);
}

function rubricOutputType(content: string): string | null {
  try {
    const data = matter(content).data as Record<string, unknown>;
    return typeof data.output_type === 'string' ? data.output_type.trim() : null;
  } catch {
    return null;
  }
}

function directories(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('_'))
    .map((e) => e.name)
    .sort();
}

function referenceFiles(dir: string): string[] {
  const refs = join(dir, 'references');
  if (!existsSync(refs)) return [];
  return readdirSync(refs, { withFileTypes: true })
    .filter((e) => e.isFile() && REFERENCE_FILE.test(e.name))
    .map((e) => `references/${e.name}`)
    .sort();
}

function indexEntry(name: string, dir: string, kind: CatalogKind): CatalogEntry | null {
  const skillPath = join(dir, 'SKILL.md');
  if (!existsSync(skillPath)) return null;
  const skillMd = readFileSync(skillPath, 'utf8');
  const meta = parseSkillMeta(skillMd);
  const references = referenceFiles(dir);
  const primary = meta.outputTypes[0] ?? null;
  const rubrics = kind === 'skill'
    ? references
        .filter((p) => p.endsWith('-rubric.md'))
        .map((path) => ({ path, outputType: rubricOutputType(readFileSync(join(dir, path), 'utf8')) }))
    : [];
  return {
    name,
    kind,
    dir,
    ...meta,
    references,
    templatePath: kind === 'skill' ? pickTemplate(references, skillMd, primary) : null,
    rubrics,
    examplePath: kind === 'skill' ? pickExample(references, skillMd) : null,
  };
}

/** Build the index for a catalog root. Exported for tests; the app uses `getCatalog()`. */
export function indexCatalog(root: string = SKILLS_ROOT): Catalog {
  const skills = new Map<string, CatalogEntry>();
  for (const name of directories(root)) {
    if (name === CONVENTIONS_SKILL) continue;
    const entry = indexEntry(name, join(root, name), 'skill');
    if (entry) skills.set(name, entry);
  }
  const adapters = new Map<string, CatalogEntry>();
  for (const name of directories(join(root, ADAPTERS_SUBDIR))) {
    const entry = indexEntry(name, join(root, ADAPTERS_SUBDIR, name), 'adapter');
    if (entry) adapters.set(name, entry);
  }
  const read = (path: string) => (existsSync(path) ? readFileSync(path, 'utf8') : '');
  const generic = (file: string) => read(join(root, '_template', 'references', file)) || null;
  const conventions = read(join(root, CONVENTIONS_SKILL, 'SKILL.md'));
  return {
    loaded: conventions.trim().length > 0,
    version: read(join(root, 'PINNED_VERSION')).trim() || 'unknown',
    root,
    conventions,
    genericTemplate: generic('deliverable-template.md'),
    genericRubric: generic('deliverable-rubric.md'),
    skills,
    adapters,
  };
}

/** What a skill tool returns when the catalog did not load. */
export function catalogUnavailableMessage(catalog: Catalog): string {
  return (
    `The Artemis skill catalog did not load: ${join(catalog.root, CONVENTIONS_SKILL, 'SKILL.md')} is missing. ` +
    'Set QUIVER_SKILLS_DIR to the absolute path of the skills directory, or run the server from a full checkout.'
  );
}

let cached: Catalog | null = null;

export function getCatalog(): Catalog {
  if (!cached) cached = indexCatalog();
  return cached;
}

/** Look up a skill or adapter by name. */
export function findCatalogEntry(name: string, catalog: Catalog = getCatalog()): CatalogEntry | null {
  return catalog.skills.get(name) ?? catalog.adapters.get(name) ?? null;
}

/** The shipped rubric file for an output type (falls back to the only rubric). */
export function rubricFileFor(entry: CatalogEntry, outputType: string | null): CatalogRubricFile | null {
  if (!outputType) return null;
  return (
    entry.rubrics.find((r) => r.outputType === outputType) ??
    entry.rubrics.find((r) => r.path === `references/${outputType}-rubric.md`) ??
    (entry.rubrics.length === 1 ? entry.rubrics[0] : null)
  );
}

/** SKILL.md, or a `references/<file>.md` of the entry; null for anything else. */
export function readCatalogFile(entry: CatalogEntry, relPath: string): string | null {
  if (relPath === 'SKILL.md') return readFileSync(join(entry.dir, 'SKILL.md'), 'utf8');
  if (!entry.references.includes(relPath)) return null;
  return readFileSync(join(entry.dir, relPath), 'utf8');
}
