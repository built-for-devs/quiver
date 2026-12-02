/**
 * Artemis release gate (scripts/release-gate.mjs)
 *
 * What it does: The checks `artemis verify <sha>` runs on a release record,
 *   for scripts/vendor-artemis.mjs to refuse a pin the gate would refuse.
 *   Mirrors, in the artemis repo:
 *     src/release/schema.ts  ReleaseRecordSchema (every field and its form)
 *     src/release/rules.ts   recordProblems (k, scope, every case k/k, the
 *                            sealed results covering exactly sealed.count
 *                            cases, the approval naming the same sha)
 *     src/release/verify.ts  verify (an approval, the evaluated tree ids,
 *                            a result for every shipped skill and every
 *                            eval case, sealed results present)
 *   The sealed cases themselves are private, so the manifest hash is checked
 *   for form, as `artemis verify` does without --sealed.
 *
 * What it reads from: the record's text and a `git` view of the pinned
 *   commit: { tree(path) -> tree id | null, files(path) -> paths | null,
 *   show(path) -> text | null }.
 *
 * What it produces: `ReleaseRecordSchema`, `recordProblems(raw, fileSha)`,
 *   `releaseRecordProblems(sha, recordText, git)`: every problem as a
 *   sentence; empty when the record passes.
 *
 * Edge cases:
 *   - A record that does not parse against the schema reports the schema's
 *     problems (`record field <path>: <message>`) and skips the rules, as
 *     artemis does; the commit checks still run.
 *   - When artemis changes its schema or rules, this file changes with it;
 *     __tests__/vendor-artemis.test.ts pins each rule.
 */

import { z } from 'zod';

/** `artemis verify` constants (artemis src/release/schema.ts and git.ts). */
export const RELEASE_MIN_K = 3;
export const EVALUATED_TREES = ['skills', 'adapters', 'fixtures'];
const SHA = /^[0-9a-f]{40}$/;

const ApprovalSchema = z.object({ sha: z.string().regex(SHA), by: z.string().min(1), at: z.string().min(1) });
const TreesSchema = z.object({ skills: z.string().regex(SHA), adapters: z.string().regex(SHA), fixtures: z.string().regex(SHA) });

/** artemis src/release/schema.ts ReleaseRecordSchema, field for field. */
export const ReleaseRecordSchema = z.object({
  sha: z.string().regex(SHA, 'sha must be a full 40-character commit id'),
  created_at: z.string(),
  k: z.number().int().positive(),
  harness: z.enum(['gateway', 'claude-code']),
  scope: z.union([z.literal('all'), z.array(z.string())]),
  trees: TreesSchema,
  models: z.array(z.string()),
  tokens: z.object({ input: z.number().int().nonnegative(), output: z.number().int().nonnegative() }),
  cost_usd: z.number().nonnegative(),
  skills: z.record(z.string(), z.object({ passed: z.boolean(), cases: z.record(z.string(), z.number().int().nonnegative()) })),
  sealed: z.object({
    count: z.number().int().nonnegative(),
    cases: z.record(z.string(), z.number().int().nonnegative()),
    passed: z.boolean(),
    manifest_sha256: z.string().regex(/^[0-9a-f]{64}$/),
  }),
  passed: z.boolean(),
  approval: ApprovalSchema.nullable().default(null),
});

const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Every way the record breaks the release rules (artemis rules.ts
 * recordProblems), worded for this script. `file` names the record in each
 * message.
 */
export function recordProblems(raw, sha, file = `releases/${sha}.json`) {
  const parsed = ReleaseRecordSchema.safeParse(raw);
  if (!parsed.success) {
    return parsed.error.issues.map((i) => `${file}: record field ${i.path.join('.') || '(root)'}: ${i.message}`);
  }
  const r = parsed.data;
  const problems = [];
  if (r.sha !== sha) problems.push(`${file} names ${r.sha}, not ${sha}.`);
  if (r.scope !== 'all') problems.push(`${file} scope is ${JSON.stringify(r.scope)}, not "all": only a full check can be pinned.`);
  if (!r.passed) problems.push(`${file} did not pass: not every case passed every run.`);
  else problems.push(...passedRecordProblems(r, file));
  if (r.approval) {
    if (!r.passed) problems.push(`${file}: approved, but the check did not pass.`);
    if (!r.approval.by.trim()) problems.push(`${file}: approval has no name in approval.by.`);
    if (r.approval.sha !== r.sha) problems.push(`${file}: approval names ${r.approval.sha}, not ${r.sha}.`);
  } else {
    problems.push(`${file} is not approved. Run \`artemis approve ${sha} --by <name>\` first.`);
  }
  return problems;
}

/** The rules a record that claims to have passed must meet. */
function passedRecordProblems(r, file) {
  const problems = [];
  if (r.k < RELEASE_MIN_K) problems.push(`${file} passed with k=${r.k}; a release needs k >= ${RELEASE_MIN_K}.`);
  const skills = Object.entries(r.skills);
  if (skills.length === 0) problems.push(`${file} passed, but no skills were evaluated.`);
  for (const [name, s] of skills) {
    if (!s.passed) problems.push(`${file}: skill ${name} failed.`);
    const cases = Object.entries(s.cases);
    if (cases.length === 0) problems.push(`${file}: skill ${name} ran no cases.`);
    for (const [id, runs] of cases) if (runs !== r.k) problems.push(`${file}: ${name} case ${id} passed ${runs}/${r.k} runs.`);
  }
  const sealed = Object.entries(r.sealed.cases);
  if (!r.sealed.passed) problems.push(`${file}: the sealed cases failed.`);
  if (r.sealed.count === 0) problems.push(`${file} has no sealed-case results.`);
  else if (sealed.length !== r.sealed.count) problems.push(`${file}: the sealed results cover ${sealed.length} of ${r.sealed.count} cases.`);
  for (const [n, runs] of sealed) if (runs !== r.k) problems.push(`${file}: sealed case ${n} passed ${runs}/${r.k} runs.`);
  const missing = Array.from({ length: r.sealed.count }, (_, i) => String(i + 1)).filter((n) => !(n in r.sealed.cases));
  if (missing.length) problems.push(`${file}: sealed case(s) ${missing.join(', ')} have no result.`);
  return problems;
}

/** Eval case ids a skill has at the commit: evals.json ids plus quiver-overrides.json `new` ids; null without evals. */
function evalCaseIds(git, skill) {
  const evals = git.show(`skills/${skill}/evals/evals.json`);
  if (evals === null) return null;
  const ids = new Set();
  try {
    for (const e of JSON.parse(evals).evals ?? []) ids.add(String(e.id));
    const over = git.show(`skills/${skill}/evals/quiver-overrides.json`);
    if (over !== null) for (const e of JSON.parse(over).new ?? []) ids.add(String(e.id));
  } catch {
    return [];
  }
  return [...ids];
}

/** The commit's evaluated tree ids against the record's (verify.ts). */
function treeProblems(r, sha, git) {
  const problems = [];
  for (const path of EVALUATED_TREES) {
    const actual = git.tree(path);
    const recorded = isObject(r.trees) ? r.trees[path] : undefined;
    if (actual === null) problems.push(`commit ${sha} or its ${path}/ folder not found in the checkout.`);
    else if (recorded !== actual) problems.push(`the ${path} tree in the record (${recorded ?? 'none'}) is not the commit's (${actual}).`);
  }
  return problems;
}

/** A result for every skill the commit ships and every eval case it has (verify.ts). */
function coverageProblems(r, sha, git) {
  const problems = [];
  const recorded = isObject(r.skills) ? r.skills : {};
  const files = git.files('skills');
  if (files === null) {
    problems.push(`commit ${sha} not found in the checkout.`);
  } else {
    const shipped = new Set(
      files.map((f) => /^skills\/([a-z0-9][a-z0-9-]*)\/SKILL\.md$/.exec(f)?.[1]).filter((n) => n && n !== 'conventions')
    );
    const missing = [...shipped].filter((n) => !(n in recorded)).sort();
    if (missing.length) problems.push(`the record has no results for ${missing.length} skill(s) at that commit: ${missing.slice(0, 10).join(', ')}.`);
  }
  for (const [skill, result] of Object.entries(recorded)) {
    const want = evalCaseIds(git, skill);
    if (want === null) continue;
    const have = new Set(Object.keys(isObject(result?.cases) ? result.cases : {}));
    const missing = want.filter((id) => !have.has(id));
    const extra = [...have].filter((id) => !want.includes(id));
    if (missing.length) problems.push(`${skill}: no result for case ${missing.join(', ')} of its evals at that commit.`);
    if (extra.length) problems.push(`${skill}: results for case ${extra.join(', ')}, which its evals at that commit do not have.`);
  }
  return problems;
}

/**
 * Every way the release record `recordText` (artemis `releases/<sha>.json`,
 * null when absent) fails `artemis verify <sha>` against the checkout `git`
 * of that commit; empty when it passes.
 */
export function releaseRecordProblems(sha, recordText, git) {
  const file = `releases/${sha}.json`;
  if (recordText === null || recordText === undefined) {
    return [`artemis has no release record ${file}. Pin only a sha \`artemis release\` checked and \`artemis approve\` approved, or pass --bootstrap.`];
  }
  let r;
  try {
    r = JSON.parse(recordText);
  } catch {
    return [`${file} is not valid JSON.`];
  }
  if (!isObject(r)) return [`${file} is not a release record.`];
  const problems = recordProblems(r, sha, file);
  if (!r.approval && !problems.some((p) => p.includes('is not approved'))) {
    problems.push(`${file} is not approved. Run \`artemis approve ${sha} --by <name>\` first.`);
  }
  problems.push(...treeProblems(r, sha, git), ...coverageProblems(r, sha, git));
  if (!isObject(r.sealed) || !r.sealed.count) {
    if (!problems.some((p) => p.includes('no sealed-case results'))) problems.push(`${file} has no sealed-case results.`);
  }
  return problems;
}
