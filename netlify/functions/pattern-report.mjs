/**
 * Netlify scheduled function: monthly pattern report
 * (netlify/functions/pattern-report.mjs)
 *
 * What it does: Netlify ignores vercel.json, so this function gives Netlify
 *   deployments the same monthly job: on the schedule below it calls
 *   /api/cron/pattern-report on the site with CRON_SECRET, the way Vercel Cron
 *   does (scripts/cron-trigger.mjs).
 *
 * What it reads from: URL (the site's main address, set by Netlify at
 *   runtime), else NEXT_PUBLIC_APP_URL, and CRON_SECRET (set it in the site's environment variables with
 *   the Functions scope).
 *
 * Edge cases:
 *   - Netlify runs scheduled functions on published deploys only, in UTC, and
 *     stops them after 30 seconds
 *     (https://docs.netlify.com/build/functions/scheduled-functions/). The
 *     report itself runs in the route, under the route's own limit; when it
 *     takes longer than this function may wait, the run is logged as still in
 *     progress rather than failed.
 *   - The schedule must match vercel.json; __tests__/cron-trigger.test.ts
 *     checks it.
 */

import { triggerCron } from '../../scripts/cron-trigger.mjs';

const JOB = 'pattern-report';

export default async function handler() {
  const result = await triggerCron(JOB, {
    // URL is the site's main address; NEXT_PUBLIC_APP_URL is the fallback.
    baseUrl: process.env.URL || process.env.NEXT_PUBLIC_APP_URL,
    secret: process.env.CRON_SECRET,
    timeoutMs: 25_000,
  });
  if (result.ok) console.log(`[cron] ${result.message}`);
  else if (result.timedOut) console.warn(`[cron] ${result.message}`);
  else console.error(`[cron] ${result.message}`);
}

// A literal: Netlify reads this schedule from the source when it builds.
export const config = { schedule: '0 0 1 * *' };
