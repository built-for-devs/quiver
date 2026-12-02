/**
 * GET /.well-known/ai-catalog.json: the AI Catalog discovery file listing
 * this deployment's Quiver MCP endpoint (lib/mcp/ai-catalog.ts). Public.
 */

import { handleAiCatalog, handleAiCatalogOptions } from '@/lib/mcp/ai-catalog';

export const runtime = 'nodejs';

export { handleAiCatalog as GET, handleAiCatalogOptions as OPTIONS };
