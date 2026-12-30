/**
 * Scheduled-job auth (lib/cron-auth.ts)
 *
 * What it does: The one check every route under /api/cron runs first.
 *   /api/cron is a public route (schedulers carry no session), so this is the
 *   only gate: the request must carry `Authorization: Bearer <CRON_SECRET>`.
 *
 * What it reads from: the request's Authorization header and CRON_SECRET.
 *
 * What it produces: null when the caller may run the job, else the response
 *   to send.
 *
 * Edge cases:
 *   - No CRON_SECRET, in any environment, development included: the job never
 *     runs. The answer is HTTP 200 with an error body, so Vercel Cron does not
 *     retry a misconfiguration; `quiver cron` and the Netlify function report
 *     that body as a failure. Set CRON_SECRET in .env to run a job locally.
 *   - The secret is compared in constant time.
 */

import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';

function sameSecret(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) {
    timingSafeEqual(b, b);
    return false;
  }
  return timingSafeEqual(a, b);
}

export function cronAuthFailure(
  request: Request,
  job: string,
  env: Record<string, string | undefined> = process.env,
): NextResponse | null {
  const secret = env.CRON_SECRET;
  if (!secret) {
    console.error(`[cron/${job}] CRON_SECRET is not configured; the job did not run`);
    return NextResponse.json({ error: 'CRON_SECRET is not configured' }, { status: 200 });
  }
  const header = request.headers.get('authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice('Bearer '.length) : '';
  if (!token || !sameSecret(token, secret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return null;
}
