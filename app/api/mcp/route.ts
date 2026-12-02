/**
 * Remote MCP HTTP endpoint — app/api/mcp/route.ts
 *
 * Exposes all Quiver tools over the MCP Streamable HTTP transport, making
 * them accessible to Claude browser Custom Connectors and any MCP client
 * that supports HTTP (not just local stdio clients like Claude Desktop).
 *
 * Connector URL (once deployed): https://<your-domain>/api/mcp
 *
 * Reads:  All lib/db/* modules via the mcp/tools/* registration functions.
 * Produces: MCP Streamable HTTP responses for GET, POST, and DELETE.
 *
 * Edge cases:
 *   - Stateless mode: each request creates a fresh server + transport.
 *     No shared in-memory session state between requests — compatible with
 *     Vercel serverless where instances don't share memory across invocations.
 *   - Auth: set MCP_AUTH_SECRET in env for Bearer token protection. Without
 *     it the endpoint refuses every full-access request outside local
 *     development.
 *     Claude browser connectors send the token automatically once configured.
 *   - Read-only key: set MCP_READONLY_SECRET to issue a second Bearer token
 *     that sees and calls only the tools in READ_ONLY_TOOLS. Enforced twice:
 *     other tools are removed as soon as they are registered for that
 *     caller, and a tools/call for one is refused with 403 before it
 *     reaches the transport.
 *   - Timeout: maxDuration 60 s covers all read tools comfortably. Upgrade to
 *     Vercel Pro and raise maxDuration to 300 if heavy write tools time out.
 */

import { NextResponse } from 'next/server';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { safeErrorMessage } from '@/lib/utils';

// Tool registration functions live in mcp/tools/ (excluded from root tsconfig
// to keep the stdio build separate), but tsc resolves explicit imports even
// across the exclude boundary, and Next.js webpack follows the same path.
import { registerAllTools } from '@/mcp/lib/register-tools';
import { READ_ONLY_TOOLS, restrictToolRegistration, type McpRole } from '@/mcp/lib/read-only-tools';
import { timingSafeEqual } from 'node:crypto';
import { MAX_MCP_REQUEST_BYTES } from '@/lib/mcp/door-limits';
import { authThrottled, clientKey, readCappedBody, recordAuthFailure, warnShortSecretsOnce } from '@/lib/mcp/http-guard';

// Prisma requires the Node.js runtime (no Edge runtime support).
export const runtime = 'nodejs';

// Adjust to match your Vercel plan: 60 s (Hobby) or up to 300 s (Pro).
export const maxDuration = 60;

/**
 * Build a fresh McpServer. A full caller gets every Quiver tool; a read-only
 * caller gets only the tools in READ_ONLY_TOOLS.
 */
function createMcpServer(role: McpRole): McpServer {
  const server = new McpServer({ name: 'quiver', version: '1.0.0' });
  if (role === 'readonly') restrictToolRegistration(server, READ_ONLY_TOOLS);

  registerAllTools(server, role);

  return server;
}

/**
 * Returns the caller's role, or null when the request fails authentication.
 *
 * This endpoint exposes the whole tool surface, including `delete_artifact`,
 * `delete_campaign`, `delete_content`, `delete_session`, `delete_quote` and
 * `apply_context_update`. It is also in PUBLIC_ROUTES, so the session gate
 * never sees it; this function is the only thing in front of it.
 *
 * So an unset MCP_AUTH_SECRET is refused in production rather than waved
 * through. It used to return true, which meant the Deploy to Vercel path in
 * the README produced a public URL with an anonymous read, write and delete
 * API on it, and nothing said so at the moment it mattered.
 *
 * Development is unchanged: with no secret set, localhost still works, because
 * requiring one there would only teach people to paste a secret into a config
 * they are about to throw away.
 *
 * MCP_READONLY_SECRET, when set, is a second token that maps to the
 * `readonly` role. It works whether or not MCP_AUTH_SECRET is set. If the two
 * secrets are equal, the read-only one is ignored, so the token keeps full
 * access rather than silently changing meaning.
 */
function authenticate(request: Request): McpRole | null {
  const fullSecret = process.env.MCP_AUTH_SECRET;
  const readonlySecret = process.env.MCP_READONLY_SECRET;
  const token = bearerToken(request);

  if (token !== null) {
    if (fullSecret && timingSafeEqualString(token, fullSecret)) return 'full';
    if (readonlySecret && readonlySecret !== fullSecret && timingSafeEqualString(token, readonlySecret)) {
      return 'readonly';
    }
  }

  if (!fullSecret && process.env.NODE_ENV === 'development') return 'full';
  return null;
}

/** Extracts the token from `Authorization: Bearer <token>`, or null. */
function bearerToken(request: Request): string | null {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) return null;

  const spaceIdx = authHeader.indexOf(' ');
  if (spaceIdx === -1) return null;

  const scheme = authHeader.slice(0, spaceIdx);
  const token = authHeader.slice(spaceIdx + 1);
  if (scheme !== 'Bearer' || token.length === 0) return null;
  return token;
}

/** Compares two strings without leaking their contents through timing. */
function timingSafeEqualString(a: string, b: string): boolean {
  const aBuf = Buffer.from(a, 'utf8');
  const bBuf = Buffer.from(b, 'utf8');
  if (aBuf.length !== bBuf.length) {
    // Still compare, so the work does not depend on whether lengths matched.
    timingSafeEqual(aBuf, aBuf);
    return false;
  }
  return timingSafeEqual(aBuf, bBuf);
}

/**
 * For a read-only caller, finds the first tools/call in the parsed JSON-RPC
 * body (single message or batch) that names a tool outside READ_ONLY_TOOLS.
 */
function findForbiddenToolCall(body: unknown): { id: unknown; name: string } | null {
  const messages = Array.isArray(body) ? body : [body];
  for (const message of messages) {
    if (typeof message !== 'object' || message === null) continue;
    const { method, params, id } = message as { method?: unknown; params?: unknown; id?: unknown };
    if (method !== 'tools/call') continue;
    const name =
      typeof params === 'object' && params !== null ? (params as { name?: unknown }).name : undefined;
    if (typeof name !== 'string' || !READ_ONLY_TOOLS.has(name)) {
      return { id: id ?? null, name: typeof name === 'string' ? name : String(name) };
    }
  }
  return null;
}

/** A JSON-RPC error response with no id (the request could not be read). */
function rpcError(status: number, code: number, message: string): Response {
  return NextResponse.json({ jsonrpc: '2.0', id: null, error: { code, message } }, { status });
}

async function handleRequest(request: Request): Promise<Response> {
  warnShortSecretsOnce();
  // The token is checked first: a valid token is never throttled, and only
  // failures count toward the client's limit.
  const role = authenticate(request);
  if (role === null) {
    const client = clientKey(request);
    if (client !== null && authThrottled(client)) {
      return NextResponse.json(
        { error: 'Too many failed attempts', hint: 'Too many requests with a wrong token from this client. Wait a minute.' },
        { status: 429, headers: { 'Retry-After': '60' } },
      );
    }
    if (client !== null) await recordAuthFailure(client);
    return NextResponse.json(
      {
        error: 'Unauthorized',
        hint:
          process.env.MCP_AUTH_SECRET || process.env.MCP_READONLY_SECRET
            ? 'Set Authorization: Bearer <token> in your connector config.'
            : 'MCP_AUTH_SECRET is not set on this deployment. Set it, redeploy, then send it as a Bearer token.',
      },
      { status: 401 },
    );
  }

  try {
    // The body is read once, capped before anything parses it, then parsed
    // once and handed to the transport.
    let parsedBody: unknown;
    if (request.method === 'POST') {
      const read = await readCappedBody(request, MAX_MCP_REQUEST_BYTES);
      if (!read.ok) {
        return rpcError(413, -32600, `Request body over ${MAX_MCP_REQUEST_BYTES} bytes. Send less in one call.`);
      }
      try {
        parsedBody = JSON.parse(read.text);
      } catch {
        return rpcError(400, -32700, 'Parse error: the request body is not JSON.');
      }
    }

    if (role === 'readonly') {
      const forbidden = findForbiddenToolCall(parsedBody);
      if (forbidden) {
        return NextResponse.json(
          {
            jsonrpc: '2.0',
            id: forbidden.id,
            error: {
              code: -32003,
              message: `Forbidden: the read-only key cannot call ${forbidden.name}.`,
            },
          },
          { status: 403 },
        );
      }
    }

    const server = createMcpServer(role);

    // Stateless mode (sessionIdGenerator: undefined): no session ID is issued
    // and no session state is retained between requests. Required for Vercel
    // serverless where each invocation may run on a different instance.
    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });

    await server.connect(transport);
    return request.method === 'POST'
      ? await transport.handleRequest(request, { parsedBody })
      : await transport.handleRequest(request);
  } catch (err) {
    return NextResponse.json(
      { error: safeErrorMessage(err, 'Failed to process MCP request') },
      { status: 500 },
    );
  }
}

// The MCP Streamable HTTP spec uses POST for JSON-RPC messages,
// GET for optional SSE streams, and DELETE to close sessions.
export { handleRequest as GET, handleRequest as POST, handleRequest as DELETE };
