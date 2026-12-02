/**
 * Skill Loading — lib/ai/skills.ts
 *
 * What it does: Loads marketing skill framework files from /skills and
 *   returns their content for injection into AI session system prompts.
 *
 * What it reads from: Markdown files in /skills/[skill-name]/SKILL.md.
 *   /skills is the vendored Artemis catalog (scripts/vendor-artemis.mjs); the
 *   names below are catalog names. When a re-pin renames a skill, the map
 *   follows the catalog's name (`signup` became `signup-cro`, `onboarding`
 *   became `onboarding-cro`; the catalog's `onboarding` is a different skill).
 *
 * What it produces: Concatenated skill content strings with section headers,
 *   ready for system prompt injection.
 *
 * Edge cases:
 *   - Missing skill file: throws a descriptive error (not a silent empty string).
 *   - Unknown mode: throws with the list of valid modes.
 *   - Empty skill file: throws rather than injecting empty content.
 *   - A shipped skill or adapter wins over an installed skill with its name,
 *     here as over MCP, so an installed skill is looked up only for a name
 *     nothing shipped has.
 */

import { readFileSync } from 'fs';
import { join } from 'path';
import type { SessionMode, ArtifactType } from '@/types';
import { getEnabledInstalledSkillRows, matchInstalledSkill } from '@/lib/db/installed-skills';
import { findCatalogEntry, getCatalog, readCatalogFile } from '@/lib/skills/catalog';

const SKILLS_DIR = join(process.cwd(), 'skills');

// In-memory cache for skill file contents (TTL: 5 minutes)
const SKILL_CACHE_TTL = 300_000;
const skillCache = new Map<string, { content: string; loadedAt: number }>();

/** Skills loaded per session mode */
const MODE_SKILLS: Record<SessionMode, string[]> = {
  strategy: [
    'product-marketing',
    'marketing-psychology',
    'marketing-ideas',
    'launch',
    'competitors',
    'co-marketing',
  ],
  create: [], // Determined by artifact type
  feedback: ['customer-research'],
  analyze: ['analytics', 'ab-testing'],
  optimize: [
    'cro',
    'copy-editing',
    'ab-testing',
    'signup-cro',
    'onboarding-cro',
  ],
};

/** Artifact type → skill mapping for create mode */
const ARTIFACT_TYPE_SKILLS: Partial<Record<ArtifactType, string[]>> = {
  copywriting: ['copywriting'],
  email_sequence: ['emails'],
  cold_email: ['cold-email'],
  social_content: ['social'],
  ad_creative: ['ad-creative'],
  landing_page: ['copywriting', 'cro'],
  one_pager: ['sales-enablement'],
  positioning: ['product-marketing'],
  messaging: ['product-marketing'],
  content_strategy: ['content-strategy'],
  ab_test: ['ab-testing'],
  launch_strategy: ['launch'],
  competitor_analysis: ['competitors', 'competitor-profiling'],
  seo: ['seo-audit', 'ai-seo'],
  cro: ['cro'],
};

const DEFAULT_CREATE_SKILLS = ['copywriting'];

/**
 * Load specific skill files by name and return their concatenated content.
 * Each skill is wrapped with a section header.
 *
 * @throws Error if a skill file is missing or empty.
 */
// Validate skill name to prevent path traversal attacks.
// Only allows alphanumeric characters, hyphens, and underscores.
// Exported so API boundary callers (e.g. stream route validating extraSkills)
// can reject invalid names with a 4xx instead of a 500 from loadSkills().
export function isValidSkillName(name: string): boolean {
  return /^[a-zA-Z0-9_-]+$/.test(name);
}

export async function loadSkills(skillNames: string[]): Promise<string> {
  const sections: string[] = [];
  const now = Date.now();

  // Validate all names up-front so a bad name short-circuits before any I/O.
  for (const name of skillNames) {
    if (!isValidSkillName(name)) {
      throw new Error(
        `Invalid skill name: "${name}". Skill names may only contain letters, numbers, hyphens, and underscores.`
      );
    }
  }

  // A shipped skill or adapter wins on a name collision, on every surface
  // (here and the MCP's get_skill and list_skills), so an installed skill is
  // looked up only for a name nothing shipped has.
  const catalog = getCatalog();
  const shipped = skillNames.map((name) => findCatalogEntry(name.toLowerCase(), catalog));

  // One query for every name (this runs at session start), and none when
  // every name is shipped. DB-installed skills bypass the filesystem cache
  // because content can change at any time via admin actions.
  const rows = shipped.every(Boolean) ? [] : await getEnabledInstalledSkillRows();
  const installedResults = skillNames.map((name, i) => (shipped[i] ? null : matchInstalledSkill(rows, name)));

  for (let i = 0; i < skillNames.length; i++) {
    const name = skillNames[i];
    const installed = installedResults[i];
    const entry = shipped[i];

    // 1. A DB-installed skill, when nothing shipped has its name.
    if (installed) {
      sections.push(`## Skill: ${name}\n\n${installed.skillContent}`);
      continue;
    }

    // 2. A shipped adapter: its SKILL.md, as get_skill serves it.
    if (entry?.kind === 'adapter') {
      const adapter = readCatalogFile(entry, 'SKILL.md');
      if (!adapter?.trim()) throw new Error(`Skill file is empty: adapter ${entry.name}.`);
      sections.push(`## Skill: ${name}\n\n${adapter}`);
      continue;
    }

    // The directory is the catalog's name, whatever case was asked for.
    const dir = entry ? entry.name : name;

    // 3. Filesystem cache hit
    const cached = skillCache.get(dir);
    if (cached && now - cached.loadedAt < SKILL_CACHE_TTL) {
      sections.push(`## Skill: ${name}\n\n${cached.content}`);
      continue;
    }

    // 4. Filesystem read
    const filePath = join(SKILLS_DIR, dir, 'SKILL.md');
    let content: string;
    try {
      content = readFileSync(filePath, 'utf-8');
    } catch (error) {
      throw new Error(
        `Skill file not found: ${name}. Expected at: ${filePath}. ` +
          `The skills directory is the vendored Artemis catalog; re-vendor it with scripts/vendor-artemis.mjs.`,
        { cause: error }
      );
    }

    if (!content.trim()) {
      throw new Error(
        `Skill file is empty: ${name} at ${filePath}. ` +
          `The skills directory may be corrupted; re-vendor it with scripts/vendor-artemis.mjs.`
      );
    }

    skillCache.set(dir, { content, loadedAt: now });
    sections.push(`## Skill: ${name}\n\n${content}`);
  }

  return sections.join('\n\n---\n\n');
}

/**
 * Resolve and load the correct skills for a session mode.
 * For create mode, requires an artifact type to determine which skills to load.
 *
 * @throws Error if mode is invalid or artifact type is missing for create mode.
 */
export async function loadSkillsForMode(
  mode: SessionMode,
  artifactType?: ArtifactType
): Promise<{ content: string; skillNames: string[] }> {
  let skillNames: string[];

  if (mode === 'create') {
    if (!artifactType) {
      throw new Error(
        'Artifact type is required for create mode sessions. ' +
          'Specify the type of content to create.'
      );
    }
    skillNames = ARTIFACT_TYPE_SKILLS[artifactType] ?? DEFAULT_CREATE_SKILLS;
  } else {
    skillNames = MODE_SKILLS[mode];
  }

  return {
    content: await loadSkills(skillNames),
    skillNames,
  };
}

/**
 * Get the list of skill names that would be loaded for a mode,
 * without actually reading the files. Used for UI display.
 */
export function getSkillNamesForMode(
  mode: SessionMode,
  artifactType?: ArtifactType
): string[] {
  if (mode === 'create') {
    if (!artifactType) return DEFAULT_CREATE_SKILLS;
    return ARTIFACT_TYPE_SKILLS[artifactType] ?? DEFAULT_CREATE_SKILLS;
  }
  return MODE_SKILLS[mode];
}
