#!/usr/bin/env node
/**
 * Vendor the Artemis catalog (scripts/vendor-artemis.mjs)
 *
 * What it does: Replaces /skills with a copy of the Artemis catalog
 *   (github.com/built-for-devs/artemis) at one commit, and records that
 *   commit in skills/PINNED_VERSION. It is the only way /skills changes.
 *
 *     node scripts/vendor-artemis.mjs                # current main
 *     node scripts/vendor-artemis.mjs <40-char sha>  # an approved commit
 *     node scripts/vendor-artemis.mjs <ref> --dry-run
 *     node scripts/vendor-artemis.mjs <sha> --bootstrap
 *
 *   Pass the sha the catalog's release gate approved (`artemis release` and
 *   `artemis approve` in the artemis repo); the pin only moves to an
 *   approved commit. A ref (branch or tag) is resolved to its sha first and
 *   the sha is what gets pinned.
 *
 *   Release gate: the script refuses a sha unless the artemis repo's
 *   `releases/<sha>.json` on its default branch (ARTEMIS_RELEASES_REF,
 *   default `main`) passes the checks of `artemis verify <sha>` against the
 *   fetched commit (releaseRecordProblems, scripts/release-gate.mjs): every
 *   field of artemis's ReleaseRecordSchema (approval.at, harness, models,
 *   tokens, cost_usd, the tree ids' sha form, ...), the record rules (scope
 *   "all", k >= 3, every case k/k, sealed results for exactly sealed.count
 *   cases with a manifest hash), an approval for the same sha, the
 *   skills/adapters/fixtures tree ids, and a result for every shipped skill
 *   and eval case.
 *   The record is committed after the commit it checks, so it is read from
 *   the branch, not from the pinned commit itself. `--bootstrap` skips the
 *   check for a catalog that has no release records yet, prints a warning,
 *   and writes skills/BOOTSTRAP_PIN beside PINNED_VERSION saying so; the next
 *   checked pin removes it.
 *
 * Layout written (nothing else from the repo is copied):
 *
 *   skills/<skill>/...          every directory of artemis/skills (SKILL.md,
 *                               references/, ...), incl. conventions and
 *                               _template; evals/ directories are left out
 *                               (the app never reads them)
 *   skills/_adapters/<adapter>/ every directory of artemis/adapters
 *   skills/UPSTREAM_MARKETINGSKILLS, skills/LICENSE, skills/LICENSE.*
 *   skills/PINNED_VERSION       the artemis commit, one line
 *   skills/BOOTSTRAP_PIN        only for a --bootstrap pin: why it has no
 *                               release record
 *
 * What it reads from: the network (git ls-remote / git fetch of the public
 *   repo) and the fetched tree. ARTEMIS_REPO overrides the clone URL.
 *
 * Edge cases:
 *   - A checkout without skills/conventions/SKILL.md is not the catalog and is
 *     refused before /skills is touched.
 *   - So is one holding anything but directories and regular files (a
 *     symlink, a FIFO, a device) in what would be copied: a symlink could
 *     otherwise pull a file from outside the checkout into /skills.
 *   - The new tree is built in a sibling temp directory. Only when it is
 *     complete is the old /skills renamed to a backup, the new tree renamed
 *     into place and the backup deleted; if moving the new tree in fails,
 *     the backup is renamed back. A failure at any point leaves a whole
 *     /skills, old or new.
 *   - The script prints which skill names left and arrived. A name that left
 *     and is still used by lib/ai/skills.ts fails the test suite
 *     (__tests__/skills.test.ts), so a rename is never silent.
 */

import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, lstatSync, mkdtempSync, readdirSync, renameSync, rmSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { releaseRecordProblems } from './release-gate.mjs';

export const ARTEMIS_REPO = 'https://github.com/built-for-devs/artemis.git';
export const ADAPTERS_DIR = '_adapters';
export const BOOTSTRAP_FILE = 'BOOTSTRAP_PIN';
const EXCLUDED_DIRS = new Set(['evals']);
const USAGE = 'Usage: vendor-artemis.mjs [sha|ref] [--dry-run] [--bootstrap]';
const SHA = /^[0-9a-f]{40}$/;
const REF = /^[A-Za-z0-9][A-Za-z0-9._/-]{0,199}$/;
const LICENSE_FILE = /^LICENSE(\..+)?$/;

export function isSha(value) {
  return typeof value === 'string' && SHA.test(value);
}

export function parseArgs(argv) {
  let ref = 'main';
  let dryRun = false;
  let bootstrap = false;
  for (const arg of argv) {
    if (arg === '--dry-run') dryRun = true;
    else if (arg === '--bootstrap') bootstrap = true;
    else if (arg.startsWith('-')) throw new Error(`Unknown option ${arg}. ${USAGE}`);
    else if (!REF.test(arg) || arg.includes('..')) throw new Error(`'${arg}' is not a commit sha or ref.`);
    else ref = arg;
  }
  return { ref, dryRun, bootstrap };
}

export { EVALUATED_TREES, RELEASE_MIN_K, releaseRecordProblems } from './release-gate.mjs';

/** The `git` view releaseRecordProblems reads, over a checkout at the pinned commit (HEAD). */
export function checkoutGit(dir) {
  const run = (args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const orNull = (fn) => {
    try {
      return fn();
    } catch {
      return null;
    }
  };
  return {
    tree: (path) => orNull(() => run(['rev-parse', '--verify', '--quiet', `HEAD:${path}`]).trim() || null),
    files: (path) => orNull(() => run(['ls-tree', '-r', '-z', '--name-only', 'HEAD', '--', path]).split('\0').filter(Boolean)),
    show: (path) => orNull(() => run(['show', `HEAD:${path}`])),
  };
}

/**
 * Throws when `path`, or anything under it, is not a directory or a regular
 * file. lstat, so a symlink is seen as itself, never followed.
 */
export function assertRegularTree(path) {
  const stat = lstatSync(path);
  if (stat.isDirectory()) {
    for (const entry of readdirSync(path)) assertRegularTree(join(path, entry));
    return;
  }
  if (!stat.isFile()) throw new Error(`${path} is not a regular file or directory (a symlink or special file); refusing to vendor it.`);
}

/** Copy filter: everything except EXCLUDED_DIRS directories, at any depth. */
function vendoredOnly(src) {
  return !(EXCLUDED_DIRS.has(basename(src)) && statSync(src).isDirectory());
}

/**
 * Put `staged` at `target`, keeping the old `target` until the new one is in:
 * old -> backup, staged -> target, then delete the backup. When moving
 * `staged` in fails, the backup goes back. `fs` is injectable for tests.
 */
export function swapDirectory(staged, target, fs = { renameSync, rmSync }) {
  const backup = existsSync(target) ? `${target}.old-${process.pid}-${Date.now()}` : null;
  if (backup) fs.renameSync(target, backup);
  try {
    fs.renameSync(staged, target);
  } catch (err) {
    if (backup) fs.renameSync(backup, target);
    throw err;
  }
  if (backup) fs.rmSync(backup, { recursive: true, force: true });
}

function directories(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
}

/** Skill and adapter names in a laid-out /skills (directories that hold a SKILL.md, `_` prefixed excluded). */
export function catalogNames(skillsDir) {
  const named = (dir) => directories(dir).filter((n) => !n.startsWith('_') && existsSync(join(dir, n, 'SKILL.md')));
  return { skills: named(skillsDir), adapters: named(join(skillsDir, ADAPTERS_DIR)) };
}

export function diffSkillNames(before, after) {
  const was = new Set(before);
  const now = new Set(after);
  return {
    removed: before.filter((n) => !now.has(n)).sort(),
    added: after.filter((n) => !was.has(n)).sort(),
  };
}

/**
 * Build the vendored tree from an artemis checkout and swap it in for
 * `skillsDir`. Returns the pinned sha and the skill and adapter names.
 */
export function layoutCatalog(checkoutDir, skillsDir, sha, options = {}) {
  if (!isSha(sha)) throw new Error(`The pin must be a 40-character commit sha, got '${sha}'.`);
  const source = join(checkoutDir, 'skills');
  if (!existsSync(join(source, 'conventions', 'SKILL.md'))) {
    throw new Error(`${checkoutDir} is not the Artemis catalog: skills/conventions/SKILL.md is missing.`);
  }

  // Everything that would be copied: the skills tree, every adapter and the licence files.
  const licenceFiles = readdirSync(checkoutDir, { withFileTypes: true }).filter((e) => LICENSE_FILE.test(e.name));
  assertRegularTree(source);
  for (const adapter of directories(join(checkoutDir, 'adapters'))) assertRegularTree(join(checkoutDir, 'adapters', adapter));
  for (const entry of licenceFiles) assertRegularTree(join(checkoutDir, entry.name));

  const parent = dirname(resolve(skillsDir));
  mkdirSync(parent, { recursive: true });
  const staging = mkdtempSync(join(parent, '.skills-staging-'));
  try {
    for (const entry of readdirSync(source, { withFileTypes: true })) {
      cpSync(join(source, entry.name), join(staging, entry.name), { recursive: true, filter: vendoredOnly });
    }
    for (const adapter of directories(join(checkoutDir, 'adapters'))) {
      cpSync(join(checkoutDir, 'adapters', adapter), join(staging, ADAPTERS_DIR, adapter), { recursive: true, filter: vendoredOnly });
    }
    for (const entry of licenceFiles) {
      if (entry.isFile()) cpSync(join(checkoutDir, entry.name), join(staging, entry.name));
    }
    writeFileSync(join(staging, 'PINNED_VERSION'), `${sha}\n`);
    if (options.bootstrap) {
      writeFileSync(
        join(staging, BOOTSTRAP_FILE),
        `${sha} is a bootstrap pin: it has no artemis release record (releases/${sha}.json) and was pinned with --bootstrap.\n` +
          'Pinning a sha that `artemis release` checked and `artemis approve` approved removes this file.\n'
      );
    }

    swapDirectory(staging, skillsDir);
  } catch (err) {
    rmSync(staging, { recursive: true, force: true });
    throw err;
  }
  return { sha, ...catalogNames(skillsDir) };
}

function git(args, cwd) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

/** The commit a ref points at on the remote; a sha is returned as is. */
export function resolveRef(ref, repo = ARTEMIS_REPO) {
  if (isSha(ref)) return ref;
  const out = git(['ls-remote', repo, ref, `refs/tags/${ref}^{}`]);
  const lines = out.split('\n').filter(Boolean);
  const peeled = lines.find((l) => l.endsWith('^{}'));
  const line = peeled ?? lines[0];
  const sha = line?.split(/\s+/)[0];
  if (!isSha(sha)) throw new Error(`No commit found for '${ref}' in ${repo}.`);
  return sha;
}

function fetchCheckout(sha, repo) {
  const dir = mkdtempSync(join(tmpdir(), 'artemis-'));
  git(['init', '-q'], dir);
  git(['fetch', '-q', '--depth', '1', repo, sha], dir);
  git(['checkout', '-q', 'FETCH_HEAD'], dir);
  const head = git(['rev-parse', 'HEAD'], dir);
  if (head !== sha) throw new Error(`Fetched ${head}, expected ${sha}.`);
  return dir;
}

/** The text of `releases/<sha>.json` on the artemis branch `releasesRef`, or null when it is not there. */
export function readReleaseRecord(sha, repo = ARTEMIS_REPO, releasesRef = 'main') {
  if (!isSha(sha)) throw new Error(`The pin must be a 40-character commit sha, got '${sha}'.`);
  if (!REF.test(releasesRef) || releasesRef.includes('..')) throw new Error(`'${releasesRef}' is not a ref.`);
  const dir = mkdtempSync(join(tmpdir(), 'artemis-releases-'));
  try {
    git(['init', '-q'], dir);
    git(['fetch', '-q', '--depth', '1', repo, releasesRef], dir);
    try {
      return git(['show', `FETCH_HEAD:releases/${sha}.json`], dir);
    } catch {
      return null;
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

async function main() {
  const { ref, dryRun, bootstrap } = parseArgs(process.argv.slice(2));
  const repo = process.env.ARTEMIS_REPO || ARTEMIS_REPO;
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const skillsDir = join(root, 'skills');

  const sha = resolveRef(ref, repo);
  console.log(`artemis ${ref} -> ${sha}`);
  const before = catalogNames(skillsDir).skills;
  const checkout = fetchCheckout(sha, repo);
  try {
    if (bootstrap) {
      console.warn(`WARNING: --bootstrap skips the release gate. ${sha} is pinned without \`artemis verify\`; skills/${BOOTSTRAP_FILE} records it.`);
    } else {
      const record = readReleaseRecord(sha, repo, process.env.ARTEMIS_RELEASES_REF || 'main');
      const problems = releaseRecordProblems(sha, record, checkoutGit(checkout));
      if (problems.length && !dryRun) throw new Error(`${sha} fails the release gate:\n- ${problems.join('\n- ')}`);
      for (const p of problems) console.warn(`WARNING: ${p}`);
    }
    if (dryRun) {
      const after = directories(join(checkout, 'skills')).filter((n) => !n.startsWith('_'));
      console.log(JSON.stringify(diffSkillNames(before, after), null, 2));
      return;
    }
    const summary = layoutCatalog(checkout, skillsDir, sha, { bootstrap });
    console.log(`Pinned ${summary.sha}: ${summary.skills.length} skill directories, ${summary.adapters.length} adapters.`);
    const diff = diffSkillNames(before, summary.skills);
    if (diff.removed.length) console.log(`Left the catalog: ${diff.removed.join(', ')}`);
    if (diff.added.length) console.log(`New in the catalog: ${diff.added.join(', ')}`);
    console.log('Run `npx vitest run __tests__/skills.test.ts __tests__/skills-sources.test.ts` to catch names lib/ai/skills.ts still uses.');
  } finally {
    rmSync(checkout, { recursive: true, force: true });
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
