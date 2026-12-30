import { describe, expect, it, vi } from 'vitest';
import { cronAuthFailure } from '@/lib/cron-auth';

function req(authorization?: string): Request {
  return new Request('https://quiver.example.com/api/cron/pattern-report', {
    headers: authorization ? { authorization } : {},
  });
}

describe('cronAuthFailure', () => {
  it('lets the right bearer token through', () => {
    expect(cronAuthFailure(req('Bearer s3cret'), 'job', { CRON_SECRET: 's3cret' })).toBeNull();
  });

  it('refuses a missing, wrong, differently sized or non-Bearer token with 401', () => {
    const env = { CRON_SECRET: 's3cret' };
    for (const header of [undefined, 'Bearer nope!!', 'Bearer s3cre', 'Bearer s3cret2', 's3cret', 'Basic s3cret', 'Bearer ']) {
      expect(cronAuthFailure(req(header), 'job', env)?.status, String(header)).toBe(401);
    }
  });

  it('never runs a job without CRON_SECRET, in development too', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    for (const NODE_ENV of ['development', 'production', 'test']) {
      const res = cronAuthFailure(req(), 'job', { NODE_ENV });
      expect(res?.status).toBe(200);
      expect(await res?.json()).toEqual({ error: 'CRON_SECRET is not configured' });
    }
  });
});
