/**
 * MCP door-limit settings (mcp/tools/door-limits.ts)
 *
 * `get_door_limits` (on the read-only allowlist) shows the caps and their
 * defaults; `set_door_limits` (full access) changes them. The caps are
 * enforced on every tool call by `enforceDoorLimits` (lib/mcp/door-limits.ts).
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { cappedOverrides, DOOR_LIMIT_DEFAULTS, doorLimitsSchema, getDoorLimits, setDoorLimits } from '@/lib/mcp/door-limits';
import { text, error } from '../lib/response.js';

export function registerDoorLimitTools(server: McpServer) {
  server.tool(
    'get_door_limits',
    "The workspace's MCP door limits, with the defaults: get_skill calls per key per UTC day, write-tool calls per UTC day, run_started calls per UTC day, calls per key per minute, and the size cap on one call's arguments. Prompts and resource reads count only toward the per-minute cap. The limits are guardrails against a runaway client, not a security boundary.",
    {},
    async () => {
      try {
        return text(JSON.stringify({ limits: await getDoorLimits(), defaults: DOOR_LIMIT_DEFAULTS }, null, 2));
      } catch (err) {
        console.error('[quiver-mcp] get_door_limits error:', err);
        return error(err instanceof Error ? err.message : 'Failed to read the door limits');
      }
    }
  );

  server.tool(
    'set_door_limits',
    'Change the MCP door limits for this workspace. Pass only the caps to change; reset: true goes back to the defaults. max_argument_bytes: unset, the 1,000,000-byte default applies and the tools that take a long body or transcript (save_content, save_research_entry, apply_context_update and the like) take up to 4,500,000; once set (at most 4,500,000), the value is the cap for every tool, those included. Prompts and resource reads count only toward the per-minute cap.',
    {
      get_skill_per_day: z.number().int().optional(),
      writes_per_day: z.number().int().optional(),
      run_starts_per_day: z.number().int().optional(),
      calls_per_user_per_minute: z.number().int().optional(),
      max_argument_bytes: z.number().int().optional(),
      reset: z.boolean().optional(),
    },
    async ({ reset, ...values }) => {
      const parsed = doorLimitsSchema.safeParse(Object.fromEntries(Object.entries(values).filter(([, v]) => v !== undefined)));
      if (!parsed.success) return error(parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; '));
      try {
        const limits = await setDoorLimits(parsed.data, reset === true);
        // A set max_argument_bytes caps every tool's override: say which ones it lowered.
        const capped = parsed.data.max_argument_bytes !== undefined && reset !== true ? cappedOverrides(parsed.data.max_argument_bytes) : null;
        const note = capped?.length
          ? `max_argument_bytes is now the cap for every tool, so these tools' larger limits are lowered to it: ${capped.map((c) => `${c.tool} ${c.override} -> ${c.limit}`).join(', ')}. Use reset: true to restore the defaults and per-tool limits.`
          : undefined;
        return text(JSON.stringify({ limits, ...(capped ? { capped_overrides: capped } : {}), ...(note ? { note } : {}) }, null, 2));
      } catch (err) {
        console.error('[quiver-mcp] set_door_limits error:', err);
        return error(err instanceof Error ? err.message : 'Failed to set the door limits');
      }
    }
  );
}
