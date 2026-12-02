/**
 * Decision idempotency keys (lib/decisions/idempotency.ts)
 *
 * What it does: Builds the key a decision is stored under when the caller
 *   gave none, from the fields that make two decisions the same one: type,
 *   question (case and spacing ignored), the artifact and content it is
 *   about, the skill and step it would carry out, and the option keys.
 *   Asking twice while the first is pending returns the first decision
 *   (lib/db/decisions.ts).
 *
 * What it reads from: nothing. Pure.
 *
 * Edge cases:
 *   - A caller's own key (the agent's `<run id>:lock-expired`) is kept as is
 *     and dedupes across every status.
 *   - The built key is prefixed `auto:`, and a caller's key may not start
 *     with `auto:` or contain `#` (`callerKeyError`), so a caller's key and
 *     a derived one (or its `<key>#<n>` generations) cannot be the same,
 *     and dedupes only against PENDING decisions (`dedupe: 'pending_only'`
 *     in lib/db/decisions.ts): a recurring decision with no artifact or
 *     content, like a weekly "Approve next week's plan?", is asked again
 *     once the last one was answered or closed.
 */

import { createHash } from 'node:crypto';

export interface DecisionKeyFields {
  type?: string;
  question: string;
  artifactId?: string;
  contentId?: string;
  options?: { key: string }[];
  action?: { skill: string; params?: Record<string, unknown> };
}

export function buildDecisionKey(fields: DecisionKeyFields): string {
  const step = fields.action?.params && typeof fields.action.params.step === 'string' ? fields.action.params.step : '';
  const parts = [
    fields.type ?? 'yes_no',
    fields.question.trim().toLowerCase().replace(/\s+/g, ' '),
    fields.artifactId ?? '',
    fields.contentId ?? '',
    fields.action?.skill ?? '',
    step,
    (fields.options ?? []).map((o) => o.key).sort().join(','),
  ];
  return `${DERIVED_KEY_PREFIX}${createHash('sha256').update(JSON.stringify(parts)).digest('hex').slice(0, 40)}`;
}

export const DERIVED_KEY_PREFIX = 'auto:';

/**
 * Why a caller-supplied idempotency key is refused, or null. `auto:` and `#`
 * are reserved for keys Quiver derives and their generations.
 */
export function callerKeyError(key: string | undefined): string | null {
  if (key === undefined) return null;
  if (key.startsWith(DERIVED_KEY_PREFIX) || key.includes('#')) {
    return `idempotency_key '${key}' is reserved: a key you pass may not start with "auto:" or contain "#", which Quiver uses for the keys it derives. Use another key, or leave it out.`;
  }
  return null;
}
