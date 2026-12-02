#!/usr/bin/env node

/**
 * Quiver MCP Server — mcp/index.ts
 *
 * Model Context Protocol server that exposes all Quiver functionality as tools.
 * Allows any MCP-compatible AI client (Claude Desktop, Cursor, Windsurf, etc.)
 * to interact with Quiver's data directly without opening the UI.
 *
 * Transport: stdio (standard for local MCP servers)
 * DB access: Imports from lib/db/ — same Prisma client, same schema
 * Auth: DATABASE_URL environment variable (same as main app)
 */

// First: sets QUIVER_SKILLS_DIR before the skill catalog module reads it.
import { catalogStartupError } from './lib/stdio-skills-dir.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

import { registerAllTools } from './lib/register-tools.js';

const catalogError = catalogStartupError(process.env.QUIVER_SKILLS_DIR ?? '');
if (catalogError) {
  console.error(catalogError);
  process.exit(1);
}

const server = new McpServer({
  name: 'quiver',
  version: '1.0.0',
});

// Register all tool groups
registerAllTools(server);

// Start stdio transport
const transport = new StdioServerTransport();
try {
  await server.connect(transport);
} catch (err) {
  console.error('[quiver-mcp] Failed to connect transport:', err);
  process.exit(1);
}
