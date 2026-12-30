// Platform-agnostic waitUntil shim.
//
// Work handed to waitUntil (for example processing a research entry after the
// response is sent) must keep running once the response is gone:
// - Vercel: delegates to @vercel/functions, which keeps the function alive.
// - Netlify: Netlify's Next.js adapter (OpenNext) installs Next's request
//   context, whose waitUntil passes the promise to Netlify's own
//   context.waitUntil; it is looked up per call because it is per request
//   (opennextjs-netlify src/run/handlers/wait-until.cts). Netlify still counts
//   that work toward the function's 60-second limit.
// - Railway, Docker and any other long-running `next start` server: the
//   process outlives the response, so the promise simply keeps running.
// Errors are always logged, never thrown, so a failed background task cannot
// crash the server with an unhandled rejection.

type WaitUntilFn = (promise: Promise<unknown>) => void;

const NEXT_REQUEST_CONTEXT = Symbol.for('@next/request-context');

type NextRequestContext = { get?: () => { waitUntil?: unknown } | undefined };

function logged(promise: Promise<unknown>): Promise<unknown> {
  return promise.catch((err) => console.error('[wait-until] background task error:', err));
}

/** Next's per-request waitUntil when the host provides one (Netlify), else null. */
export function requestContextWaitUntil(): WaitUntilFn | null {
  const holder = (globalThis as Record<symbol, NextRequestContext | undefined>)[NEXT_REQUEST_CONTEXT];
  const fn = holder?.get?.()?.waitUntil;
  return typeof fn === 'function' ? (fn as WaitUntilFn) : null;
}

function makeWaitUntil(): WaitUntilFn {
  if (process.env.VERCEL) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const vercel = (require('@vercel/functions') as { waitUntil: WaitUntilFn }).waitUntil;
      return (promise) => vercel(logged(promise));
    } catch {
      // @vercel/functions unavailable despite VERCEL env — fall through
    }
  }
  return (promise) => {
    const tracked = logged(promise);
    requestContextWaitUntil()?.(tracked);
  };
}

export const waitUntil = makeWaitUntil();
