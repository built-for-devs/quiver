/**
 * Tests for lib/skills/github-fetch.ts: fetches a public-GitHub skill repo,
 * parses SKILL.md frontmatter, and gathers references/*.md content.
 *
 * `fetch` is mocked per-test. No live network calls.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchSkillFromGithub, INSTALL_LIMITS, isValidGithubRef } from '@/lib/skills/github-fetch';

const FRONTMATTER_OK = `---
name: devrel-growth-advisor
description: Helps with developer relations growth strategy.
---

# DevRel Growth Advisor

Body content here.
`;

interface FetchCall {
  url: string;
  init?: RequestInit;
}

const SHA = '0123456789abcdef0123456789abcdef01234567';

/**
 * Every install first resolves the ref to a commit sha
 * (api.github.com/repos/<repo>/commits/<ref>); unless a test handles that
 * call itself, it answers SHA.
 */
function installFetchMock(handler: (call: FetchCall) => Response | Promise<Response>, options: { resolveSha?: boolean } = {}) {
  const calls: FetchCall[] = [];
  vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input.toString();
    const call = { url, init };
    calls.push(call);
    if ((options.resolveSha ?? true) && /api\.github\.com\/repos\/[^/]+\/[^/]+\/commits\//.test(url)) return new Response(SHA, { status: 200 });
    return handler(call);
  }));
  return calls;
}

beforeEach(() => {
  vi.unstubAllGlobals();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('fetchSkillFromGithub', () => {
  it('returns parsed skill with empty references when references/ dir is missing', async () => {
    installFetchMock((call) => {
      if (call.url.includes('raw.githubusercontent.com')) {
        return new Response(FRONTMATTER_OK, { status: 200 });
      }
      if (call.url.includes('api.github.com/repos/')) {
        return new Response(JSON.stringify({ tree: [] }), { status: 200 });
      }
      return new Response('not found', { status: 404 });
    });

    const result = await fetchSkillFromGithub('tessak22/devrel-growth-advisor');

    expect(result.name).toBe('devrel-growth-advisor');
    expect(result.description).toBe('Helps with developer relations growth strategy.');
    expect(result.skillContent).toContain('# DevRel Growth Advisor');
    expect(result.references).toEqual([]);
    expect(result.githubRef).toBe('main');
  });

  it('uses main as the default ref, resolves it to a commit sha first, and fetches by that sha', async () => {
    const calls = installFetchMock(() => new Response(FRONTMATTER_OK, { status: 200 }));
    const result = await fetchSkillFromGithub('tessak22/devrel-growth-advisor').catch(() => null);
    expect(calls[0].url).toBe('https://api.github.com/repos/tessak22/devrel-growth-advisor/commits/main');
    expect(new Headers(calls[0].init?.headers).get('accept')).toBe('application/vnd.github.sha');
    expect(calls[1].url).toBe(`https://raw.githubusercontent.com/tessak22/devrel-growth-advisor/${SHA}/SKILL.md`);
    if (result) expect(result).toMatchObject({ githubRef: 'main', githubSha: SHA });
  });

  it('honours an explicit ref, and fetches the commit it names', async () => {
    const calls = installFetchMock(() => new Response(FRONTMATTER_OK, { status: 200 }));
    await fetchSkillFromGithub('tessak22/devrel-growth-advisor', 'v1.0.0').catch(() => {});
    expect(calls[0].url).toContain('/commits/v1.0.0');
    expect(calls[1].url).toContain(`/${SHA}/SKILL.md`);
  });

  it('collects all references/*.md files', async () => {
    installFetchMock((call) => {
      if (call.url.endsWith('/SKILL.md')) {
        return new Response(FRONTMATTER_OK, { status: 200 });
      }
      if (call.url.includes('git/trees/')) {
        return new Response(
          JSON.stringify({
            tree: [
              { path: 'references/style.md', type: 'blob' },
              { path: 'references/data/raw.json', type: 'blob' },
              { path: 'references/notes.md', type: 'blob' },
              { path: 'README.md', type: 'blob' },
            ],
          }),
          { status: 200 }
        );
      }
      if (call.url.endsWith('/references/style.md')) {
        return new Response('# style', { status: 200 });
      }
      if (call.url.endsWith('/references/notes.md')) {
        return new Response('# notes', { status: 200 });
      }
      return new Response('nope', { status: 404 });
    });

    const result = await fetchSkillFromGithub('tessak22/devrel-growth-advisor');

    expect(result.references).toHaveLength(2);
    expect(result.references.map((r) => r.path).sort()).toEqual([
      'references/notes.md',
      'references/style.md',
    ]);
    expect(result.references.find((r) => r.path === 'references/style.md')?.content).toBe('# style');
  });

  it('throws on invalid repo format', async () => {
    await expect(fetchSkillFromGithub('not-a-valid-repo')).rejects.toThrow(
      /owner\/repo format/i
    );
  });

  it('throws when SKILL.md is 404', async () => {
    installFetchMock(() => new Response('Not Found', { status: 404 }));
    await expect(fetchSkillFromGithub('owner/missing')).rejects.toThrow(
      /SKILL\.md not found/i
    );
  });

  it('throws when frontmatter is missing required fields', async () => {
    installFetchMock(() => new Response('---\nname: only-name\n---\n\nbody', { status: 200 }));
    await expect(fetchSkillFromGithub('owner/repo')).rejects.toThrow(
      /missing required field: description/
    );
  });

  it('throws on rate limit (403 with X-RateLimit-Remaining: 0)', async () => {
    installFetchMock(() => new Response('rate limited', {
      status: 403,
      headers: { 'X-RateLimit-Remaining': '0' },
    }));
    await expect(fetchSkillFromGithub('owner/repo')).rejects.toThrow(
      /rate limit/i
    );
  });

  it('throws when SKILL.md is empty', async () => {
    installFetchMock(() => new Response('   \n  ', { status: 200 }));
    await expect(fetchSkillFromGithub('owner/repo')).rejects.toThrow(
      /SKILL\.md is empty/i
    );
  });

  it('throws when frontmatter name fails the skill-name regex', async () => {
    installFetchMock(() => new Response(
      '---\nname: invalid name with spaces\ndescription: ok\n---\n\nbody',
      { status: 200 }
    ));
    await expect(fetchSkillFromGithub('owner/repo')).rejects.toThrow(
      /frontmatter name "invalid name with spaces" is invalid/i
    );
  });

  it('throws when frontmatter name contains slashes or punctuation', async () => {
    installFetchMock(() => new Response(
      '---\nname: bad/name\ndescription: ok\n---\n\nbody',
      { status: 200 }
    ));
    await expect(fetchSkillFromGithub('owner/repo')).rejects.toThrow(
      /letters, numbers, hyphens, and underscores/i
    );
  });
});

describe('Artemis frontmatter check', () => {
  const ARTEMIS_OK = `---
name: launch-kit
description: Launch kit for one release.
metadata:
  artemis-output-type: "launch-kit"
  artemis-reads: "positioning, audience"
  artemis-writes: "artifact, decision"
  artemis-public: "true"
  artemis-adapters: "social (optional)"
---

# Launch kit
`;

  function serve(skillMd: string, tree: string[] = []) {
    installFetchMock((call) => {
      if (call.url.endsWith('/SKILL.md')) return new Response(skillMd, { status: 200 });
      if (call.url.includes('api.github.com/repos/')) {
        return new Response(JSON.stringify({ tree: tree.map((path) => ({ path, type: 'blob' })) }), { status: 200 });
      }
      return new Response(`# ${call.url}`, { status: 200 });
    });
  }

  it('reads the contract of an Artemis skill', async () => {
    serve(ARTEMIS_OK);
    const result = await fetchSkillFromGithub('acme/launch-kit');
    expect(result.artemis).toEqual({ outputType: 'launch-kit', reads: ['positioning', 'audience'], writes: ['artifact', 'decision'], public: true });
  });

  it('installs a plain skill with no Artemis fields as before', async () => {
    serve(FRONTMATTER_OK);
    expect((await fetchSkillFromGithub('acme/plain')).artemis).toBeNull();
  });

  it('refuses a skill that declares some Artemis fields but not all four, naming the missing ones', async () => {
    serve(ARTEMIS_OK.replace('  artemis-reads: "positioning, audience"\n', '').replace('  artemis-public: "true"\n', ''));
    await expect(fetchSkillFromGithub('acme/half')).rejects.toThrow(/artemis-reads, artemis-public/);
  });

  it('refuses an artemis-public that is not true or false, and an output type that is not a slug', async () => {
    serve(ARTEMIS_OK.replace('artemis-public: "true"', 'artemis-public: "maybe"'));
    await expect(fetchSkillFromGithub('acme/bad')).rejects.toThrow(/artemis-public/);
    serve(ARTEMIS_OK.replace('artemis-output-type: "launch-kit"', 'artemis-output-type: "Launch Kit!"'));
    await expect(fetchSkillFromGithub('acme/bad')).rejects.toThrow(/artemis-output-type/);
  });

  it('a missing template or rubric is not an error: the generic one is used', async () => {
    serve(ARTEMIS_OK, ['references/method.md']);
    const result = await fetchSkillFromGithub('acme/launch-kit');
    expect(result.references.map((r) => r.path)).toEqual(['references/method.md']);
    expect(result.artemis?.outputType).toBe('launch-kit');
  });
});

// ── Install limits, the ref, and the stored name ───────────────────────────

describe('install limits', () => {
  /** SKILL.md plus `refs` (path -> body); tracks how many reference fetches are in flight. */
  function serveRefs(skillMd: string, refs: Record<string, string>) {
    let inFlight = 0;
    const seen = { maxInFlight: 0, refFetches: 0 };
    const calls = installFetchMock(async (call) => {
      if (call.url.includes('api.github.com/repos/')) {
        return new Response(JSON.stringify({ tree: Object.keys(refs).map((path) => ({ path, type: 'blob' })) }), { status: 200 });
      }
      const path = Object.keys(refs).find((p) => call.url.endsWith(`/${p}`));
      if (path) {
        seen.refFetches++;
        inFlight++;
        seen.maxInFlight = Math.max(seen.maxInFlight, inFlight);
        await new Promise((r) => setTimeout(r, 2));
        inFlight--;
        return new Response(refs[path], { status: 200 });
      }
      return new Response(skillMd, { status: 200 });
    });
    return { calls, seen };
  }

  const many = (n: number, size = 10) =>
    Object.fromEntries(Array.from({ length: n }, (_, i) => [`references/ref-${i}.md`, 'x'.repeat(size)]));

  it('stores the name lowercased', async () => {
    serveRefs(FRONTMATTER_OK.replace('name: devrel-growth-advisor', 'name: DevRel-Growth'), {});
    expect((await fetchSkillFromGithub('acme/x')).name).toBe('devrel-growth');
  });

  it('refuses a SKILL.md over 200,000 characters', async () => {
    serveRefs(FRONTMATTER_OK + 'x'.repeat(INSTALL_LIMITS.skillMdChars), {});
    await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(/SKILL\.md is .* over the 200,000/);
  });

  it('refuses more than 30 references before fetching any', async () => {
    const { seen } = serveRefs(FRONTMATTER_OK, many(31));
    await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(/31 reference files, over the 30/);
    expect(seen.refFetches).toBe(0);
  });

  it('refuses a template, rubric, example or other reference over 120,000 characters', async () => {
    for (const path of ['references/launch-template.md', 'references/launch-rubric.md', 'references/example-acme.md', 'references/method.md']) {
      serveRefs(FRONTMATTER_OK, { [path]: 'x'.repeat(INSTALL_LIMITS.referenceChars + 1) });
      await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(new RegExp(`${path.replace('.', '\\.')} is .* over the 120,000`));
    }
  });

  it('refuses references over 1,000,000 characters in total', async () => {
    serveRefs(FRONTMATTER_OK, many(9, 119_000));
    await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(/over the 1,000,000-character total/);
  });

  it('fetches references a few at a time, not all at once', async () => {
    const { seen } = serveRefs(FRONTMATTER_OK, many(30));
    const result = await fetchSkillFromGithub('acme/x');
    expect(result.references).toHaveLength(30);
    expect(seen.maxInFlight).toBeLessThanOrEqual(INSTALL_LIMITS.fetchConcurrency);
    expect(seen.maxInFlight).toBeGreaterThan(1);
  });
});

describe('the ref', () => {
  it('accepts branch, tag and path-like refs', () => {
    for (const ref of ['main', 'v1.2.0', 'feature/new-skill', 'release_2026.12']) expect(isValidGithubRef(ref)).toBe(true);
  });

  it('refuses anything else before any request', async () => {
    const calls = installFetchMock(() => new Response(FRONTMATTER_OK, { status: 200 }));
    for (const ref of ['../main', 'a/../b', '/main', 'a//b', 'a b', 'main?x=1', 'main#x', '..', '%2e%2e']) {
      expect(isValidGithubRef(ref)).toBe(false);
      await expect(fetchSkillFromGithub('acme/x', ref)).rejects.toThrow(/Invalid ref/);
    }
    expect(calls).toHaveLength(0);
  });
});

describe('reading bodies: declared size, streamed cap and timeout', () => {
  /** A body that never ends; counts how many chunks were pulled. */
  function endless(chunk = 'x'.repeat(64 * 1024)) {
    const seen = { pulls: 0 };
    const bytes = new TextEncoder().encode(chunk);
    const stream = new ReadableStream<Uint8Array>({
      pull(controller) {
        seen.pulls++;
        controller.enqueue(bytes);
      },
    });
    return { stream, seen };
  }

  it('refuses a SKILL.md whose content-length is over the cap before reading it', async () => {
    const { stream, seen } = endless();
    installFetchMock(() => new Response(stream, { status: 200, headers: { 'content-length': String(10_000_000) } }));
    await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(/SKILL\.md is 10,000,000 bytes, over the/);
    expect(seen.pulls).toBeLessThanOrEqual(1);
  });

  it('stops reading a body with no content-length once it passes the byte cap', async () => {
    const { stream, seen } = endless();
    installFetchMock(() => new Response(stream, { status: 200 }));
    await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(/SKILL\.md is over .* bytes/);
    // 200,000 characters x 3 bytes is about 10 chunks of 64 KB, not unbounded.
    expect(seen.pulls).toBeLessThan(15);
  });

  it('applies the per-reference cap to a reference body as it streams', async () => {
    const { stream } = endless();
    installFetchMock((call) => {
      if (call.url.includes('api.github.com/repos/')) {
        return new Response(JSON.stringify({ tree: [{ path: 'references/big.md', type: 'blob' }] }), { status: 200 });
      }
      if (call.url.endsWith('/references/big.md')) return new Response(stream, { status: 200 });
      return new Response(FRONTMATTER_OK, { status: 200 });
    });
    await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(/references\/big\.md is over .* bytes/);
  });

  it('sends every request with a timeout signal, and names a timeout', async () => {
    const calls = installFetchMock((call) => {
      if (call.url.includes('api.github.com/repos/')) return new Response(JSON.stringify({ tree: [] }), { status: 200 });
      return new Response(FRONTMATTER_OK, { status: 200 });
    });
    await fetchSkillFromGithub('acme/x');
    expect(calls.length).toBeGreaterThan(1);
    for (const call of calls) expect(call.init?.signal).toBeInstanceOf(AbortSignal);
    expect(INSTALL_LIMITS.fetchTimeoutMs).toBe(15_000);

    installFetchMock(() => {
      throw new DOMException('The operation was aborted due to timeout', 'TimeoutError');
    });
    await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(/timed out after 15s/);
  });

  /** A body that sends one chunk and then fails the way an aborted read does. */
  function stalls(name: 'TimeoutError' | 'AbortError') {
    let sent = false;
    return new ReadableStream<Uint8Array>({
      pull(controller) {
        if (!sent) {
          sent = true;
          controller.enqueue(new TextEncoder().encode('---\nname: x\n'));
          return;
        }
        controller.error(new DOMException('The operation was aborted due to timeout', name));
      },
    });
  }

  it('names a timeout that fires while a body is being read, for SKILL.md and a reference', async () => {
    for (const name of ['TimeoutError', 'AbortError'] as const) {
      installFetchMock(() => new Response(stalls(name), { status: 200 }));
      await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(
        new RegExp(`^GitHub fetch timed out after 15s: https://raw\\.githubusercontent\\.com/acme/x/${SHA}/SKILL\\.md\\.$`)
      );
    }
    installFetchMock((call) => {
      if (call.url.includes('api.github.com/repos/')) {
        return new Response(JSON.stringify({ tree: [{ path: 'references/slow.md', type: 'blob' }] }), { status: 200 });
      }
      if (call.url.endsWith('/references/slow.md')) return new Response(stalls('TimeoutError'), { status: 200 });
      return new Response(FRONTMATTER_OK, { status: 200 });
    });
    await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(/^GitHub fetch timed out after 15s: .*references\/slow\.md\.$/);
  });

  it('names a timeout while the reference tree listing is read', async () => {
    installFetchMock((call) => {
      if (call.url.includes('api.github.com/repos/')) return new Response(stalls('TimeoutError'), { status: 200 });
      return new Response(FRONTMATTER_OK, { status: 200 });
    });
    await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(new RegExp(`^GitHub fetch timed out after 15s: https://api\\.github\\.com/repos/acme/x/git/trees/${SHA}\\?recursive=1\\.$`));
  });

  it('cancels the body reader when a read fails, and releases nothing it read whole', async () => {
    const cancel = vi.spyOn(ReadableStreamDefaultReader.prototype, 'cancel');
    try {
      installFetchMock(() => new Response(stalls('TimeoutError'), { status: 200 }));
      await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(/timed out/);
      expect(cancel).toHaveBeenCalledTimes(1);
      cancel.mockClear();
      installFetchMock((call) => {
        if (call.url.includes('api.github.com/repos/')) return new Response(JSON.stringify({ tree: [] }), { status: 200 });
        return new Response(FRONTMATTER_OK, { status: 200 });
      });
      await fetchSkillFromGithub('acme/x');
      expect(cancel).not.toHaveBeenCalled();
    } finally {
      cancel.mockRestore();
    }
  });

  it('a mid-body failure that is not a timeout says the read failed', async () => {
    const broken = new ReadableStream<Uint8Array>({ pull: (c) => c.error(new TypeError('terminated')) });
    installFetchMock(() => new Response(broken, { status: 200 }));
    await expect(fetchSkillFromGithub('acme/x')).rejects.toThrow(/^GitHub fetch failed while reading .*SKILL\.md: terminated$/);
  });
});

describe('pinning to a commit, and install limits', () => {
  const tree = (body: unknown, headers: Record<string, string> = {}) => new Response(JSON.stringify(body), { status: 200, headers });

  it('fetches every file at the resolved sha, never the moving ref', async () => {
    const calls = installFetchMock((call) => {
      if (call.url.includes('/git/trees/')) return tree({ tree: [{ path: 'references/a.md', type: 'blob' }] });
      return new Response(call.url.endsWith('SKILL.md') ? FRONTMATTER_OK : '# A', { status: 200 });
    });
    const result = await fetchSkillFromGithub('acme/kit', 'main');
    expect(result.githubSha).toBe(SHA);
    for (const call of calls.slice(1)) {
      expect(call.url).toContain(SHA);
      expect(call.url).not.toMatch(/\/main\//);
    }
  });

  it('refuses a ref that does not resolve to a commit', async () => {
    installFetchMock((call) => (call.url.includes('/commits/') ? new Response('Not Found', { status: 404 }) : new Response(FRONTMATTER_OK)), { resolveSha: false });
    await expect(fetchSkillFromGithub('acme/kit', 'nope')).rejects.toThrow(/No commit for ref "nope"/);
    installFetchMock((call) => (call.url.includes('/commits/') ? new Response('<html>', { status: 200 }) : new Response(FRONTMATTER_OK)), { resolveSha: false });
    await expect(fetchSkillFromGithub('acme/kit', 'main')).rejects.toThrow(/not a commit sha/);
  });

  it('refuses a repo with "." or ".." as a segment', async () => {
    for (const repo of ['./kit', '../kit', 'acme/..', 'acme/.']) {
      await expect(fetchSkillFromGithub(repo)).rejects.toThrow(/Invalid GitHub repo/);
    }
  });

  it('refuses a name over 64 characters and a description over 500', async () => {
    const md = (name: string, description: string) => `---\nname: ${name}\ndescription: ${description}\n---\n# X\n`;
    installFetchMock((call) => (call.url.includes('/git/trees/') ? tree({ tree: [] }) : new Response(md('n'.repeat(65), 'ok'))));
    await expect(fetchSkillFromGithub('acme/kit')).rejects.toThrow(/name is 65 characters, over the 64/);
    installFetchMock((call) => (call.url.includes('/git/trees/') ? tree({ tree: [] }) : new Response(md('kit', 'd'.repeat(501)))));
    await expect(fetchSkillFromGithub('acme/kit')).rejects.toThrow(/description is 501 characters, over the 500/);
  });

  it('refuses a truncated tree listing', async () => {
    installFetchMock((call) => (call.url.includes('/git/trees/') ? tree({ tree: [], truncated: true }) : new Response(FRONTMATTER_OK)));
    await expect(fetchSkillFromGithub('acme/kit')).rejects.toThrow(/tree listing of .* is truncated/);
  });

  it('refuses a tree listing over its byte cap before reading it', async () => {
    installFetchMock((call) =>
      call.url.includes('/git/trees/') ? tree({ tree: [] }, { 'content-length': String(INSTALL_LIMITS.treeBytes + 1) }) : new Response(FRONTMATTER_OK)
    );
    await expect(fetchSkillFromGithub('acme/kit')).rejects.toThrow(/tree listing of .* is .* bytes, over the/);
  });
});

describe('no resolve request for a sha ref, and an optional GitHub token', () => {
  const ENV = { ...process.env };
  afterEach(() => {
    process.env = { ...ENV };
  });
  const treeOr = (call: FetchCall) => (call.url.includes('/git/trees/') ? new Response(JSON.stringify({ tree: [] })) : new Response(FRONTMATTER_OK));

  it('makes no extra request when the ref is already a commit sha', async () => {
    const calls = installFetchMock(treeOr, { resolveSha: false });
    const result = await fetchSkillFromGithub('acme/kit', SHA);
    expect(calls.some((c) => c.url.includes('/commits/'))).toBe(false);
    expect(result.githubSha).toBe(SHA);
    expect(calls.map((c) => c.url)).toEqual([
      `https://raw.githubusercontent.com/acme/kit/${SHA}/SKILL.md`,
      `https://api.github.com/repos/acme/kit/git/trees/${SHA}?recursive=1`,
    ]);
  });

  it('sends GITHUB_TOKEN to the GitHub API only, never to raw file hosts', async () => {
    process.env.GITHUB_TOKEN = 'test-token-value';
    const calls = installFetchMock(treeOr);
    await fetchSkillFromGithub('acme/kit');
    for (const call of calls) {
      const auth = new Headers(call.init?.headers).get('authorization');
      if (call.url.startsWith('https://api.github.com/')) expect(auth, call.url).toBe('Bearer test-token-value');
      else expect(auth, call.url).toBeNull();
    }
  });

  it('sends no Authorization header without GITHUB_TOKEN', async () => {
    delete process.env.GITHUB_TOKEN;
    const calls = installFetchMock(treeOr);
    await fetchSkillFromGithub('acme/kit');
    for (const call of calls) expect(new Headers(call.init?.headers).get('authorization')).toBeNull();
  });

  it('is documented in .env.example', async () => {
    const { readFileSync } = await import('node:fs');
    expect(readFileSync('.env.example', 'utf8')).toMatch(/^# ?GITHUB_TOKEN=/m);
  });
});

