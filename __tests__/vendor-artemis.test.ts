/**
 * Tests for scripts/vendor-artemis.mjs, the one script that replaces /skills
 * with a pinned copy of the Artemis catalog (built-for-devs/artemis).
 *
 * The network half (resolving a ref, fetching the commit) is not exercised;
 * the layout step runs against a fake checkout in a temp directory.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync, renameSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { isSha, parseArgs, layoutCatalog, diffSkillNames, swapDirectory, releaseRecordProblems, checkoutGit, BOOTSTRAP_FILE } from '../scripts/vendor-artemis.mjs';

const SHA = 'a'.repeat(40);

function write(path: string, content: string) {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, content);
}

let root: string;
let checkout: string;
let dest: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'vendor-artemis-'));
  checkout = join(root, 'artemis');
  dest = join(root, 'app', 'skills');
  write(join(checkout, 'skills', 'conventions', 'SKILL.md'), '---\nname: conventions\n---\n# Conventions\n');
  write(join(checkout, 'skills', 'positioning-memo', 'SKILL.md'), '---\nname: positioning-memo\n---\n# Memo\n');
  write(join(checkout, 'skills', 'positioning-memo', 'references', 'positioning-memo-template.md'), '## 1. Decision\n');
  write(join(checkout, 'skills', 'positioning-memo', 'evals', 'evals.json'), '[]');
  write(join(checkout, 'skills', '_template', 'SKILL.template.md'), '# template\n');
  write(join(checkout, 'skills', 'UPSTREAM_MARKETINGSKILLS'), 'b'.repeat(40) + '\n');
  write(join(checkout, 'adapters', 'crm-hubspot', 'SKILL.md'), '---\nname: crm-hubspot\n---\n');
  write(join(checkout, 'adapters', '_template', 'README.md'), '# adapter template\n');
  write(join(checkout, 'LICENSE'), 'MIT License\n');
  write(join(checkout, 'LICENSE.marketingskills'), 'MIT License\n');
  write(join(checkout, 'README.md'), 'not vendored\n');
  write(join(checkout, 'hooks', 'session-start.json'), '{}');
  // What the app's /skills held before.
  write(join(dest, 'old-skill', 'SKILL.md'), '# old\n');
  write(join(dest, 'PINNED_VERSION.makerskills'), 'c'.repeat(40));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

describe('isSha', () => {
  it('accepts a full 40-character lowercase commit', () => {
    expect(isSha(SHA)).toBe(true);
  });

  it('refuses short, uppercase or non-hex values', () => {
    expect(isSha('abc123')).toBe(false);
    expect(isSha('A'.repeat(40))).toBe(false);
    expect(isSha('main')).toBe(false);
  });
});

describe('parseArgs', () => {
  it('defaults to main', () => {
    expect(parseArgs([])).toEqual({ ref: 'main', dryRun: false, bootstrap: false });
  });

  it('takes a sha or a ref as the first argument', () => {
    expect(parseArgs([SHA])).toEqual({ ref: SHA, dryRun: false, bootstrap: false });
    expect(parseArgs(['v1.2.0', '--dry-run'])).toEqual({ ref: 'v1.2.0', dryRun: true, bootstrap: false });
  });

  it('takes --bootstrap, which skips the release-record check', () => {
    expect(parseArgs([SHA, '--bootstrap'])).toEqual({ ref: SHA, dryRun: false, bootstrap: true });
  });

  it('refuses an argument that could not be a git ref', () => {
    expect(() => parseArgs(['../../etc'])).toThrow(/not a commit sha or ref/);
    expect(() => parseArgs(['--unknown'])).toThrow(/Unknown option/);
  });
});

describe('layoutCatalog refuses anything but directories and regular files', () => {
  it.each([
    ['a symlinked file in a skill', () => symlinkSync('/etc/hosts', join(checkout, 'skills', 'positioning-memo', 'references', 'hosts.md'))],
    ['a symlinked skill directory', () => symlinkSync(join(checkout, 'skills', 'positioning-memo'), join(checkout, 'skills', 'linked'))],
    ['a symlinked adapter file', () => symlinkSync('/etc/hosts', join(checkout, 'adapters', 'crm-hubspot', 'notes.md'))],
    ['a symlinked licence', () => symlinkSync('/etc/hosts', join(checkout, 'LICENSE.extra'))],
  ])('%s, before /skills is touched', (_label, plant) => {
    plant();
    expect(() => layoutCatalog(checkout, dest, SHA)).toThrow(/not a regular file or directory/);
    expect(existsSync(join(dest, 'old-skill', 'SKILL.md'))).toBe(true);
  });

  it('names the bootstrap pin without timing words', () => {
    layoutCatalog(checkout, dest, SHA, { bootstrap: true });
    const note = readFileSync(join(dest, BOOTSTRAP_FILE), 'utf8');
    expect(note).toContain(`${SHA} is a bootstrap pin`);
    expect(note).not.toMatch(/\bwhen it was\b|\bhad no\b/);
  });
});

describe('layoutCatalog', () => {
  it('replaces /skills with the catalog skills, adapters under _adapters, licences and the pin', () => {
    const summary = layoutCatalog(checkout, dest, SHA);

    expect(readFileSync(join(dest, 'PINNED_VERSION'), 'utf8')).toBe(`${SHA}\n`);
    expect(existsSync(join(dest, 'positioning-memo', 'SKILL.md'))).toBe(true);
    expect(existsSync(join(dest, 'positioning-memo', 'references', 'positioning-memo-template.md'))).toBe(true);
    expect(existsSync(join(dest, BOOTSTRAP_FILE))).toBe(false);
    expect(existsSync(join(dest, 'conventions', 'SKILL.md'))).toBe(true);
    expect(existsSync(join(dest, '_template', 'SKILL.template.md'))).toBe(true);
    expect(existsSync(join(dest, '_adapters', 'crm-hubspot', 'SKILL.md'))).toBe(true);
    expect(existsSync(join(dest, '_adapters', '_template', 'README.md'))).toBe(true);
    expect(existsSync(join(dest, 'UPSTREAM_MARKETINGSKILLS'))).toBe(true);
    expect(readFileSync(join(dest, 'LICENSE'), 'utf8')).toContain('MIT');
    expect(existsSync(join(dest, 'LICENSE.marketingskills'))).toBe(true);

    expect(summary).toEqual({ sha: SHA, skills: ['conventions', 'positioning-memo'], adapters: ['crm-hubspot'] });
  });

  it('leaves out every evals/ directory: the app never reads them', () => {
    layoutCatalog(checkout, dest, SHA);
    expect(existsSync(join(dest, 'positioning-memo', 'evals'))).toBe(false);
    expect(existsSync(join(dest, 'positioning-memo', 'references', 'positioning-memo-template.md'))).toBe(true);
  });

  it('marks a bootstrap pin beside PINNED_VERSION, which stays one bare sha', () => {
    layoutCatalog(checkout, dest, SHA, { bootstrap: true });
    expect(readFileSync(join(dest, 'PINNED_VERSION'), 'utf8')).toBe(`${SHA}\n`);
    expect(readFileSync(join(dest, BOOTSTRAP_FILE), 'utf8')).toMatch(new RegExp(`${SHA}[\\s\\S]*no artemis release record`));
  });

  it('leaves no backup or staging directory behind', () => {
    layoutCatalog(checkout, dest, SHA);
    expect(readdirSync(join(root, 'app'))).toEqual(['skills']);
  });

  it('removes everything that was there before, including old pin files', () => {
    layoutCatalog(checkout, dest, SHA);
    expect(existsSync(join(dest, 'old-skill'))).toBe(false);
    expect(existsSync(join(dest, 'PINNED_VERSION.makerskills'))).toBe(false);
  });

  it('copies nothing from outside the catalog directories', () => {
    layoutCatalog(checkout, dest, SHA);
    expect(readdirSync(dest).sort()).toEqual(
      ['LICENSE', 'LICENSE.marketingskills', 'PINNED_VERSION', 'UPSTREAM_MARKETINGSKILLS', '_adapters', '_template', 'conventions', 'positioning-memo'].sort()
    );
  });

  it('refuses a checkout that is not the Artemis catalog, and leaves /skills untouched', () => {
    rmSync(join(checkout, 'skills', 'conventions'), { recursive: true });
    expect(() => layoutCatalog(checkout, dest, SHA)).toThrow(/conventions/);
    expect(existsSync(join(dest, 'old-skill', 'SKILL.md'))).toBe(true);
  });

  it('refuses a pin that is not a full sha', () => {
    expect(() => layoutCatalog(checkout, dest, 'main')).toThrow(/40-character/);
  });
});

describe('swapDirectory', () => {
  it('keeps the old directory in place until the new one is moved in, and restores it when that fails', () => {
    const staged = join(root, 'staged');
    write(join(staged, 'new-skill', 'SKILL.md'), '# new\n');
    const failing = {
      renameSync: (from: string, to: string) => {
        if (from === staged) throw new Error('disk full');
        renameSync(from, to);
      },
      rmSync,
    };
    expect(() => swapDirectory(staged, dest, failing)).toThrow(/disk full/);
    expect(existsSync(join(dest, 'old-skill', 'SKILL.md'))).toBe(true);
    expect(readdirSync(join(root, 'app'))).toEqual(['skills']);
  });

  it('moves the new directory in and deletes the backup', () => {
    const staged = join(root, 'staged');
    write(join(staged, 'new-skill', 'SKILL.md'), '# new\n');
    swapDirectory(staged, dest);
    expect(existsSync(join(dest, 'new-skill', 'SKILL.md'))).toBe(true);
    expect(existsSync(join(dest, 'old-skill'))).toBe(false);
    expect(readdirSync(join(root, 'app'))).toEqual(['skills']);
  });

  it('works when there was no old directory', () => {
    rmSync(dest, { recursive: true });
    const staged = join(root, 'staged');
    write(join(staged, 'x', 'SKILL.md'), '# x\n');
    swapDirectory(staged, dest);
    expect(existsSync(join(dest, 'x', 'SKILL.md'))).toBe(true);
  });
});

describe('releaseRecordProblems (artemis verify)', () => {
  const TREES = { skills: '5'.repeat(40), adapters: 'd'.repeat(40), fixtures: 'f'.repeat(40) };
  /** A checkout at SHA with one skill (positioning-memo, evals 1 and 2) besides conventions. */
  const fakeGit = (over: Partial<{ trees: Record<string, string | null>; files: string[] | null; show: Record<string, string> }> = {}) => ({
    tree: (path: string) => (over.trees && path in over.trees ? over.trees[path] : TREES[path as keyof typeof TREES] ?? null),
    files: () => (over.files !== undefined ? over.files : ['skills/conventions/SKILL.md', 'skills/positioning-memo/SKILL.md', 'skills/positioning-memo/evals/evals.json']),
    show: (path: string) =>
      over.show?.[path] ?? (path === 'skills/positioning-memo/evals/evals.json' ? JSON.stringify({ evals: [{ id: 1 }, { id: 2 }] }) : null),
  });
  const record = (over: Record<string, unknown> = {}) =>
    JSON.stringify({
      sha: SHA,
      created_at: '2026-11-29T00:00:00Z',
      k: 3,
      harness: 'gateway',
      scope: 'all',
      trees: TREES,
      models: ['claude-opus-5-5'],
      tokens: { input: 1200, output: 340 },
      cost_usd: 1.25,
      skills: { 'positioning-memo': { passed: true, cases: { 1: 3, 2: 3 } } },
      sealed: { count: 2, cases: { 1: 3, 2: 3 }, passed: true, manifest_sha256: 'e'.repeat(64) },
      passed: true,
      approval: { sha: SHA, by: 'maintainer', at: '2026-11-30T00:00:00Z' },
      ...over,
    });
  const problems = (text: string | null, git = fakeGit()) => releaseRecordProblems(SHA, text, git).join('\n');

  it('accepts a passed, approved, full record whose trees and evals match the commit', () => {
    expect(releaseRecordProblems(SHA, record(), fakeGit())).toEqual([]);
  });

  it('refuses a missing or unreadable record', () => {
    expect(problems(null)).toMatch(/no release record releases\/a{40}\.json/);
    expect(problems('{not json')).toMatch(/not valid JSON/);
  });

  it('requires scope "all": a missing or narrowed scope fails', () => {
    expect(problems(record({ scope: undefined }))).toMatch(/scope/);
    expect(problems(record({ scope: ['positioning-memo'] }))).toMatch(/scope/);
  });

  it('requires the sha, a pass, k >= 3 and every case passing every run', () => {
    expect(problems(record({ sha: 'b'.repeat(40) }))).toMatch(/names b{40}/);
    expect(problems(record({ passed: false }))).toMatch(/did not pass/);
    expect(problems(record({ k: 2, skills: { 'positioning-memo': { passed: true, cases: { 1: 2, 2: 2 } } }, sealed: { count: 2, cases: { 1: 2, 2: 2 }, passed: true, manifest_sha256: 'e'.repeat(64) } }))).toMatch(/k >= 3/);
    expect(problems(record({ skills: { 'positioning-memo': { passed: true, cases: { 1: 3, 2: 2 } } } }))).toMatch(/case 2 passed 2\/3/);
    expect(problems(record({ skills: { 'positioning-memo': { passed: false, cases: { 1: 3, 2: 3 } } } }))).toMatch(/skill positioning-memo failed/);
  });

  it('requires an approval for the same sha, with a name', () => {
    expect(problems(record({ approval: null }))).toMatch(/not approved/);
    expect(problems(record({ approval: { sha: 'b'.repeat(40), by: 'x', at: 'now' } }))).toMatch(/approval names/);
    expect(problems(record({ approval: { sha: SHA, by: ' ', at: 'now' } }))).toMatch(/no name/);
  });

  it('compares the skills, adapters and fixtures trees with the commit', () => {
    expect(problems(record(), fakeGit({ trees: { skills: '0'.repeat(40) } }))).toMatch(/the skills tree in the record .* is not the commit's/);
    expect(problems(record(), fakeGit({ trees: { adapters: '0'.repeat(40) } }))).toMatch(/the adapters tree/);
    expect(problems(record(), fakeGit({ trees: { fixtures: null } }))).toMatch(/fixtures\/ folder not found/);
  });

  it('requires a result for every shipped skill and every eval case at that commit', () => {
    const files = ['skills/positioning-memo/SKILL.md', 'skills/launch-kit/SKILL.md', 'skills/conventions/SKILL.md'];
    expect(problems(record(), fakeGit({ files }))).toMatch(/no results for 1 skill\(s\) at that commit: launch-kit/);
    const show = { 'skills/positioning-memo/evals/evals.json': JSON.stringify({ evals: [{ id: 1 }, { id: 2 }, { id: 3 }] }) };
    expect(problems(record(), fakeGit({ show }))).toMatch(/positioning-memo: no result for case 3/);
  });

  it('requires sealed results: passed, every case k times, and a manifest hash', () => {
    expect(problems(record({ sealed: undefined }))).toMatch(/sealed/);
    expect(problems(record({ sealed: { count: 0, cases: {}, passed: true, manifest_sha256: 'e'.repeat(64) } }))).toMatch(/no sealed-case results/);
    expect(problems(record({ sealed: { count: 2, cases: { 1: 3 }, passed: true, manifest_sha256: 'e'.repeat(64) } }))).toMatch(/sealed case\(s\) 2 have no result/);
    expect(problems(record({ sealed: { count: 2, cases: { 1: 3, 2: 3 }, passed: true, manifest_sha256: 'nope' } }))).toMatch(/manifest_sha256/);
  });

  it('fails when the sealed results do not cover sealed.count cases, extra results included', () => {
    const sealed = (cases: Record<string, number>, count = 2) => ({ count, cases, passed: true, manifest_sha256: 'e'.repeat(64) });
    expect(problems(record({ sealed: sealed({ 1: 3, 2: 3, 3: 3 }) }))).toMatch(/sealed results cover 3 of 2 cases/);
    expect(problems(record({ sealed: sealed({ 1: 3, 3: 3 }) }))).toMatch(/sealed case\(s\) 2 have no result/);
    expect(problems(record({ sealed: sealed({ 1: 3 }) }))).toMatch(/sealed results cover 1 of 2 cases/);
  });

  it('validates every field the release record schema checks', () => {
    expect(problems(record({ approval: { sha: SHA, by: 'maintainer', at: '' } }))).toMatch(/approval\.at/);
    expect(problems(record({ approval: { sha: SHA, by: 'maintainer' } }))).toMatch(/approval\.at/);
    expect(problems(record({ harness: 'cursor' }))).toMatch(/harness/);
    expect(problems(record({ harness: undefined }))).toMatch(/harness/);
    expect(problems(record({ models: 'claude' }))).toMatch(/models/);
    expect(problems(record({ models: [1] }))).toMatch(/models\.0/);
    expect(problems(record({ tokens: { input: 1, output: -1 } }))).toMatch(/tokens\.output/);
    expect(problems(record({ tokens: { input: 1.5, output: 1 } }))).toMatch(/tokens\.input/);
    expect(problems(record({ tokens: undefined }))).toMatch(/tokens/);
    expect(problems(record({ cost_usd: -0.01 }))).toMatch(/cost_usd/);
    expect(problems(record({ cost_usd: '1' }))).toMatch(/cost_usd/);
    expect(problems(record({ created_at: undefined }))).toMatch(/created_at/);
    expect(problems(record({ trees: { ...TREES, skills: 'not-a-sha' } }))).toMatch(/trees\.skills/);
    expect(problems(record({ trees: { skills: TREES.skills, adapters: TREES.adapters } }))).toMatch(/trees\.fixtures/);
    expect(problems(record({ sha: 'abc' }))).toMatch(/sha/);
    expect(problems(record({ k: 0 }))).toMatch(/\bk\b/);
    expect(problems(record({ skills: { 'positioning-memo': { passed: true, cases: { 1: -1 } } } }))).toMatch(/skills\.positioning-memo\.cases\.1/);
    expect(problems(record({ sealed: { count: 2, cases: { 1: 3, 2: 3 }, passed: 'yes', manifest_sha256: 'e'.repeat(64) } }))).toMatch(/sealed\.passed/);
  });

  it('accepts the claude-code harness and an empty models list, as the schema does', () => {
    expect(releaseRecordProblems(SHA, record({ harness: 'claude-code', models: [] }), fakeGit())).toEqual([]);
  });

  it('checks the record exactly as artemis recordProblems does: an approved record that did not pass fails', () => {
    expect(problems(record({ passed: false }))).toMatch(/approved, but the check did not pass/);
  });

  it('reads tree ids and files from a real checkout', () => {
    const repo = join(root, 'artemis');
    write(join(repo, 'fixtures', 'f.md'), 'x');
    const run = (...a: string[]) => execFileSync('git', a, { cwd: repo, encoding: 'utf8' }).trim();
    run('init', '-q');
    run('-c', 'user.email=t@t', '-c', 'user.name=t', 'add', '-A');
    run('-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-q', '-m', 'x');
    const git = checkoutGit(repo);
    expect(git.tree('skills')).toBe(run('rev-parse', 'HEAD:skills'));
    expect(git.tree('nope')).toBeNull();
    expect(git.files('skills')).toContain('skills/positioning-memo/SKILL.md');
    expect(git.show('skills/positioning-memo/SKILL.md')).toContain('positioning-memo');
    expect(git.show('skills/missing.md')).toBeNull();
  });
});

describe('diffSkillNames', () => {
  it('names the skills that left and arrived', () => {
    expect(diffSkillNames(['a', 'b', 'c'], ['b', 'c', 'd'])).toEqual({ removed: ['a'], added: ['d'] });
  });
});
