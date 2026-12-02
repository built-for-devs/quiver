/**
 * Every Quiver MCP tool group (mcp/lib/register-tools.ts)
 *
 * What it does: Registers every tool group on a server, in one place, so the
 * stdio server (mcp/index.ts) and the HTTP endpoint (app/api/mcp/route.ts)
 * always expose the same tools, and the tests check that exact set.
 *
 * Reads: nothing. Produces: `registerAllTools(server, role)` and
 * `quiverToolNames()` (every tool name a full-access caller sees, for a
 * skill's `quiver_tools`).
 *
 * Edge cases:
 *   - The HTTP endpoint narrows the server for a read-only caller
 *     (mcp/lib/read-only-tools.ts) before calling this, so the narrowing
 *     applies to every group registered here. The role is also passed to the
 *     skill tools, which list only the Quiver tools the caller can call.
 *   - `quiverToolNames` records names on a stub, so it never depends on the
 *     caller's role and never touches the database.
 *   - Every tool, prompt and resource handler registered here passes the door
 *     limits first.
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
import { registerSkillTools } from '../tools/skills.js';
import { registerDoorLimitTools } from '../tools/door-limits.js';
import { enforceDoorLimits } from '@/lib/mcp/door-limits';
import type { McpRole } from './read-only-tools.js';

const TOOL_MODULES: ((server: McpServer) => void)[] = [
  registerContextTools,
  registerCampaignTools,
  registerArtifactTools,
  registerSessionTools,
  registerPerformanceTools,
  registerWorkspaceTools,
  registerResearchTools,
  registerContentTools,
  registerRubricTools,
  registerDecisionTools,
  registerIntegrationTools,
  registerAgentRunTools,
  registerDoorLimitTools,
];

let toolNames: string[] | null = null;

/** Every tool name a full-access caller sees, sorted. */
export function quiverToolNames(): readonly string[] {
  if (toolNames) return toolNames;
  const names: string[] = [];
  const stub = {
    tool: (name: string) => names.push(name),
    prompt: () => undefined,
    resource: () => undefined,
  } as unknown as McpServer;
  for (const register of TOOL_MODULES) register(stub);
  registerSkillTools(stub, { toolNames: () => [] });
  toolNames = names.sort();
  return toolNames;
}

export function registerAllTools(server: McpServer, role: McpRole = 'full'): void {
  // Every tool, prompt and resource handler passes the MCP door limits first
  // (lib/mcp/door-limits.ts); the per-minute cap counts per key.
  enforceDoorLimits(server, `key:${role}`);
  for (const register of TOOL_MODULES) register(server);
  registerSkillTools(server, { toolNames: quiverToolNames, role });
}
