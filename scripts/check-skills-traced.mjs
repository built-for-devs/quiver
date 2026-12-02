#!/usr/bin/env node
/**
 * Build check: the catalog ships with every route that reads it
 * (scripts/check-skills-traced.mjs)
 *
 * What it does: After `next build`, reads each route's file trace
 *   (`.next/server/app/<route>/route.js.nft.json`) and fails when a route that
 *   serves the vendored Artemis catalog traces no `skills/` files. Without
 *   them a deployment (for example on Vercel) ships the route without the
 *   catalog, and `list_skills` and `get_skill` come back empty.
 *
 * Usage: node scripts/check-skills-traced.mjs [.next directory]
 *   Runs as part of `npm run build`.
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Routes that read /skills at runtime, and the files each must trace. */
export const CATALOG_ROUTES = [
  'api/mcp',
  'api/skills',
  'api/skills/[id]',
  'api/skills/[id]/toggle',
  'api/skills/install',
  'api/settings/skills',
  'api/sessions/stream',
  'api/sessions/skills',
];
const REQUIRED = ['skills/PINNED_VERSION', 'skills/conventions/SKILL.md'];

export function tracedSkillFiles(nftJson) {
  return (nftJson.files ?? []).filter((f) => /(^|\/)skills\//.test(f) && !f.includes('node_modules'));
}

export function routeProblems(nextDir) {
  const problems = [];
  for (const route of CATALOG_ROUTES) {
    const file = join(nextDir, 'server', 'app', route, 'route.js.nft.json');
    if (!existsSync(file)) {
      problems.push(`${route}: no trace file at ${file}`);
      continue;
    }
    const traced = tracedSkillFiles(JSON.parse(readFileSync(file, 'utf8')));
    const missing = REQUIRED.filter((r) => !traced.some((f) => f.endsWith(r)));
    if (traced.length === 0 || missing.length) {
      problems.push(`${route}: traces ${traced.length} skills/ files${missing.length ? `, missing ${missing.join(', ')}` : ''}`);
    }
  }
  return problems;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const problems = routeProblems(process.argv[2] ?? '.next');
  if (problems.length) {
    console.error(`The vendored catalog would not ship with these routes:\n- ${problems.join('\n- ')}\nAdd them to outputFileTracingIncludes in next.config.mjs.`);
    process.exit(1);
  }
  console.log(`check-skills-traced: ${CATALOG_ROUTES.length} routes trace the catalog.`);
}
