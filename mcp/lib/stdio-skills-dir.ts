/**
 * Catalog location for the stdio server (mcp/lib/stdio-skills-dir.ts)
 *
 * What it does: A client can start the stdio server from any directory, so
 *   the vendored catalog is found relative to the server's own files, not the
 *   working directory. Imported first by mcp/index.ts: it sets
 *   QUIVER_SKILLS_DIR, when unset, before lib/skills/catalog.ts reads it.
 *
 * What it reads from: QUIVER_SKILLS_DIR and this module's URL. The bundle is
 *   mcp/dist/index.js and the source is mcp/lib/stdio-skills-dir.ts: both
 *   sit two directories below the repository root, where skills/ is.
 *
 * What it produces: `bundledSkillsDir` and `catalogStartupError` (pure, for
 *   the tests), and the QUIVER_SKILLS_DIR side effect.
 */

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** QUIVER_SKILLS_DIR when set, else the skills/ directory two levels above the module. */
export function bundledSkillsDir(env: Record<string, string | undefined>, moduleUrl: string): string {
  return env.QUIVER_SKILLS_DIR || fileURLToPath(new URL('../../skills', moduleUrl));
}

/** The message the server exits with when the catalog has no conventions, else null. */
export function catalogStartupError(skillsDir: string): string | null {
  const conventions = join(skillsDir, 'conventions', 'SKILL.md');
  if (existsSync(conventions)) return null;
  return (
    `[quiver-mcp] The Artemis skill catalog is missing: ${conventions} does not exist. ` +
    'Run the server from a full checkout (mcp/dist/index.js next to skills/), ' +
    'or set QUIVER_SKILLS_DIR to the absolute path of the skills directory.'
  );
}

// Set once at startup, before the catalog module reads it; nothing else writes it.
process.env.QUIVER_SKILLS_DIR = bundledSkillsDir(process.env, import.meta.url);
