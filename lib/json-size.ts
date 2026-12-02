/**
 * Serialized-size caps (lib/json-size.ts)
 *
 * What it does: One measure for the free-form JSON an agent can write
 *   (decision `action.params`, a run's `summary` and its `produced` list). Field-level `.max()` bounds do not bound a
 *   `passthrough` object or a `z.unknown()` record, so these are measured
 *   after parsing as UTF-8 bytes of `JSON.stringify`.
 *
 * What it reads from: nothing. Pure.
 */

/** Cap on one agent-writable JSON value: 16 KB serialized. */
export const MAX_AGENT_JSON_BYTES = 16 * 1024;

/** UTF-8 byte length of `JSON.stringify(value)`; 0 for undefined. */
export function jsonByteLength(value: unknown): number {
  const serialized = JSON.stringify(value);
  return serialized === undefined ? 0 : new TextEncoder().encode(serialized).length;
}

export function withinJsonCap(value: unknown, maxBytes: number = MAX_AGENT_JSON_BYTES): boolean {
  return jsonByteLength(value) <= maxBytes;
}
