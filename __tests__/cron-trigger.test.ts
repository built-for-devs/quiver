import { afterEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
// @ts-expect-error -- plain ESM script with no type declarations
import { CRON_JOBS, triggerCron } from '../scripts/cron-trigger.mjs';

type Jobs = Record<string, { schedule: string }>;
const jobs = CRON_JOBS as Jobs;
const root = join(__dirname, '..');

afterEach(() => vi.unstubAllGlobals());

function stubFetch(status: number, body: unknown, headers: Record<string, string> = {}) {
  const fetch = vi.fn(async () => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status, headers }));
  vi.stubGlobal('fetch', fetch);
  return fetch;
}

const opts = { baseUrl: 'https://quiver.example.com', secret: 's3cret' };

describe('triggerCron', () => {
  it('calls the job route with the secret as a bearer token, like Vercel Cron', async () => {
    const fetch = stubFetch(200, { skipped: true, reason: 'not enough logs' });
    const result = await triggerCron('pattern-report', opts);
    expect(result.ok).toBe(true);
    const [url, init] = fetch.mock.calls[0] as unknown as [URL, RequestInit];
    expect(String(url)).toBe('https://quiver.example.com/api/cron/pattern-report');
    expect((init.headers as Record<string, string>).authorization).toBe('Bearer s3cret');
  });

  it('fails a 200 whose body reports an error (a misconfigured CRON_SECRET)', async () => {
    stubFetch(200, { error: 'CRON_SECRET is not configured' });
    const result = await triggerCron('pattern-report', opts);
    expect(result.ok).toBe(false);
    expect(result.message).toContain('CRON_SECRET is not configured');
  });

  it('fails a 401 and a redirect to the login page', async () => {
    stubFetch(401, { error: 'Unauthorized' });
    expect((await triggerCron('pattern-report', opts)).ok).toBe(false);
    stubFetch(307, '', { location: '/login' });
    const redirected = await triggerCron('pattern-report', opts);
    expect(redirected.ok).toBe(false);
    expect(redirected.message).toContain('/login');
  });

  it('refuses unknown jobs and missing configuration before making any request', async () => {
    const fetch = stubFetch(200, {});
    expect((await triggerCron('../../api/mcp', opts)).ok).toBe(false);
    expect((await triggerCron('pattern-report', { secret: 'x' })).message).toContain('QUIVER_URL');
    expect((await triggerCron('pattern-report', { baseUrl: opts.baseUrl })).message).toContain('CRON_SECRET');
    expect(fetch).not.toHaveBeenCalled();
  });

  it('reports a timeout as possibly still running, not as a plain failure', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw Object.assign(new Error('timed out'), { name: 'TimeoutError' }); }));
    const result = await triggerCron('pattern-report', { ...opts, timeoutMs: 10 });
    expect(result).toMatchObject({ ok: false, timedOut: true });
  });
});

describe('scheduled jobs stay in step on every host', () => {
  const vercel = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8')) as { crons: { path: string; schedule: string }[] };

  it('lists exactly the cron routes in app/api/cron, with vercel.json\'s schedules', () => {
    const routes = readdirSync(join(root, 'app/api/cron')).filter((d) => existsSync(join(root, 'app/api/cron', d, 'route.ts')));
    expect(Object.keys(jobs).sort()).toEqual(routes.sort());
    const fromVercel = Object.fromEntries(vercel.crons.map((c) => [c.path.replace('/api/cron/', ''), c.schedule]));
    expect(Object.fromEntries(Object.entries(jobs).map(([k, v]) => [k, v.schedule]))).toEqual(fromVercel);
  });

  it('gives every job a Netlify scheduled function with the same schedule', () => {
    for (const [job, { schedule }] of Object.entries(jobs)) {
      const file = join(root, 'netlify/functions', `${job}.mjs`);
      expect(existsSync(file), `netlify/functions/${job}.mjs`).toBe(true);
      expect(readFileSync(file, 'utf8')).toContain(`schedule: '${schedule}'`);
    }
  });

  it('keeps every cron route dynamic and behind the CRON_SECRET check', () => {
    for (const job of Object.keys(jobs)) {
      const source = readFileSync(join(root, 'app/api/cron', job, 'route.ts'), 'utf8');
      expect(source, `app/api/cron/${job}/route.ts`).toMatch(/export const dynamic = 'force-dynamic'/);
      // /api/cron is a public route: the secret check is the only gate.
      expect(source, `app/api/cron/${job}/route.ts`).toMatch(/cronAuthFailure\(request, '[^']+'\)/);
    }
  });
});
