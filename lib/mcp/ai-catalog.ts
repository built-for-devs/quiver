/**
 * Discovery file (lib/mcp/ai-catalog.ts)
 *
 * What it does: The body of `/.well-known/ai-catalog.json`, the Linux
 *   Foundation AI Catalog draft (specVersion 0.9, github.com/Agent-Card/ai-catalog),
 *   so an agent that lands on the domain finds the Quiver MCP endpoint
 *   without a docs page. One entry: the MCP endpoint of the host it is
 *   served on (`<origin>/api/mcp`), inlined as an MCP server card
 *   (`application/mcp-server-card+json`, `data` rather than `url`, so there
 *   is no second document to serve).
 *
 * What it reads from: the request URL only. Static otherwise; update the
 *   shape when the standard finalizes.
 *
 * What it produces: `aiCatalog(requestUrl)`, `handleAiCatalog`,
 *   `handleAiCatalogOptions`.
 *
 * Edge cases:
 *   - The deployment's own host is the publisher in the identifier.
 *   - The file names no secret: a client still needs the bearer token
 *     (MCP_AUTH_SECRET or MCP_READONLY_SECRET) to call the endpoint.
 */

export const AI_CATALOG_SPEC_VERSION = '0.9';
export const AI_CATALOG_MEDIA_TYPE = 'application/ai-catalog+json';
export const MCP_SERVER_CARD_MEDIA_TYPE = 'application/mcp-server-card+json';

/** Browser-based clients fetch discovery files cross-origin. */
export const DISCOVERY_CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
} as const;

export function aiCatalog(requestUrl: string) {
  const { hostname, origin } = new URL(requestUrl);
  const endpoint = `${origin}/api/mcp`;
  const description =
    'Quiver, the marketing context layer: product context, campaigns, artifacts, research, content and decisions, with the Artemis skill catalog (list_skills, get_skill). Send the deployment\'s bearer token.';
  return {
    specVersion: AI_CATALOG_SPEC_VERSION,
    entries: [
      {
        identifier: `urn:air:${hostname}:quiver:mcp`,
        type: MCP_SERVER_CARD_MEDIA_TYPE,
        displayName: 'Quiver',
        description,
        tags: ['marketing', 'mcp', 'artemis'],
        data: {
          name: 'quiver',
          title: 'Quiver',
          description,
          remotes: [{ type: 'streamable-http', url: endpoint }],
        },
      },
    ],
  };
}

export async function handleAiCatalog(request: Request): Promise<Response> {
  return new Response(JSON.stringify(aiCatalog(request.url), null, 2), {
    status: 200,
    headers: { 'Content-Type': AI_CATALOG_MEDIA_TYPE, 'Cache-Control': 'public, max-age=3600', ...DISCOVERY_CORS_HEADERS },
  });
}

export function handleAiCatalogOptions(): Response {
  return new Response(null, { status: 204, headers: DISCOVERY_CORS_HEADERS });
}
