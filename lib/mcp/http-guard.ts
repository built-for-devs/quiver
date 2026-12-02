/**
 * HTTP guards for /api/mcp (lib/mcp/http-guard.ts)
 *
 * What it does: What the MCP endpoint checks before a request reaches the
 *   MCP transport:
 *   - `readCappedBody`: the request body, read once, refused when
 *     Content-Length declares more than the cap or as soon as the stream
 *     passes it, so an oversized body is never buffered whole or parsed.
 *   - `authThrottled` / `recordAuthFailure`: at most AUTH_FAILURES_PER_MINUTE
 *     failed authentications per client a minute; past that the client gets
 *     429 for the rest of the minute, whatever token it sends.
 *   - `shortSecretWarnings`: bearer secrets shorter than MIN_SECRET_CHARS,
 *     logged once per process.
 *
 * What it reads from: the request, MCP_AUTH_SECRET and MCP_READONLY_SECRET,
 *   and the in-memory counters (lib/mcp/door-counter.ts).
 *
 * Edge cases:
 *   - The client is the first X-Forwarded-For address, else X-Real-IP, else
 *     one shared bucket. Behind a proxy that does not set them, every client
 *     shares the bucket.
 *   - Counters are per process, like the door limits: a guardrail against
 *     guessing, not a guarantee.
 */

import { isFull, takeSlot } from '@/lib/mcp/door-counter';

export const AUTH_FAILURES_PER_MINUTE = 30;
export const MIN_SECRET_CHARS = 32;

export type CappedBody = { ok: true; text: string } | { ok: false; bytes: number | null };

export async function readCappedBody(request: Request, maxBytes: number): Promise<CappedBody> {
  const declared = Number(request.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > maxBytes) return { ok: false, bytes: declared };
  if (!request.body) return { ok: true, text: '' };
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => undefined);
      return { ok: false, bytes: null };
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { ok: true, text: new TextDecoder().decode(bytes) };
}

export function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function failureKey(client: string, now: number): string {
  return `auth-fail:${client}:${Math.floor(now / 60_000)}`;
}

export function authThrottled(client: string, now: number = Date.now()): boolean {
  return isFull(failureKey(client, now), AUTH_FAILURES_PER_MINUTE);
}

export async function recordAuthFailure(client: string, now: number = Date.now()): Promise<void> {
  await takeSlot(failureKey(client, now), AUTH_FAILURES_PER_MINUTE, 60);
}

/** Names of the configured bearer secrets shorter than MIN_SECRET_CHARS. */
export function shortSecretWarnings(env: Record<string, string | undefined> = process.env): string[] {
  return (['MCP_AUTH_SECRET', 'MCP_READONLY_SECRET'] as const).filter((name) => {
    const value = env[name];
    return value !== undefined && value !== '' && value.length < MIN_SECRET_CHARS;
  });
}

let warned = false;

/** Logs the short secrets once per process. */
export function warnShortSecretsOnce(): void {
  if (warned) return;
  warned = true;
  const short = shortSecretWarnings();
  if (short.length) {
    console.warn(`[quiver-mcp] ${short.join(' and ')} ${short.length === 1 ? 'is' : 'are'} shorter than ${MIN_SECRET_CHARS} characters. Use a long random secret, for example: openssl rand -base64 48`);
  }
}
