/**
 * Health Route — /api/health
 *
 * What it does: Liveness probe for container hosts. Railway's deploy
 *   healthcheck and the Docker image's HEALTHCHECK call it to learn that the
 *   Next.js server is up and answering requests.
 *
 * What it reads from: nothing. It never touches the database, Supabase or
 *   Anthropic, so a slow dependency cannot fail a deploy or restart a healthy
 *   container. Configuration problems surface on the first real request and in
 *   the server logs instead.
 *
 * What it produces: 200 `{ "status": "ok" }`, never cached.
 *
 * Edge cases: public (listed in PUBLIC_ROUTES), so it must never return
 *   anything about the deployment beyond that it is up.
 */

import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export function GET(): NextResponse {
  return NextResponse.json({ status: 'ok' }, { headers: { 'Cache-Control': 'no-store' } });
}
