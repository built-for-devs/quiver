import { afterEach, describe, expect, it, vi } from 'vitest';

const KEY = Symbol.for('@next/request-context');
const globals = globalThis as Record<symbol, unknown>;

afterEach(() => {
  delete globals[KEY];
  vi.restoreAllMocks();
  vi.resetModules();
});

describe('waitUntil off Vercel', () => {
  it('hands the work to the host\'s per-request waitUntil when there is one (Netlify)', async () => {
    const hostWaitUntil = vi.fn();
    globals[KEY] = { get: () => ({ waitUntil: hostWaitUntil }) };
    const { waitUntil } = await import('@/lib/wait-until');

    waitUntil(Promise.resolve('done'));

    expect(hostWaitUntil).toHaveBeenCalledTimes(1);
    await expect(hostWaitUntil.mock.calls[0][0]).resolves.toBe('done');
  });

  it('lets the promise run on a long-running server with no request context (Railway, Docker)', async () => {
    const { waitUntil, requestContextWaitUntil } = await import('@/lib/wait-until');
    expect(requestContextWaitUntil()).toBeNull();
    let ran = false;
    waitUntil(Promise.resolve().then(() => { ran = true; }));
    await new Promise((r) => setTimeout(r, 0));
    expect(ran).toBe(true);
  });

  it('logs a failed background task instead of leaving an unhandled rejection', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { waitUntil } = await import('@/lib/wait-until');
    waitUntil(Promise.reject(new Error('boom')));
    await new Promise((r) => setTimeout(r, 0));
    expect(error).toHaveBeenCalledWith('[wait-until] background task error:', expect.any(Error));
  });
});
