/**
 * Door counters (lib/mcp/door-counter.ts)
 *
 * What it does: Fixed-window counters for the MCP door limits
 *   (lib/mcp/door-limits.ts): one call takes a slot when the window still has
 *   one, and a refused call takes nothing. The counters live in this
 *   process's memory, like the public content rate limiter (lib/rate-limit.ts).
 *
 * What it reads from: nothing.
 *
 * What it produces: `takeSlot(key, limit, windowSec)`, true when allowed;
 *   `releaseSlot(key)`;
 *   `resetDoorCountersForTests()`, `doorCounterSizeForTests()`.
 *
 * Edge cases:
 *   - Each process has its own counters: the stdio server one set, and each
 *     serverless instance behind /api/mcp its own. The caps hold per process,
 *     so they bound a runaway client but are not an exact workspace total.
 *     That is said once per process in production.
 *   - The window starts at its first call. Expired windows are swept at most
 *     once per SWEEP_INTERVAL_MS, so per-minute keys never pile up.
 */

const SWEEP_INTERVAL_MS = 60_000;

let warned = false;
let lastSweep = 0;
const memory = new Map<string, { count: number; resetAt: number }>();

function warnOnce(): void {
  if (warned || process.env.NODE_ENV !== 'production') return;
  warned = true;
  console.warn('[door-limits] MCP door limits are counted per process: each server process (and each serverless instance) enforces its own caps.');
}

function sweepExpired(now: number): void {
  if (now - lastSweep < SWEEP_INTERVAL_MS) return;
  lastSweep = now;
  memory.forEach((entry, key) => {
    if (entry.resetAt <= now) memory.delete(key);
  });
}

export async function takeSlot(key: string, limit: number, windowSec: number): Promise<boolean> {
  if (limit <= 0) return false;
  warnOnce();
  const now = Date.now();
  sweepExpired(now);
  const entry = memory.get(key);
  if (!entry || entry.resetAt <= now) {
    memory.set(key, { count: 1, resetAt: now + windowSec * 1000 });
    return true;
  }
  if (entry.count >= limit) return false;
  memory.set(key, { ...entry, count: entry.count + 1 });
  return true;
}

/** Whether the window for `key` already holds `limit` slots. Takes nothing. */
export function isFull(key: string, limit: number): boolean {
  const entry = memory.get(key);
  return entry !== undefined && entry.resetAt > Date.now() && entry.count >= limit;
}

/** Give back a slot taken in the current window (a call refused by a later door). */
export async function releaseSlot(key: string): Promise<void> {
  const entry = memory.get(key);
  if (entry && entry.count > 0) memory.set(key, { ...entry, count: entry.count - 1 });
}

export function resetDoorCountersForTests(): void {
  memory.clear();
  warned = false;
  lastSweep = 0;
}

export function doorCounterSizeForTests(): number {
  return memory.size;
}
