/**
 * Built-in skill catalog (lib/skills/builtin.ts)
 *
 * What it does: Lists the skills shipped in /skills (the vendored Artemis
 *   catalog) with their frontmatter descriptions, for Settings -> Skills.
 *
 * What it reads from: /skills/<name>/SKILL.md frontmatter (`description`).
 *
 * What it produces: BuiltinSkill[], cached for the process lifetime; the
 *   directory only changes with a deploy.
 *
 * Edge cases:
 *   - `_` prefixed directories (`_template`, `_adapters`) and `conventions`
 *     are not offered: templates and adapters are not skills, and the
 *     conventions load with every Artemis skill over MCP, not on their own.
 *   - Missing or unparsable frontmatter: the description falls back to the
 *     first non-heading line, then to an empty string. Never throws.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { truncateText } from '@/lib/text';

export interface BuiltinSkill {
  /** Stable id for list keys: `builtin:<name>` */
  id: string;
  name: string;
  description: string;
  source: 'builtin';
}

const SKILLS_DIR = join(process.cwd(), 'skills');
const MAX_DESCRIPTION = 220;
/** Catalog directories that are not offered as skills. */
const NOT_OFFERED = new Set(['conventions']);

let cache: BuiltinSkill[] | null = null;

function describe(content: string): string {
  try {
    const parsed = matter(content);
    const fm = parsed.data as { description?: unknown };
    if (typeof fm.description === 'string' && fm.description.trim()) return fm.description.trim();
    const firstLine = parsed.content
      .split('\n')
      .map((l) => l.trim())
      .find((l) => l && !l.startsWith('#'));
    return firstLine ?? '';
  } catch {
    return '';
  }
}

function shorten(text: string): string {
  if (text.length <= MAX_DESCRIPTION) return text;
  const cut = truncateText(text, MAX_DESCRIPTION, '');
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf(', '));
  // At a sentence or clause break when there is one; else cut whole characters.
  return end > 80 ? cut.slice(0, end + 1).trim() : truncateText(text, MAX_DESCRIPTION);
}

export function listBuiltinSkills(): BuiltinSkill[] {
  if (cache) return cache;
  let entries: string[] = [];
  try {
    entries = readdirSync(SKILLS_DIR, { withFileTypes: true })
      .filter((e) => e.isDirectory() && !e.name.startsWith('_') && !NOT_OFFERED.has(e.name))
      .map((e) => e.name)
      .sort();
  } catch {
    entries = [];
  }

  const skills: BuiltinSkill[] = [];
  for (const name of entries) {
    try {
      const content = readFileSync(join(SKILLS_DIR, name, 'SKILL.md'), 'utf8');
      skills.push({ id: `builtin:${name}`, name, description: shorten(describe(content)), source: 'builtin' });
    } catch {
      // Directory without a SKILL.md: not a skill.
    }
  }

  cache = skills;
  return skills;
}
