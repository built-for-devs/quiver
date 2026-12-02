/**
 * Tests for the MCP door limits (lib/mcp/door-limits.ts), their in-memory
 * counters (lib/mcp/door-counter.ts) and the get_door_limits /
 * set_door_limits tools (mcp/tools/door-limits.ts).
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const h = vi.hoisted(() => ({ settings: {} as Record<string, unknown> }));

vi.mock('@modelcontextprotocol/sdk/server/mcp.js', () => {
  class ResourceTemplate {}
  class MockMcpServer {
    handlers = new Map<string, (args: unknown) => unknown>();
    tool(name: string, ...rest: unknown[]) {
      this.handlers.set(name, rest[rest.length - 1] as (args: unknown) => unknown);
    }
    prompt() {}
    resource() {}
  }
  return { McpServer: MockMcpServer, ResourceTemplate };
});
vi.mock('@/lib/db/workspace-settings', () => ({
  readSetting: async (k: string) => h.settings[k],
  writeSetting: async (k: string, v: unknown) => {
    h.settings = { ...h.settings, [k]: v };
  },
}));
vi.mock('@prisma/client', () => {
  class MockPrismaClient {}
  return { PrismaClient: MockPrismaClient, Prisma: { AnyNull: null, DbNull: null, InputJsonValue: null } };
});
vi.mock('@anthropic-ai/sdk', () => {
  class MockAnthropic {}
  return { default: MockAnthropic };
});

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  argumentByteLimit,
  checkDoor,
  DOOR_LIMIT_DEFAULTS,
  enforceDoorLimits,
  readDoorLimits,
  TOOL_ARGUMENT_BYTE_OVERRIDES,
  toolDoorKind,
  UNBOUNDED_ARGUMENT_BYTES,
  WRITE_DOOR_EXEMPT_TOOLS,
} from '@/lib/mcp/door-limits';
import { doorCounterSizeForTests, resetDoorCountersForTests, takeSlot } from '@/lib/mcp/door-counter';
import { registerDoorLimitTools } from '@/mcp/tools/door-limits';
import { quiverToolNames } from '@/mcp/lib/register-tools';
import { READ_ONLY_TOOLS } from '@/mcp/lib/read-only-tools';

type Handler = (args: unknown) => Promise<{ content: { text: string }[]; isError?: boolean }>;

function tools(register: (s: McpServer) => void, actor?: string): Map<string, Handler> {
  const s = new McpServer({ name: 't', version: '0' });
  if (actor) enforceDoorLimits(s, actor);
  register(s);
  return (s as unknown as { handlers: Map<string, Handler> }).handlers;
}

async function call(map: Map<string, Handler>, tool: string, args: unknown) {
  const res = await map.get(tool)!(args);
  return { isError: res.isError === true, text: res.content[0].text };
}

const ENV = { ...process.env };

beforeEach(() => {
  resetDoorCountersForTests();
  h.settings = {};
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  process.env = { ...ENV };
});

describe('door limits', () => {
  const limits = { ...DOOR_LIMIT_DEFAULTS, get_skill_per_day: 2, writes_per_day: 3, calls_per_user_per_minute: 5, max_argument_bytes: 10_000 };
  const now = new Date('2026-12-01T10:00:00Z');
  const at = (tool: string, actor = 'u1', when = now) => checkDoor({ actor, tool, args: {}, now: when }, limits);

  it('classifies tools: get_skill, reads, exempt bookkeeping and everything else a write', () => {
    expect(toolDoorKind('get_skill')).toBe('get_skill');
    for (const t of ['get_context', 'list_skills', 'list_runs']) expect(toolDoorKind(t)).toBe('read');
    for (const t of ['save_artifact', 'create_decision', 'pause_job', 'apply_context_update']) expect(toolDoorKind(t)).toBe('write');
    expect([...WRITE_DOOR_EXEMPT_TOOLS].sort()).toEqual(['get_door_limits', 'run_finished', 'run_started', 'set_door_limits']);
    for (const t of WRITE_DOOR_EXEMPT_TOOLS) expect(toolDoorKind(t)).toBe('exempt');
  });

  it('refuses by name over the daily get_skill cap, and the refused call costs nothing', async () => {
    expect(await at('get_skill')).toBeNull();
    expect(await at('get_skill', 'u2')).toBeNull();
    expect(await at('get_skill', 'u3')).toMatchObject({ refused: 'get_skill_per_day', limit: 2 });
    expect(await at('save_artifact', 'u3')).toBeNull();
  });

  it('caps writes per UTC day, and the next day starts fresh', async () => {
    for (let i = 0; i < 3; i++) expect(await at('save_content', `u${i}`)).toBeNull();
    const refused = await at('create_decision', 'u9');
    expect(refused).toMatchObject({ refused: 'writes_per_day', limit: 3 });
    expect(refused?.message).toMatch(/set_door_limits/);
    expect(await at('create_decision', 'u9', new Date('2026-12-02T00:00:01Z'))).toBeNull();
  });

  it('never spends or refuses the write door for the door settings and run bookkeeping', async () => {
    for (let i = 0; i < 3; i++) expect(await at('save_content', `u${i}`)).toBeNull();
    for (const tool of WRITE_DOOR_EXEMPT_TOOLS) expect(await at(tool, `k-${tool}`)).toBeNull();
  });

  it('caps one key per minute, reads included', async () => {
    for (let i = 0; i < 5; i++) expect(await at('get_context', 'key:full')).toBeNull();
    expect(await at('get_context', 'key:full')).toMatchObject({ refused: 'calls_per_user_per_minute' });
    expect(await at('get_context', 'key:readonly')).toBeNull();
  });

  it('refuses oversized arguments before counting anything', async () => {
    const refusal = await checkDoor({ actor: 'u1', tool: 'create_decision', args: { question: 'x'.repeat(20_000) }, now }, limits);
    expect(refusal).toMatchObject({ refused: 'max_argument_bytes', limit: 10_000 });
  });

  it('reads settings over defaults and ignores invalid values', () => {
    expect(readDoorLimits(undefined)).toEqual(DOOR_LIMIT_DEFAULTS);
    expect(readDoorLimits({ get_skill_per_day: 5, writes_per_day: -1, other: 1 })).toEqual({ ...DOOR_LIMIT_DEFAULTS, get_skill_per_day: 5 });
  });
});

describe('argument size: a 1 MB default, raised for the tools with no cap of their own', () => {
  const defaults = { ...DOOR_LIMIT_DEFAULTS, calls_per_user_per_minute: 10_000 };
  const sized = (bytes: number) => ({ body: 'x'.repeat(bytes - Buffer.byteLength(JSON.stringify({ body: '' }))) });
  const now = new Date('2026-12-01T10:00:00Z');
  const door = (tool: string, args: unknown, l = defaults, set = false) => checkDoor({ actor: 'u1', tool, args, now }, l, { argumentBytesSet: set });

  it('defaults to 1 MB and refuses a 2 MB call to an ordinary tool', async () => {
    expect(DOOR_LIMIT_DEFAULTS.max_argument_bytes).toBe(1_000_000);
    expect(await door('create_decision', sized(2_000_000))).toMatchObject({ refused: 'max_argument_bytes', limit: 1_000_000 });
    expect(await door('create_decision', sized(1_000_000))).toBeNull();
  });

  it('lets a long body or transcript through on the tools that take one', async () => {
    for (const tool of Object.keys(TOOL_ARGUMENT_BYTE_OVERRIDES)) {
      expect(await door(tool, sized(5_000_000))).toBeNull();
      expect(argumentByteLimit(tool, defaults)).toBe(UNBOUNDED_ARGUMENT_BYTES);
    }
  });

  it('every override names a real tool', () => {
    for (const tool of Object.keys(TOOL_ARGUMENT_BYTE_OVERRIDES)) expect(quiverToolNames()).toContain(tool);
  });

  it('a set max_argument_bytes is the cap for every tool, overrides included', async () => {
    const lowered = { ...defaults, max_argument_bytes: 10_000 };
    for (const tool of ['create_decision', ...Object.keys(TOOL_ARGUMENT_BYTE_OVERRIDES)]) {
      expect(argumentByteLimit(tool, lowered, { argumentBytesSet: true })).toBe(10_000);
    }
    expect(await door('save_content', sized(20_000), lowered, true)).toMatchObject({ refused: 'max_argument_bytes', limit: 10_000 });
  });
});

describe('the server wrapper and the tools', () => {
  it('refuses before the handler runs, with the named refusal', async () => {
    h.settings = { doorLimits: { get_skill_per_day: 1 } };
    const handler = vi.fn(async () => ({ content: [{ type: 'text', text: 'ran' }] }));
    const map = tools((s) => s.tool('get_skill', 'd', {}, handler), 'key:full');
    expect((await call(map, 'get_skill', { name: 'x' })).text).toBe('ran');
    const refused = await call(map, 'get_skill', { name: 'x' });
    expect(refused.isError).toBe(true);
    expect(JSON.parse(refused.text)).toMatchObject({ refused: 'get_skill_per_day', limit: 1 });
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('at the daily write cap, set_door_limits still raises it, and the next write goes through', async () => {
    h.settings = { doorLimits: { writes_per_day: 1 } };
    const write = vi.fn(async () => ({ content: [{ type: 'text', text: 'wrote' }] }));
    const map = tools((s) => {
      registerDoorLimitTools(s);
      s.tool('create_decision', 'd', {}, write);
    }, 'key:full');
    expect((await call(map, 'create_decision', {})).text).toBe('wrote');
    expect(JSON.parse((await call(map, 'create_decision', {})).text)).toMatchObject({ refused: 'writes_per_day', limit: 1 });
    const raised = await call(map, 'set_door_limits', { writes_per_day: 5 });
    expect(JSON.parse(raised.text).limits.writes_per_day).toBe(5);
    expect((await call(map, 'create_decision', {})).text).toBe('wrote');
  });

  it('get_door_limits shows the caps; set_door_limits validates, resets, and names the overrides it caps', async () => {
    const map = tools(registerDoorLimitTools);
    expect(JSON.parse((await call(map, 'get_door_limits', {})).text).limits).toEqual(DOOR_LIMIT_DEFAULTS);
    expect((await call(map, 'set_door_limits', { max_argument_bytes: 1 })).isError).toBe(true);
    const body = JSON.parse((await call(map, 'set_door_limits', { max_argument_bytes: 2_000_000 })).text);
    expect(body.capped_overrides.map((c: { tool: string }) => c.tool).sort()).toEqual(Object.keys(TOOL_ARGUMENT_BYTE_OVERRIDES).sort());
    expect(body.note).toMatch(/max_argument_bytes is now the cap for every tool/);
    expect(JSON.parse((await call(map, 'set_door_limits', { writes_per_day: 10 })).text)).not.toHaveProperty('capped_overrides');
    expect(JSON.parse((await call(map, 'set_door_limits', { reset: true })).text).limits).toEqual(DOOR_LIMIT_DEFAULTS);
    expect(READ_ONLY_TOOLS.has('get_door_limits')).toBe(true);
    expect(READ_ONLY_TOOLS.has('set_door_limits')).toBe(false);
  });
});

describe('in-memory counters', () => {
  it('counts within a window and refuses past the limit', async () => {
    expect(await takeSlot('a', 2, 60)).toBe(true);
    expect(await takeSlot('a', 2, 60)).toBe(true);
    expect(await takeSlot('a', 2, 60)).toBe(false);
  });

  it('prunes expired windows, so per-minute keys do not pile up', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-01T10:00:00Z'));
    for (let i = 0; i < 50; i++) await takeSlot(`key:minute:${i}`, 5, 60);
    expect(doorCounterSizeForTests()).toBe(50);
    vi.setSystemTime(new Date('2026-12-01T10:05:00Z'));
    await takeSlot('key:minute:new', 5, 60);
    expect(doorCounterSizeForTests()).toBe(1);
  });

  it('says once in production that the counters are per process', async () => {
    process.env.NODE_ENV = 'production';
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await takeSlot('a', 5, 60);
    await takeSlot('b', 5, 60);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0][0])).toMatch(/door-limits.*per process/);
  });
});
