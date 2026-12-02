/**
 * GitHub Skill Fetcher (lib/skills/github-fetch.ts)
 *
 * What it does: Fetches and parses a marketing skill pack from a public
 *   GitHub repository. Reads SKILL.md, parses YAML frontmatter, and gathers
 *   all .md files under references/.
 *
 * What it reads from: GitHub raw + REST APIs (unauthenticated, public repos only).
 *
 * What it produces: { name, description, skillContent, references, githubRef },
 *   `INSTALL_LIMITS`, `isValidGithubRef`.
 *
 * Edge cases:
 *   - Repo path validated against owner/repo regex, with no `.` or `..`
 *     segment; bad input throws.
 *   - The ref is resolved to a commit sha first (`githubSha`), and every file
 *     is fetched at that sha, so one install reads one commit even if the
 *     branch moves mid-install. A ref that names no commit throws. A full sha
 *     ref needs no request to resolve.
 *   - GITHUB_TOKEN (optional) authenticates the GitHub API calls only.
 *   - Frontmatter `name` at most 64 characters, `description` at most 500.
 *   - The tree listing is byte-capped and refused when GitHub marks it
 *     `truncated` (a partial listing would silently drop references).
 *   - Missing SKILL.md → throws.
 *   - Empty SKILL.md → throws.
 *   - Missing frontmatter `name` or `description` → throws naming the field.
 *   - Frontmatter `name` that fails the skill-name regex → throws (would
 *     otherwise pass install but break loadSkills() during prompt assembly).
 *   - GitHub rate-limit (403 + X-RateLimit-Remaining: 0) → throws.
 *   - Missing references/ directory → returns empty references array.
 *   - The ref (branch or tag) must match `^[A-Za-z0-9._/-]+$` with no `..`,
 *     no leading `/` and no `//`; anything else throws before any request.
 *   - The name is stored lowercased, so the MCP (which lowercases names) can
 *     always fetch what it lists.
 *   - Size limits (INSTALL_LIMITS): SKILL.md at most 200,000 characters;
 *     at most 30 reference files (checked from the tree, before any is
 *     fetched), each at most 120,000 characters (template, rubric and
 *     example included), at most 1,000,000 in total. Over any limit the
 *     install is refused with a message naming the file and the limit.
 *     References are fetched INSTALL_LIMITS.fetchConcurrency at a time.
 *   - Every request has a 15s timeout (AbortSignal.timeout). A body whose
 *     content-length is over its byte cap (characters x 3) is refused before
 *     it is read; one without a content-length is read as a stream and
 *     refused as soon as it passes the cap.
 *   - Artemis metadata: a skill with no `artemis-*` key installs as a plain
 *     skill; one with any must carry output type, reads, writes and public
 *     (`readArtemisContract`). No template or rubric is required: the MCP
 *     serves the catalog's generic ones for an installed skill without.
 *
 * Has no Next.js imports so it is shareable with the MCP server.
 */

import matter from 'gray-matter';

const REPO_REGEX = /^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/;
const REF_CHARS = /^[A-Za-z0-9._/-]+$/;

/** What one install may bring in. Template, rubric and example are references and share `referenceChars`. */
export const INSTALL_LIMITS = {
  skillMdChars: 200_000,
  referenceFiles: 30,
  referenceChars: 120_000,
  totalReferenceChars: 1_000_000,
  fetchConcurrency: 4,
  /** Frontmatter `name` and `description` caps. */
  nameChars: 64,
  descriptionChars: 500,
  /** The git tree listing, as JSON bytes. */
  treeBytes: 2_000_000,
  /** Every GitHub request is aborted after this long. */
  fetchTimeoutMs: 15_000,
} as const;

/**
 * UTF-8 bytes per UTF-16 unit at most (3), so a byte cap of `chars * 3`
 * never refuses a body that is within its character limit. The character
 * limit is still checked on the decoded text.
 */
const MAX_UTF8_BYTES_PER_UNIT = 3;
export const byteCapFor = (chars: number) => chars * MAX_UTF8_BYTES_PER_UNIT;

/** A branch or tag name safe to put in a GitHub URL path. */
export function isValidGithubRef(ref: string): boolean {
  return REF_CHARS.test(ref) && !ref.includes('..') && !ref.startsWith('/') && !ref.includes('//');
}

const count = (n: number) => n.toLocaleString('en-US');

/** Map `items` through `fn`, at most `limit` at a time, in order. After a failure no new item starts. */
async function mapBounded<T, R>(items: readonly T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let next = 0;
  let failed = false;
  const worker = async () => {
    while (!failed && next < items.length) {
      const index = next++;
      try {
        results[index] = await fn(items[index]);
      } catch (err) {
        failed = true;
        throw err;
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

// Mirrors lib/ai/skills.ts isValidSkillName. Installed skill names must satisfy
// this so they survive loadSkills() validation at session-prompt-assembly time.
const SKILL_NAME_REGEX = /^[a-zA-Z0-9_-]+$/;

export interface ArtemisContract {
  /** First of `artemis-output-type`, or null for "none". */
  outputType: string | null;
  reads: string[];
  writes: string[];
  public: boolean;
}

export interface FetchedSkill {
  name: string;
  description: string;
  skillContent: string;
  references: Array<{ path: string; content: string }>;
  githubRef: string;
  /** The Artemis contract when the skill declares one; null for a plain skill. */
  artemis: ArtemisContract | null;
  /** The commit the ref resolved to; every file was fetched at it. */
  githubSha: string;
}

const ARTEMIS_REQUIRED = ['artemis-output-type', 'artemis-reads', 'artemis-writes', 'artemis-public'] as const;
const OUTPUT_TYPE_SLUG = /^[a-z0-9][a-z0-9_-]{0,63}$/;

function listValue(raw: string): string[] {
  const value = raw.trim();
  return !value || value.toLowerCase() === 'none' ? [] : value.split(',').map((v) => v.trim()).filter(Boolean);
}

/**
 * The Artemis contract from SKILL.md frontmatter `metadata`. A skill with no
 * `artemis-*` key is a plain skill (null). One that declares any must declare
 * `artemis-output-type`, `artemis-reads`, `artemis-writes` and
 * `artemis-public`, validly. A missing template or rubric is not checked: an
 * installed skill without one uses the catalog's generic one.
 */
export function readArtemisContract(data: Record<string, unknown>, where: string): ArtemisContract | null {
  const meta = data.metadata && typeof data.metadata === 'object' && !Array.isArray(data.metadata)
    ? (data.metadata as Record<string, unknown>)
    : {};
  if (!Object.keys(meta).some((k) => k.startsWith('artemis-'))) return null;
  const missing = ARTEMIS_REQUIRED.filter((k) => typeof meta[k] !== 'string' || !(meta[k] as string).trim());
  if (missing.length > 0) {
    throw new Error(`SKILL.md declares Artemis metadata but is missing ${missing.join(', ')} (in ${where}).`);
  }
  const outputTypes = listValue(meta['artemis-output-type'] as string);
  if (outputTypes.some((t) => !OUTPUT_TYPE_SLUG.test(t))) {
    throw new Error(`SKILL.md artemis-output-type must be lowercase slugs or "none" (in ${where}).`);
  }
  const pub = (meta['artemis-public'] as string).trim().toLowerCase();
  if (pub !== 'true' && pub !== 'false') {
    throw new Error(`SKILL.md artemis-public must be "true" or "false" (in ${where}).`);
  }
  return {
    outputType: outputTypes[0] ?? null,
    reads: listValue(meta['artemis-reads'] as string),
    writes: listValue(meta['artemis-writes'] as string),
    public: pub === 'true',
  };
}

export async function fetchSkillFromGithub(
  githubRepo: string,
  ref?: string
): Promise<FetchedSkill> {
  if (!REPO_REGEX.test(githubRepo) || githubRepo.split('/').some((segment) => segment === '.' || segment === '..')) {
    throw new Error(
      `Invalid GitHub repo: "${githubRepo}". Use owner/repo format (e.g. acme/our-skills).`
    );
  }

  const githubRef = ref?.trim() || 'main';
  if (!isValidGithubRef(githubRef)) {
    throw new Error(
      `Invalid ref: "${githubRef}". Use a branch or tag name: letters, numbers, ".", "_", "-" and "/", with no "..", leading "/" or "//".`
    );
  }
  const githubSha = await resolveCommitSha(githubRepo, githubRef);
  const skillUrl = `https://raw.githubusercontent.com/${githubRepo}/${githubSha}/SKILL.md`;

  const skillRes = await safeFetch(skillUrl);
  if (skillRes.status === 404) {
    throw new Error(`SKILL.md not found in ${githubRepo}@${githubRef}.`);
  }
  if (skillRes.status === 403 && skillRes.headers.get('X-RateLimit-Remaining') === '0') {
    throw new Error('GitHub API rate limit reached. Try again later.');
  }
  if (!skillRes.ok) {
    throw new Error(`SKILL.md fetch failed (${skillRes.status}) for ${githubRepo}@${githubRef}.`);
  }

  const raw = await readCapped(skillRes, skillUrl, 'SKILL.md', byteCapFor(INSTALL_LIMITS.skillMdChars));
  if (!raw.trim()) {
    throw new Error(`SKILL.md is empty in ${githubRepo}@${githubRef}.`);
  }
  if (raw.length > INSTALL_LIMITS.skillMdChars) {
    throw new Error(
      `SKILL.md is ${count(raw.length)} characters, over the ${count(INSTALL_LIMITS.skillMdChars)}-character limit for an installed skill (in ${githubRepo}@${githubRef}).`
    );
  }

  const parsed = matter(raw);
  const fmName = typeof parsed.data?.name === 'string' ? parsed.data.name.trim() : '';
  const fmDescription = typeof parsed.data?.description === 'string' ? parsed.data.description.trim() : '';

  if (!fmName) {
    throw new Error(`SKILL.md is missing required field: name (in ${githubRepo}@${githubRef}).`);
  }
  if (!fmDescription) {
    throw new Error(`SKILL.md is missing required field: description (in ${githubRepo}@${githubRef}).`);
  }
  if (fmName.length > INSTALL_LIMITS.nameChars) {
    throw new Error(`SKILL.md frontmatter name is ${fmName.length} characters, over the ${INSTALL_LIMITS.nameChars}-character limit (in ${githubRepo}@${githubRef}).`);
  }
  if (fmDescription.length > INSTALL_LIMITS.descriptionChars) {
    throw new Error(`SKILL.md frontmatter description is ${fmDescription.length} characters, over the ${INSTALL_LIMITS.descriptionChars}-character limit (in ${githubRepo}@${githubRef}).`);
  }
  if (!SKILL_NAME_REGEX.test(fmName)) {
    throw new Error(
      `SKILL.md frontmatter name "${fmName}" is invalid. Skill names may only contain letters, numbers, hyphens, and underscores (in ${githubRepo}@${githubRef}).`
    );
  }

  const artemis = readArtemisContract(parsed.data as Record<string, unknown>, `${githubRepo}@${githubRef}`);
  const references = await fetchReferences(githubRepo, githubSha, githubRef);

  return {
    // Lowercased: the MCP looks names up lowercased, so an uppercase name
    // would be listed but never fetched.
    name: fmName.toLowerCase(),
    description: fmDescription,
    skillContent: raw,
    references,
    githubRef,
    artemis,
    githubSha,
  };
}

const COMMIT_SHA = /^[0-9a-f]{40}$/;

/**
 * The commit a branch, tag or sha names. A full sha is used as is, with no
 * request. A branch or tag costs one small API request (the sha alone): the
 * tree listing names a tree, not a commit, and raw file URLs need a commit.
 */
async function resolveCommitSha(githubRepo: string, ref: string): Promise<string> {
  if (COMMIT_SHA.test(ref)) return ref;
  const url = `https://api.github.com/repos/${githubRepo}/commits/${ref}`;
  const res = await safeFetch(url, { headers: { Accept: 'application/vnd.github.sha' } });
  if (res.status === 404 || res.status === 422) {
    await res.body?.cancel().catch(() => undefined);
    throw new Error(`No commit for ref "${ref}" in ${githubRepo}.`);
  }
  if (res.status === 403 && res.headers.get('X-RateLimit-Remaining') === '0') {
    throw new Error('GitHub API rate limit reached. Try again later.');
  }
  if (!res.ok) throw new Error(`Resolving ${githubRepo}@${ref} failed (${res.status}).`);
  const sha = (await readCapped(res, url, 'the commit sha', 200)).trim();
  if (!COMMIT_SHA.test(sha)) throw new Error(`GitHub answered ${githubRepo}@${ref} with something that is not a commit sha.`);
  return sha;
}

async function fetchReferences(
  githubRepo: string,
  sha: string,
  ref: string
): Promise<Array<{ path: string; content: string }>> {
  const treeUrl = `https://api.github.com/repos/${githubRepo}/git/trees/${sha}?recursive=1`;

  const treeRes = await safeFetch(treeUrl, { headers: { Accept: 'application/vnd.github.v3+json' } });

  if (treeRes.status === 404) return [];
  if (treeRes.status === 403 && treeRes.headers.get('X-RateLimit-Remaining') === '0') {
    throw new Error('GitHub API rate limit reached. Try again later.');
  }
  if (!treeRes.ok) {
    throw new Error(`GitHub tree fetch failed (${treeRes.status}) for ${githubRepo}@${ref}.`);
  }

  let data: { tree?: Array<{ path: string; type: string }>; truncated?: boolean };
  const treeText = await readCapped(treeRes, treeUrl, `The tree listing of ${githubRepo}@${ref}`, INSTALL_LIMITS.treeBytes);
  try {
    data = JSON.parse(treeText) as typeof data;
  } catch {
    throw new Error(`GitHub tree listing for ${githubRepo}@${ref} is not JSON.`);
  }
  if (data.truncated === true) {
    throw new Error(`GitHub's tree listing of ${githubRepo}@${ref} is truncated, so some reference files would be missed. Install a smaller repository.`);
  }
  const refEntries = (data.tree ?? []).filter(
    (entry) =>
      entry.type === 'blob' &&
      entry.path.startsWith('references/') &&
      entry.path.toLowerCase().endsWith('.md')
  );

  if (refEntries.length > INSTALL_LIMITS.referenceFiles) {
    throw new Error(
      `${githubRepo}@${ref} has ${refEntries.length} reference files, over the ${INSTALL_LIMITS.referenceFiles}-file limit for an installed skill.`
    );
  }

  let total = 0;
  return mapBounded(refEntries, INSTALL_LIMITS.fetchConcurrency, async (entry) => {
    const url = `https://raw.githubusercontent.com/${githubRepo}/${sha}/${entry.path}`;
    const res = await safeFetch(url);
    if (!res.ok) {
      throw new Error(`Reference fetch failed (${res.status}) for ${entry.path}.`);
    }
    const content = await readCapped(res, url, entry.path, byteCapFor(INSTALL_LIMITS.referenceChars));
    if (content.length > INSTALL_LIMITS.referenceChars) {
      throw new Error(
        `${entry.path} is ${count(content.length)} characters, over the ${count(INSTALL_LIMITS.referenceChars)}-character limit for one reference file (template, rubric and example included).`
      );
    }
    total += content.length;
    if (total > INSTALL_LIMITS.totalReferenceChars) {
      throw new Error(
        `The reference files of ${githubRepo}@${ref} are over the ${count(INSTALL_LIMITS.totalReferenceChars)}-character total for an installed skill.`
      );
    }
    return { path: entry.path, content };
  });
}

function isTimeout(err: unknown): boolean {
  const name = err instanceof Error || err instanceof DOMException ? err.name : '';
  return name === 'TimeoutError' || name === 'AbortError';
}

function timeoutError(url: string): Error {
  return new Error(`GitHub fetch timed out after ${INSTALL_LIMITS.fetchTimeoutMs / 1000}s: ${url}.`);
}

/**
 * GITHUB_TOKEN, when set, authenticates calls to the GitHub API (a far higher
 * rate limit than anonymous calls). It is never sent to raw file hosts.
 */
function withGithubAuth(url: string, init: RequestInit): RequestInit {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token || !url.startsWith('https://api.github.com/')) return init;
  const headers = new Headers(init.headers);
  headers.set('Authorization', `Bearer ${token}`);
  return { ...init, headers };
}

async function safeFetch(url: string, init: RequestInit = {}): Promise<Response> {
  try {
    return await fetch(url, { ...withGithubAuth(url, init), signal: AbortSignal.timeout(INSTALL_LIMITS.fetchTimeoutMs) });
  } catch (err) {
    if (isTimeout(err)) throw timeoutError(url);
    throw new Error(
      `GitHub fetch failed: ${err instanceof Error ? err.message : 'unknown network error'}`
    );
  }
}

/**
 * The request's timeout signal stays armed while the body is read, so a
 * read can fail with the same TimeoutError (or AbortError) after the
 * headers arrived. Reported the way safeFetch reports one.
 */
function bodyReadError(err: unknown, url: string): Error {
  if (isTimeout(err)) return timeoutError(url);
  return new Error(`GitHub fetch failed while reading ${url}: ${err instanceof Error ? err.message : 'unknown network error'}`);
}

/**
 * The body of `res` as text, read at most `maxBytes`: refused before reading
 * when content-length declares more, and as soon as the stream passes the
 * cap otherwise, so an oversized or endless body is never buffered whole.
 */
async function readCapped(res: Response, url: string, label: string, maxBytes: number): Promise<string> {
  const declared = Number(res.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > maxBytes) {
    await res.body?.cancel().catch(() => undefined);
    throw new Error(`${label} is ${count(declared)} bytes, over the ${count(maxBytes)}-byte limit for an installed skill.`);
  }
  if (!res.body) return '';
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  let finished = false;
  try {
    for (;;) {
      let next: ReadableStreamReadResult<Uint8Array>;
      try {
        next = await reader.read();
      } catch (err) {
        throw bodyReadError(err, url);
      }
      const { done, value } = next;
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        throw new Error(`${label} is over ${count(maxBytes)} bytes, the limit for an installed skill.`);
      }
      chunks.push(value);
    }
    finished = true;
  } finally {
    // Over the cap or a failed read: let go of the connection rather than
    // leave the rest of the body pending.
    if (!finished) await reader.cancel().catch(() => undefined);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}
