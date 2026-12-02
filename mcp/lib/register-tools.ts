/**
 * Every Quiver MCP tool group (mcp/lib/register-tools.ts)
 *
 * What it does: Registers every tool group on a server, in one place, so the
 * stdio server (mcp/index.ts) and the HTTP endpoint (app/api/mcp/route.ts)
 * always expose the same tools, and the tests check that exact set.
 *
 * Reads: nothing. Produces: `registerAllTools(server)`.
 *
 * Edge cases:
 *   - The HTTP endpoint narrows the server for a read-only caller
 *     (mcp/lib/read-only-tools.ts) before calling this, so the narrowing
 *     applies to every group registered here.
 */

import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { registerContextTools } from '../tools/context.js';
import { registerCampaignTools } from '../tools/campaigns.js';
import { registerArtifactTools } from '../tools/artifacts.js';
import { registerSessionTools } from '../tools/sessions.js';
import { registerPerformanceTools } from '../tools/performance.js';
import { registerWorkspaceTools } from '../tools/workspace.js';
import { registerResearchTools } from '../tools/research.js';
import { registerContentTools } from '../tools/content.js';
import { registerRubricTools } from '../tools/rubrics.js';
import { registerDecisionTools } from '../tools/decisions.js';
import { registerIntegrationTools } from '../tools/integrations.js';
import { registerAgentRunTools } from '../tools/agent-runs.js';

export function registerAllTools(server: McpServer): void {
  registerContextTools(server);
  registerCampaignTools(server);
  registerArtifactTools(server);
  registerSessionTools(server);
  registerPerformanceTools(server);
  registerWorkspaceTools(server);
  registerResearchTools(server);
  registerContentTools(server);
  registerRubricTools(server);
  registerDecisionTools(server);
  registerIntegrationTools(server);
  registerAgentRunTools(server);
}
