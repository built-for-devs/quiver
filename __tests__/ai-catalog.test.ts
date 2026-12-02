/**
 * Tests for the discovery file /.well-known/ai-catalog.json
 * (lib/mcp/ai-catalog.ts): the AI Catalog draft (specVersion 0.9) with one
 * entry, this deployment's MCP endpoint, as an inline MCP server card.
 */

import { describe, it, expect, afterEach, beforeEach, afterAll } from 'vitest';
import { aiCatalog, handleAiCatalog, AI_CATALOG_MEDIA_TYPE, MCP_SERVER_CARD_MEDIA_TYPE } from '@/lib/mcp/ai-catalog';
import { GET, OPTIONS } from '@/app/.well-known/ai-catalog.json/route';
import { matchesRoute, PUBLIC_ROUTES } from '@/lib/middleware-routing';

// These tests derive the origin from the request, so they run with no
// configured base URL, whatever the environment sets (CI sets one).
const configuredAppUrl = process.env.NEXT_PUBLIC_APP_URL;
beforeEach(() => {
  delete process.env.NEXT_PUBLIC_APP_URL;
});
afterAll(() => {
  if (configuredAppUrl === undefined) delete process.env.NEXT_PUBLIC_APP_URL;
  else process.env.NEXT_PUBLIC_APP_URL = configuredAppUrl;
});

describe('aiCatalog', () => {
  it('lists the MCP endpoint of the host it is served on as the one entry', () => {
    const doc = aiCatalog('https://quiver.example.org/.well-known/ai-catalog.json');
    expect(doc.specVersion).toBe('0.9');
    expect(doc.entries).toHaveLength(1);
    const [entry] = doc.entries;
    expect(entry).toMatchObject({
      identifier: 'urn:air:quiver.example.org:quiver:mcp',
      type: MCP_SERVER_CARD_MEDIA_TYPE,
      displayName: 'Quiver',
    });
    expect(entry.data.remotes).toEqual([{ type: 'streamable-http', url: 'https://quiver.example.org/api/mcp' }]);
    expect(entry.description).toMatch(/bearer token/);
    expect(entry.description).toMatch(/list_skills, get_skill/);
    expect(entry).not.toHaveProperty('url');
  });

  it('keeps a port and ignores the query', () => {
    const doc = aiCatalog('http://localhost:3000/.well-known/ai-catalog.json?x=1');
    expect(doc.entries[0].data.remotes[0].url).toBe('http://localhost:3000/api/mcp');
    expect(doc.entries[0].identifier).toBe('urn:air:localhost:quiver:mcp');
  });
});

describe('the configured base URL', () => {
  afterEach(() => {
    delete process.env.NEXT_PUBLIC_APP_URL;
  });

  it('uses NEXT_PUBLIC_APP_URL when set, whatever Host the request carries', () => {
    process.env.NEXT_PUBLIC_APP_URL = 'https://quiver.example.org/';
    const doc = aiCatalog('https://attacker.example/.well-known/ai-catalog.json');
    expect(doc.entries[0].data.remotes[0].url).toBe('https://quiver.example.org/api/mcp');
    expect(doc.entries[0].identifier).toBe('urn:air:quiver.example.org:quiver:mcp');
  });

  it('falls back to the request origin and says the response varies by Host', async () => {
    const res = await GET(new Request('https://quiver.example.org/.well-known/ai-catalog.json'));
    expect(res.headers.get('vary')).toMatch(/Host/);
    process.env.NEXT_PUBLIC_APP_URL = 'https://quiver.example.org';
    const fixed = await GET(new Request('https://quiver.example.org/.well-known/ai-catalog.json'));
    expect(fixed.headers.get('vary')).toBeNull();
  });

  it('ignores a base URL that is not http(s)', () => {
    process.env.NEXT_PUBLIC_APP_URL = 'javascript:alert(1)';
    expect(aiCatalog('https://quiver.example.org/x').entries[0].data.remotes[0].url).toBe('https://quiver.example.org/api/mcp');
  });
});

describe('the route', () => {
  it('answers GET with the catalog media type, CORS and a cache header', async () => {
    const res = await GET(new Request('https://quiver.example.org/.well-known/ai-catalog.json'));
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toBe(AI_CATALOG_MEDIA_TYPE);
    expect(res.headers.get('access-control-allow-origin')).toBe('*');
    expect(res.headers.get('cache-control')).toContain('max-age');
    expect((await res.json()).entries[0].data.remotes[0].url).toBe('https://quiver.example.org/api/mcp');
    expect(handleAiCatalog).toBe(GET);
  });

  it('answers a CORS preflight', async () => {
    expect((await OPTIONS()).status).toBe(204);
  });

  it('is public: the session gate never redirects it to sign-in', () => {
    expect(PUBLIC_ROUTES.some((route) => matchesRoute('/.well-known/ai-catalog.json', route))).toBe(true);
  });
});
