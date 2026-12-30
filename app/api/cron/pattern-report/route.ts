/**
 * Cron Route — /api/cron/pattern-report
 *
 * What it does: Scheduled handler that triggers monthly pattern report
 *   generation. Invoked at 00:00 UTC on the first of each month (0 0 1 * *) by
 *   Vercel Cron (vercel.json), the Netlify scheduled function
 *   (netlify/functions/pattern-report.mjs) or `quiver cron pattern-report`
 *   (Railway, Docker; scripts/run-cron.mjs).
 *
 * Auth: lib/cron-auth.ts. The caller sends CRON_SECRET as a Bearer token in
 *   the Authorization header; a missing or wrong token gets 401. Without
 *   CRON_SECRET the job never runs, in any environment.
 *
 * What it produces: Calls generatePatternReport(), which creates an Artifact
 *   (type: 'other') if sufficient PerformanceLog data exists.
 *
 * Edge cases:
 *   - Fewer than 5 logs: returns 200 with { skipped: true, reason }
 *   - AI error: returns 200 with { skipped: false, error } — not a 500,
 *     since Vercel cron retries on 5xx responses
 *   - Unexpected throw: returns 500 with { error: message }
 */

import { NextResponse } from 'next/server';
import { generatePatternReport } from '@/lib/ai/pattern-report';
import { createNotificationsForAllMembers } from '@/lib/db/notifications';
import { cronAuthFailure } from '@/lib/cron-auth';

// Never prerender: built without CRON_SECRET (Docker, a Netlify build without
// it), Next would otherwise bake the "not configured" answer into a static
// file and serve it forever, so the job would never run.
export const dynamic = 'force-dynamic';

export async function GET(request: Request): Promise<NextResponse> {
  const denied = cronAuthFailure(request, 'pattern-report');
  if (denied) return denied;

  // -------------------------------------------------------------------------
  // Run report generation
  // -------------------------------------------------------------------------
  try {
    const result = await generatePatternReport();

    // Fan-out in-app notification only when a report was actually created
    if (!('skipped' in result) && !('error' in result)) {
      const monthLabel = new Intl.DateTimeFormat('en-US', {
        month: 'long',
        year: 'numeric',
      }).format(new Date());
      await createNotificationsForAllMembers({
        type: 'pattern_report',
        title: `Pattern Report — ${monthLabel}`,
        body: 'Your monthly marketing pattern report is ready. Review insights and context proposals.',
        linkUrl: '/artifacts',
      }).catch((err) => {
        // Non-fatal — log but don't fail the cron run
        console.error('[cron/pattern-report] Failed to create notifications:', err);
      });
    }

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[cron/pattern-report] Unexpected error:', err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
