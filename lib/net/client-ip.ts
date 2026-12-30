/**
 * Client address by hosting platform (lib/net/client-ip.ts)
 *
 * What it does: Tells which supported host the server runs on and reads the
 *   client address that host's edge sets from the connection, so rate limits
 *   and the MCP failed-authentication throttle key on the real caller.
 *
 * What it reads from: the request headers and the environment variables each
 *   platform sets at runtime:
 *   - Vercel: `VERCEL`. The client is `request.ip`, else `X-Real-IP`, which
 *     Vercel sets from the connection.
 *   - Netlify: `SITE_ID` (one of the few variables Netlify functions see at
 *     runtime, https://docs.netlify.com/build/functions/environment-variables/)
 *     or `NETLIFY=true`. The client is `X-Nf-Client-Connection-Ip`, the one
 *     client-IP header Netlify commits to.
 *   - Railway: `RAILWAY_ENVIRONMENT_ID` (a Railway-provided variable). The
 *     client is `X-Real-IP`, which Railway documents as the client's remote IP
 *     (https://docs.railway.com/networking/public-networking/specs-and-limits).
 *
 * What it produces: `detectPlatform` and `platformClientIp`.
 *
 * Edge cases:
 *   - A platform header is read ONLY when the environment says the server is
 *     on that platform. Anywhere else a caller could send the header
 *     themselves, so off-platform this answers null and the caller falls back
 *     to its own rule (MCP_TRUST_PROXY_HEADERS behind your own proxy).
 *   - Railway does not formally promise that X-Real-IP cannot be forged; it is
 *     still the best signal Railway offers, and these limits are guardrails,
 *     not access control.
 */

export type HostingPlatform = 'vercel' | 'netlify' | 'railway';

type Env = Record<string, string | undefined>;

export function detectPlatform(env: Env = process.env): HostingPlatform | null {
  if (env.VERCEL) return 'vercel';
  if (env.NETLIFY === 'true' || env.SITE_ID) return 'netlify';
  if (env.RAILWAY_ENVIRONMENT_ID) return 'railway';
  return null;
}

function header(request: Request, name: string): string | null {
  const value = request.headers.get(name)?.split(',')[0]?.trim();
  return value ? value : null;
}

/** The client address the hosting platform reports, or null off-platform. */
export function platformClientIp(request: Request, env: Env = process.env): string | null {
  switch (detectPlatform(env)) {
    case 'vercel': {
      const ip = (request as Request & { ip?: unknown }).ip;
      if (typeof ip === 'string' && ip.trim()) return ip.trim();
      return header(request, 'x-real-ip');
    }
    case 'netlify':
      return header(request, 'x-nf-client-connection-ip');
    case 'railway':
      return header(request, 'x-real-ip');
    default:
      return null;
  }
}
