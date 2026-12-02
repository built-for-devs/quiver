/**
 * Integrations config (lib/integrations/config.ts)
 *
 * What it does: The shape and validation of the workspace's integrations
 *   config: for each CATEGORY of tool (crm, analytics, email, tracker, and so on) the
 *   TOOL the workspace uses and the FIELD MAPPING from the names a skill uses
 *   to the names in that tool. Adapters read it to know which tool to call
 *   and how its fields are named.
 *
 *     { crm: { tool: 'attio', fields: { lifecycle_stage: 'stage' } } }
 *
 * What it reads from: nothing. Pure and client-safe.
 *
 * What it produces: `parseIntegrations` (lenient read), `validateIntegration`
 *   (strict, for writes), the slug rules and caps.
 *
 * Edge cases:
 *   - Reading drops malformed entries rather than throwing.
 *   - Categories and tools are slugs; mapping keys and values are short text.
 *     No credentials belong here, and a value that looks like one is refused.
 *   - Names an object already carries (`constructor`, `__proto__` and the like) are
 *     reserved: refused on write, skipped on read. Lookups go through
 *     `categoryEntry` (Object.hasOwn), and parsed maps have no prototype, so
 *     an inherited property is never read as a category or a mapping.
 */

export const INTEGRATION_SLUG = /^[a-z0-9][a-z0-9_-]{0,39}$/;
export const MAX_INTEGRATION_CATEGORIES = 30;
export const MAX_FIELD_MAPPINGS = 100;
export const MAX_MAPPING_CHARS = 200;

export interface IntegrationEntry {
  tool: string;
  fields: Record<string, string>;
}

export type IntegrationsConfig = Record<string, IntegrationEntry>;

/** Names an object already carries; never a category or a mapping key. */
const RESERVED_NAMES: ReadonlySet<string> = new Set([
  '__proto__', 'constructor', 'prototype', 'hasownproperty', 'isprototypeof',
  'propertyisenumerable', 'tolocalestring', 'tostring', 'valueof',
  '__definegetter__', '__definesetter__', '__lookupgetter__', '__lookupsetter__',
]);

export function isReservedIntegrationName(name: string): boolean {
  return RESERVED_NAMES.has(name.trim().toLowerCase());
}

/** The entry for a category, own properties only. */
export function categoryEntry(config: IntegrationsConfig, category: string): IntegrationEntry | null {
  return Object.hasOwn(config, category) ? config[category] : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** The stored config, with anything malformed left out. */
export function parseIntegrations(stored: unknown): IntegrationsConfig {
  if (!isRecord(stored)) return {};
  const out: IntegrationsConfig = Object.create(null);
  for (const [category, raw] of Object.entries(stored)) {
    if (!INTEGRATION_SLUG.test(category) || isReservedIntegrationName(category) || !isRecord(raw)) continue;
    if (typeof raw.tool !== 'string' || !INTEGRATION_SLUG.test(raw.tool)) continue;
    const fields: Record<string, string> = Object.create(null);
    if (isRecord(raw.fields)) {
      for (const [k, v] of Object.entries(raw.fields)) {
        if (typeof v === 'string' && !isReservedIntegrationName(k)) fields[k] = v;
      }
    }
    out[category] = { tool: raw.tool, fields };
  }
  return out;
}

/** Known credential prefixes: Stripe-style keys, Slack and GitHub tokens, AWS key ids, bearer headers, JWTs. */
const TOKEN_PREFIX = /^(?:(?:sk|pk|rk)_(?:live|test)_|xox[abprs][-_]|gh[pousr]_|github_pat_|AKIA[0-9A-Z]{12}|bearer\s|eyJ[A-Za-z0-9_-]+\.)/i;

/**
 * Whether a mapping value looks like a key or token rather than a field
 * name. A known credential prefix, or a long unbroken run (24+ characters,
 * no spaces or dots) that mixes upper case, lower case and digits, the way
 * generated tokens do. Field names are words joined by `_`, `-` or `.`, so
 * long ones such as `hs_latest_sequence_enrolled_date` pass.
 */
export function looksLikeSecret(value: string): boolean {
  const v = value.trim();
  if (TOKEN_PREFIX.test(v)) return true;
  if (v.length < 24 || /[\s.]/.test(v)) return false;
  return /[a-z]/.test(v) && /[A-Z]/.test(v) && /[0-9]/.test(v) && /^[A-Za-z0-9+/=_-]+$/.test(v);
}

export type IntegrationValidation = { ok: true; entry: IntegrationEntry } | { ok: false; error: string };

export function validateIntegration(category: string, tool: string, fields: Record<string, unknown>): IntegrationValidation {
  if (!INTEGRATION_SLUG.test(category)) return { ok: false, error: 'category is a lowercase slug, e.g. "crm".' };
  if (isReservedIntegrationName(category)) return { ok: false, error: `"${category}" is a reserved name; choose another category.` };
  if (!INTEGRATION_SLUG.test(tool)) return { ok: false, error: 'tool is a lowercase slug, e.g. "attio".' };
  const entries = Object.entries(fields);
  if (entries.length > MAX_FIELD_MAPPINGS) return { ok: false, error: `At most ${MAX_FIELD_MAPPINGS} field mappings per category.` };
  const out: Record<string, string> = Object.create(null);
  for (const [key, value] of entries) {
    if (!key.trim() || key.length > MAX_MAPPING_CHARS) return { ok: false, error: 'Each mapping key is 1 to 200 characters.' };
    if (isReservedIntegrationName(key)) return { ok: false, error: `"${key.slice(0, 40)}" is a reserved name; choose another mapping key.` };
    if (typeof value !== 'string' || !value.trim() || value.length > MAX_MAPPING_CHARS) {
      return { ok: false, error: `The mapping for "${key.slice(0, 40)}" must be 1 to 200 characters of text.` };
    }
    if (looksLikeSecret(value)) {
      return { ok: false, error: 'A mapping looks like a key or token. Credentials never go in the integrations config.' };
    }
    out[key.trim()] = value.trim();
  }
  return { ok: true, entry: { tool, fields: out } };
}
