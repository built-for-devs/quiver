/**
 * Tests for the vendored Artemis catalog in /skills and the docs that describe it.
 *
 * /skills is a copy of built-for-devs/artemis at one commit, written only by
 * scripts/vendor-artemis.mjs. None of that is enforced by types, so this suite
 * is the guard against drift:
 *
 *   - the pin is one full commit sha, and the catalog's licences are kept;
 *   - every skill and adapter directory is a real one (has a SKILL.md);
 *   - the built-in picker offers every skill except the conventions, which
 *     load with every skill rather than on their own;
 *   - every name the in-app session loader maps (lib/ai/skills.ts) exists in
 *     the catalog, and the mapping is exactly the approved one (changing it
 *     is an approval gate);
 *   - AGENTS.md is CLAUDE.md under its own short preamble, and both name the
 *     vendor script and the pin file.
 *
 * Reads the real files on disk; no mocks beyond the DB layer.
 */

import { describe, it, expect, vi } from 'vitest';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { listBuiltinSkills } from '@/lib/skills/builtin';
import { getSkillNamesForMode } from '@/lib/ai/skills';
import { ARTIFACT_TYPES, SESSION_MODES } from '@/types';

vi.mock('@/lib/db/installed-skills', () => ({
  getInstalledSkillByName: vi.fn().mockResolvedValue(null),
  getEnabledInstalledSkillRows: vi.fn().mockResolvedValue([]),
  matchInstalledSkill: (rows: { name: string }[], name: string) => rows.find((r) => r.name.toLowerCase() === name.toLowerCase()) ?? null,
}));

const ROOT = process.cwd();
const SKILLS_DIR = join(ROOT, 'skills');
const ADAPTERS_DIR = join(SKILLS_DIR, '_adapters');

/** Directory names, sorted, without the `_` prefixed ones (templates, adapters). */
function dirs(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('_'))
    .map((e) => e.name)
    .sort();
}

/** The approved mode mapping (lib/ai/skills.ts). Changing it is an approval gate. */
const APPROVED_MODE_SKILLS: Record<string, string[]> = {
  strategy: ['product-marketing', 'marketing-psychology', 'marketing-ideas', 'launch', 'competitors', 'co-marketing'],
  feedback: ['customer-research'],
  analyze: ['analytics', 'ab-testing'],
  optimize: ['cro', 'copy-editing', 'ab-testing', 'signup-cro', 'onboarding-cro'],
};

describe('the pin', () => {
  it('PINNED_VERSION is one 40-character commit of built-for-devs/artemis', () => {
    const value = readFileSync(join(SKILLS_DIR, 'PINNED_VERSION'), 'utf8').trim();
    expect(value).toMatch(/^[0-9a-f]{40}$/);
  });

  it('no older per-source pin files remain', () => {
    const files = readdirSync(SKILLS_DIR).filter((f) => f.startsWith('PINNED_VERSION'));
    expect(files).toEqual(['PINNED_VERSION']);
  });

  it.each(['LICENSE', 'LICENSE.marketingskills'])('keeps the catalog %s', (file) => {
    expect(readFileSync(join(SKILLS_DIR, file), 'utf8')).toContain('MIT');
  });
});

describe('vendored catalog directories', () => {
  it('every skill directory has a SKILL.md', () => {
    expect(dirs(SKILLS_DIR).filter((d) => !existsSync(join(SKILLS_DIR, d, 'SKILL.md')))).toEqual([]);
  });

  it('every adapter directory has a SKILL.md', () => {
    const adapters = dirs(ADAPTERS_DIR);
    expect(adapters.length).toBeGreaterThan(0);
    expect(adapters.filter((d) => !existsSync(join(ADAPTERS_DIR, d, 'SKILL.md')))).toEqual([]);
  });

  it('ships the conventions every skill loads with', () => {
    expect(readFileSync(join(SKILLS_DIR, 'conventions', 'SKILL.md'), 'utf8')).toContain('# Artemis conventions');
  });
});

describe('built-in skill picker', () => {
  it('offers every skill directory except the conventions', () => {
    const names = listBuiltinSkills().map((s) => s.name).sort();
    expect(names).toEqual(dirs(SKILLS_DIR).filter((d) => d !== 'conventions'));
  });

  it('gives every skill an id, a source and a non-empty description', () => {
    for (const skill of listBuiltinSkills()) {
      expect(skill.id).toBe(`builtin:${skill.name}`);
      expect(skill.source).toBe('builtin');
      expect(skill.description.length, skill.name).toBeGreaterThan(0);
    }
  });
});

describe('session loader mapping (approval gate)', () => {
  it('maps exactly the approved skills per mode', () => {
    for (const [mode, skills] of Object.entries(APPROVED_MODE_SKILLS)) {
      expect(getSkillNamesForMode(mode as (typeof SESSION_MODES)[number])).toEqual(skills);
    }
  });

  it('every mapped name exists in the catalog', () => {
    const catalog = new Set(dirs(SKILLS_DIR));
    const mapped = new Set([
      ...SESSION_MODES.flatMap((mode) => getSkillNamesForMode(mode)),
      ...ARTIFACT_TYPES.flatMap((type) => getSkillNamesForMode('create', type)),
    ]);
    expect([...mapped].filter((name) => !catalog.has(name) || name === 'conventions')).toEqual([]);
  });
});

describe('CLAUDE.md and AGENTS.md', () => {
  it('stay in sync: AGENTS.md is CLAUDE.md under its own short preamble', () => {
    const agents = readFileSync(join(ROOT, 'AGENTS.md'), 'utf8');
    const claude = readFileSync(join(ROOT, 'CLAUDE.md'), 'utf8');
    expect(agents.endsWith(claude)).toBe(true);
    expect(agents.length - claude.length).toBeLessThan(400);
  });

  it('name the vendor script and the pin file', () => {
    const claude = readFileSync(join(ROOT, 'CLAUDE.md'), 'utf8');
    expect(claude).toContain('scripts/vendor-artemis.mjs');
    expect(claude).toContain('skills/PINNED_VERSION');
  });
});
