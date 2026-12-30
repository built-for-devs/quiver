/**
 * Cron trigger (scripts/cron-trigger.mjs)
 *
 * What it does: Calls one of Quiver's scheduled-job routes
 *   (`/api/cron/<job>`) on a running deployment, with CRON_SECRET as the bearer
 *   token, exactly as Vercel Cron does. Hosts without a built-in HTTP cron use
 *   it: the Railway cron service and any Docker host run it through
 *   scripts/run-cron.mjs (`quiver cron <job>` in the image), and the Netlify
 *   scheduled function imports it.
 *
 * What it reads from: its arguments only; callers pass the base URL and secret.
 *
 * What it produces: `{ ok, status, body, message }`. `ok` is false for an
 *   unknown job, a missing URL or secret, a network error, a non-2xx answer,
 *   or a 2xx answer whose body has an `error` (the route answers 200 with an
 *   error body for a misconfiguration so Vercel does not retry it).
 *
 * Edge cases: the job name is checked against CRON_JOBS so the script can only
 *   ever call a scheduled-job route. A timeout is reported as its own outcome
 *   (`timedOut`), because the job may still be running on the server.
 */

/** Scheduled jobs, by route name, with the schedule vercel.json gives them. */
export const CRON_JOBS = {
  'pattern-report': { schedule: '0 0 1 * *' },
};

export async function triggerCron(job, { baseUrl, secret, timeoutMs = 300_000 } = {}) {
  if (!Object.hasOwn(CRON_JOBS, job)) {
    return { ok: false, message: `Unknown job "${job}". Known jobs: ${Object.keys(CRON_JOBS).join(', ')}.` };
  }
  if (!baseUrl) {
    return { ok: false, message: 'Set QUIVER_URL (or NEXT_PUBLIC_APP_URL) to the deployment\'s public origin, for example https://quiver.example.com.' };
  }
  if (!secret) {
    return { ok: false, message: 'Set CRON_SECRET to the same value the app uses.' };
  }

  const url = new URL(`/api/cron/${job}`, baseUrl);
  try {
    const response = await fetch(url, {
      headers: { authorization: `Bearer ${secret}` },
      redirect: 'manual',
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await response.text();
    let body = null;
    try { body = JSON.parse(text); } catch { body = text.slice(0, 500); }

    if (response.status >= 300 && response.status < 400) {
      return { ok: false, status: response.status, body, message: `${url} redirected to ${response.headers.get('location')}. The deployment is older than this script, or a proxy is in the way: update the app.` };
    }
    if (!response.ok) {
      return { ok: false, status: response.status, body, message: `${url} answered ${response.status}.` };
    }
    if (body && typeof body === 'object' && 'error' in body && body.error) {
      return { ok: false, status: response.status, body, message: `${url} answered with an error: ${body.error}` };
    }
    return { ok: true, status: response.status, body, message: `${job}: done.` };
  } catch (err) {
    if (err?.name === 'TimeoutError') {
      return { ok: false, timedOut: true, message: `${url} did not answer within ${Math.round(timeoutMs / 1000)}s. The job may still be running; check the app's logs.` };
    }
    return { ok: false, message: `Could not reach ${url}: ${err?.message ?? err}` };
  }
}
