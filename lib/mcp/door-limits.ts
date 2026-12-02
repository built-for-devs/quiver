/**
 * Door limits (lib/mcp/door-limits.ts)
 *
 * What it does: The caps every MCP tool call passes before its handler
 *   runs, so a runaway client costs nothing past them:
 *
 *     get_skill_per_day          get_skill calls per UTC day
 *     writes_per_day             write-tool calls per UTC day
 *     calls_per_user_per_minute  tool calls per key per minute (the full key,
 *                                the read-only key and the stdio server each
 *                                count separately)
 *     max_argument_bytes         UTF-8 bytes of one call's JSON arguments
 *                                (1 MB by default; the tools that take a long
 *                                body or transcript have no cap of their own
 *                                unless the workspace sets one)
 *
 *   Over a cap the call is refused by name (`refused: <door>`) with the
 *   limit, and the handler never runs. The values are the `doorLimits`
 *   workspace setting, each falling back to its default.
 *
 * What it reads from: the workspace settings (lib/db/workspace-settings.ts)
 *   and the counters (lib/mcp/door-counter.ts).
 *
 * What it produces: `DOOR_LIMIT_DEFAULTS`, `doorLimitsSchema`,
 *   `readDoorLimits`, `readDoorSettingFlags`, `getDoorLimits`,
 *   `getDoorSettings`, `setDoorLimits` (the ONE writer of the key),
 *   `argumentByteLimit`, `cappedOverrides`, `toolDoorKind`, `checkDoor`,
 *   `enforceDoorLimits(server, actor)`.
 *
 * Edge cases:
 *   - A read tool (get_*, list_*) counts only towards the per-minute cap;
 *     get_skill has its own daily cap and is not a write. Nor are the
 *     WRITE_DOOR_EXEMPT_TOOLS (set_door_limits, get_door_limits, run_started,
 *     run_finished): reaching the write cap must not stop anyone raising
 *     it, or a run from closing.
 *   - The day is the UTC day; the window key carries the date, so it rolls
 *     over at midnight UTC.
 *   - A stored value that is not valid reads as the default.
 */

import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { readSetting, writeSetting } from '@/lib/db/workspace-settings';
import { takeSlot } from '@/lib/mcp/door-counter';

export const DOOR_LIMITS_KEY = 'doorLimits';

export const DOOR_LIMIT_DEFAULTS = {
  get_skill_per_day: 300,
  writes_per_day: 2000,
  calls_per_user_per_minute: 60,
  max_argument_bytes: 1_000_000,
} as const;

/** The largest max_argument_bytes the setting accepts, and the cap of a tool with none of its own. */
export const UNBOUNDED_ARGUMENT_BYTES = 100_000_000;

/**
 * Tools that take a body, a transcript or whole context fields with no cap
 * of their own, so the 1 MB default would refuse calls they always took.
 * They apply only while the workspace has not set `max_argument_bytes`;
 * once set, that value is the cap for every tool, these included.
 */
export const TOOL_ARGUMENT_BYTE_OVERRIDES: Readonly<Record<string, number>> = {
  save_content: UNBOUNDED_ARGUMENT_BYTES,
  update_content: UNBOUNDED_ARGUMENT_BYTES,
  save_research_entry: UNBOUNDED_ARGUMENT_BYTES,
  update_research_entry: UNBOUNDED_ARGUMENT_BYTES,
  apply_context_update: UNBOUNDED_ARGUMENT_BYTES,
  propose_context_update: UNBOUNDED_ARGUMENT_BYTES,
};

/** The overrides a set `max_argument_bytes` lowers, so set_door_limits can say so. */
export function cappedOverrides(maxArgumentBytes: number): { tool: string; override: number; limit: number }[] {
  return Object.entries(TOOL_ARGUMENT_BYTE_OVERRIDES)
    .filter(([, override]) => override > maxArgumentBytes)
    .map(([tool, override]) => ({ tool, override, limit: maxArgumentBytes }));
}

/** Whether the workspace set a door itself, as opposed to reading its default. */
export interface DoorSettingFlags {
  argumentBytesSet?: boolean;
}

export type DoorLimits = { -readonly [K in keyof typeof DOOR_LIMIT_DEFAULTS]: number };
export type DoorName = keyof DoorLimits;

/** The argument cap for one call: a set value for every tool; unset, the default raised by the tool's override. */
export function argumentByteLimit(tool: string, limits: DoorLimits, flags: DoorSettingFlags = {}): number {
  if (flags.argumentBytesSet) return limits.max_argument_bytes;
  return Math.max(limits.max_argument_bytes, TOOL_ARGUMENT_BYTE_OVERRIDES[tool] ?? 0);
}

export const doorLimitsSchema = z
  .object({
    get_skill_per_day: z.number().int().min(1).max(100_000),
    writes_per_day: z.number().int().min(1).max(1_000_000),
    calls_per_user_per_minute: z.number().int().min(1).max(10_000),
    max_argument_bytes: z.number().int().min(10_000).max(UNBOUNDED_ARGUMENT_BYTES),
  })
  .partial()
  .strict();

/** Stored settings over the defaults; anything invalid reads as its default. */
export function readDoorLimits(stored: unknown): DoorLimits {
  const out: DoorLimits = { ...DOOR_LIMIT_DEFAULTS };
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return out;
  const shape = doorLimitsSchema.shape;
  for (const key of Object.keys(DOOR_LIMIT_DEFAULTS) as (keyof DoorLimits)[]) {
    const parsed = shape[key].safeParse((stored as Record<string, unknown>)[key]);
    if (parsed.success && parsed.data !== undefined) out[key] = parsed.data;
  }
  return out;
}

/** Which doors the stored settings set to a valid value of their own. */
export function readDoorSettingFlags(stored: unknown): DoorSettingFlags {
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return { argumentBytesSet: false };
  const value = (stored as Record<string, unknown>).max_argument_bytes;
  return { argumentBytesSet: value !== undefined && doorLimitsSchema.shape.max_argument_bytes.safeParse(value).success };
}

export async function getDoorLimits(): Promise<DoorLimits> {
  return readDoorLimits(await readSetting(DOOR_LIMITS_KEY));
}

/** The limits and which of them the workspace set, read once per call. */
export async function getDoorSettings(): Promise<{ limits: DoorLimits; flags: DoorSettingFlags }> {
  const stored = await readSetting(DOOR_LIMITS_KEY);
  return { limits: readDoorLimits(stored), flags: readDoorSettingFlags(stored) };
}

/** Merge new values over the stored ones; `reset: true` goes back to the defaults. */
export async function setDoorLimits(values: z.infer<typeof doorLimitsSchema>, reset = false): Promise<DoorLimits> {
  const current = reset ? {} : ((await readSetting(DOOR_LIMITS_KEY)) as Record<string, unknown> | undefined) ?? {};
  const next = { ...current, ...values };
  await writeSetting(DOOR_LIMITS_KEY, Object.keys(next).length ? next : undefined);
  return readDoorLimits(next);
}

/** Never counted or refused by the daily write door; still under the per-minute and size caps. */
export const WRITE_DOOR_EXEMPT_TOOLS: ReadonlySet<string> = new Set(['set_door_limits', 'get_door_limits', 'run_started', 'run_finished']);

export function toolDoorKind(tool: string): 'get_skill' | 'read' | 'exempt' | 'write' {
  if (tool === 'get_skill') return 'get_skill';
  if (WRITE_DOOR_EXEMPT_TOOLS.has(tool)) return 'exempt';
  if (tool.startsWith('get_') || tool.startsWith('list_')) return 'read';
  return 'write';
}

export interface DoorRefusal {
  refused: DoorName;
  limit: number;
  message: string;
}

function utcDay(now: Date): string {
  return now.toISOString().slice(0, 10);
}

function argumentBytes(args: unknown): number {
  try {
    return Buffer.byteLength(JSON.stringify(args ?? {}), 'utf8');
  } catch {
    return Number.POSITIVE_INFINITY;
  }
}

/** Null when the call may go through (and its slots are taken), else the refusal. */
export async function checkDoor(
  input: { actor: string; tool: string; args: unknown; now?: Date },
  limits: DoorLimits,
  flags: DoorSettingFlags = {}
): Promise<DoorRefusal | null> {
  const now = input.now ?? new Date();
  const bytes = argumentBytes(input.args);
  const byteLimit = argumentByteLimit(input.tool, limits, flags);
  if (bytes > byteLimit) {
    return {
      refused: 'max_argument_bytes',
      limit: byteLimit,
      message: `The arguments are ${bytes} bytes, over the ${byteLimit}-byte cap per call for ${input.tool}. Send less in one call.`,
    };
  }
  const minute = Math.floor(now.getTime() / 60_000);
  if (!(await takeSlot(`${input.actor}:minute:${minute}`, limits.calls_per_user_per_minute, 60))) {
    return {
      refused: 'calls_per_user_per_minute',
      limit: limits.calls_per_user_per_minute,
      message: `Over ${limits.calls_per_user_per_minute} tool calls a minute for this key. Wait a minute and continue.`,
    };
  }
  const kind = toolDoorKind(input.tool);
  if (kind === 'read' || kind === 'exempt') return null;
  const door: DoorName = kind === 'get_skill' ? 'get_skill_per_day' : 'writes_per_day';
  const limit = limits[door];
  if (!(await takeSlot(`${door}:${utcDay(now)}`, limit, 26 * 60 * 60))) {
    const what = kind === 'get_skill' ? 'get_skill calls' : 'writes';
    return {
      refused: door,
      limit,
      message: `This workspace reached its ${limit} ${what} for today (UTC). Raise it with set_door_limits; it resets at midnight UTC.`,
    };
  }
  return null;
}

type ToolHandler = (...args: unknown[]) => unknown;

/** Wrap `server.tool` so every handler passes the door first. `actor` names the key for the per-minute cap. */
export function enforceDoorLimits(server: McpServer, actor: string): McpServer {
  const target = server as unknown as { tool: ToolHandler };
  const register = target.tool.bind(server) as ToolHandler;
  target.tool = (...args: unknown[]) => {
    const name = String(args[0]);
    const last = args.length - 1;
    const handler = args[last];
    if (typeof handler === 'function') {
      args[last] = async (...callArgs: unknown[]) => {
        const { limits, flags } = await getDoorSettings();
        const refusal = await checkDoor({ actor, tool: name, args: callArgs[0] }, limits, flags);
        if (refusal) return { content: [{ type: 'text' as const, text: JSON.stringify(refusal) }], isError: true };
        return (handler as ToolHandler)(...callArgs);
      };
    }
    return register(...args);
  };
  return server;
}
