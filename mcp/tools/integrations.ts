/**
 * MCP integrations tools (mcp/tools/integrations.ts)
 *
 * The workspace's integrations config: for each category of tool (crm,
 * analytics, email, tracker, and so on) which tool the workspace uses and how
 * its fields map to the names skills use. Adapters read it with
 * `get_integrations` (on the read-only allowlist); a full-access caller
 * writes it with `set_integrations`.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { getIntegrations, IntegrationLimitError, removeIntegration, setIntegration } from '@/lib/db/integrations';
import { categoryEntry, validateIntegration } from '@/lib/integrations/config';
import { text, error } from '../lib/response.js';

export const setIntegrationsArgs = {
  category: z.string().trim().min(1).max(40).describe('Category slug, e.g. "crm", "analytics", "email", "tracker"'),
  tool: z.string().trim().min(1).max(40).optional().describe('Tool slug, e.g. "attio". Omit with remove: true.'),
  fields: z
    .record(z.string(), z.string())
    .optional()
    .describe('Field mapping: the name a skill uses → the name in this tool. Never credentials.'),
  remove: z.boolean().optional().describe('Remove this category from the config'),
};

export const setIntegrationsSchema = z.object(setIntegrationsArgs);

export function registerIntegrationTools(server: McpServer) {
  server.tool(
    'get_integrations',
    'Read the workspace integrations config: for each category (crm, analytics, email, tracker, and so on) the tool the workspace uses and the field mapping from the names skills use to the names in that tool. An adapter reads this before calling a tool.',
    {
      category: z.string().trim().min(1).max(40).optional().describe('Only this category'),
    },
    async ({ category }) => {
      try {
        const config = await getIntegrations();
        if (category) {
          const entry = categoryEntry(config, category);
          if (!entry) return text(JSON.stringify({ category, configured: false }));
          return text(JSON.stringify({ category, configured: true, ...entry }, null, 2));
        }
        return text(JSON.stringify(config, null, 2));
      } catch (err) {
        console.error('[quiver-mcp] get_integrations error:', err);
        return error(err instanceof Error ? err.message : 'Failed to read integrations');
      }
    }
  );

  server.tool(
    'set_integrations',
    'Set (or remove) one category of the workspace integrations config: the tool used for it and its field mapping. Never put credentials here: keys belong in the tool itself or the agent host.',
    setIntegrationsArgs,
    async (args) => {
      try {
        const { category, tool, fields, remove } = setIntegrationsSchema.parse(args);
        if (remove) {
          const next = await removeIntegration(category);
          return text(JSON.stringify(next, null, 2));
        }
        if (!tool) return error('Provide tool, or remove: true.');
        const checked = validateIntegration(category, tool, fields ?? {});
        if (!checked.ok) return error(checked.error);
        const next = await setIntegration(category, checked.entry);
        return text(JSON.stringify(next, null, 2));
      } catch (err) {
        if (err instanceof IntegrationLimitError) return error(err.message);
        console.error('[quiver-mcp] set_integrations error:', err);
        return error(err instanceof Error ? err.message : 'Failed to save integrations');
      }
    }
  );
}
