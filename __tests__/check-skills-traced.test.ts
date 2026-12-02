/**
 * Tests for scripts/check-skills-traced.mjs: the build fails when a route
 * that serves the catalog traces no skills/ files; and the catalog's root
 * stays a literal path the file tracer can follow.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, sep } from 'node:path';
import { CATALOG_ROUTES, routeProblems } from '../scripts/check-skills-traced.mjs';

let dir: string;
const trace = (route: string, files: string[]) => {
  const at = join(dir, 'server', 'app', route);
  mkdirSync(at, { recursive: true });
  writeFileSync(join(at, 'route.js.nft.json'), JSON.stringify({ version: 1, files }));
};
const CATALOG = ['../../../../../skills/PINNED_VERSION', '../../../../../skills/conventions/SKILL.md', '../../../../../skills/brief/SKILL.md'];

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'nft-'));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe('check-skills-traced', () => {
  it('passes when every catalog route traces the catalog', () => {
    for (const r of CATALOG_ROUTES) trace(r, CATALOG);
    expect(routeProblems(dir)).toEqual([]);
  });

  it('fails a route that traces no skills/ files, or lacks the pin or the conventions', () => {
    for (const r of CATALOG_ROUTES) trace(r, CATALOG);
    trace('api/mcp', ['../../../../../node_modules/x/skills/a.js']);
    trace('api/skills', ['../../../../../skills/brief/SKILL.md']);
    const problems = routeProblems(dir);
    expect(problems.find((p) => p.startsWith('api/mcp:'))).toMatch(/traces 0 skills\/ files/);
    expect(problems.find((p) => p.startsWith('api/skills:'))).toMatch(/missing skills\/PINNED_VERSION/);
  });

  it('runs as part of the build, and every catalog route is in the tracing includes', () => {
    const pkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8'));
    expect(pkg.scripts.build).toMatch(/next build && node scripts\/check-skills-traced\.mjs/);
    const config = readFileSync(join(process.cwd(), 'next.config.mjs'), 'utf8');
    for (const r of CATALOG_ROUTES) expect(config).toContain(`'/${r}'`);
  });

  it('lists every route that reads the catalog itself', () => {
    const routes: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else if (name === 'route.ts' && /lib\/skills\/catalog'/.test(readFileSync(path, 'utf8'))) {
          routes.push(relative(join(process.cwd(), 'app'), dirname(path)).split(sep).join('/'));
        }
      }
    };
    walk(join(process.cwd(), 'app'));
    expect(routes.length).toBeGreaterThan(0);
    for (const route of routes) expect(CATALOG_ROUTES, route).toContain(route);
  });

  it('keeps the catalog root a literal process.cwd() path', () => {
    const src = readFileSync(join(process.cwd(), 'lib/skills/catalog.ts'), 'utf8');
    expect(src).toMatch(/join\(process\.cwd\(\), 'skills'\)/);
  });
});
