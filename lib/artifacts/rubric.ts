/**
 * Rubric artifacts (lib/artifacts/rubric.ts)
 *
 * What it does: The shape, validation, selection and readable rendering of
 *   an artifact of type `rubric`: what a 0, 2, 4 and 5 look like on each
 *   dimension of one output type, the sure-yes and sure-no lines, and the
 *   high and low thresholds a scorer routes on. One per output type (and
 *   optionally per audience) per workspace. The body is stored as JSON in
 *   `Artifact.content`, so it is edited in the app like any artifact and
 *   versioned by the same artifact history.
 *
 *     {
 *       "output_type": "content-draft",          // a skill's declared output
 *       "audience": "platform-engineers",        // optional
 *       "dimensions": [{ "name", "scored", "guide": { "0", "2", "4", "5" }, "maps_to" }],
 *       "sure_yes": ["…"], "sure_no": ["…"],
 *       "high": 8, "low": 5,
 *       "shape_prompt": "…",                      // instruction for the summary paragraph
 *       "shipped": true                           // the starting rubric a skill shipped with
 *     }
 *
 * What it reads from: nothing. Pure and client-safe.
 *
 * What it produces: `parseRubric(content)` (strict, every problem listed),
 *   `serializeRubric`, `selectRubric(candidates, outputType, audience?)`
 *   (audience-specific first, then one with no audience, then any).
 *
 * Edge cases:
 *   - A body wrapped in a ```json fence is read (models write them).
 *   - `low` must be below `high`; both are scores between 0 and 100.
 *   - An unparseable stored rubric is skipped by selection, never thrown.
 */

export const RUBRIC_ARTIFACT_TYPE = 'rubric';
export const RUBRIC_GUIDE_SCORES = ['0', '2', '4', '5'] as const;
export const OUTPUT_TYPE_SLUG = /^[a-z0-9][a-z0-9_-]{0,63}$/;
export const MAX_RUBRIC_DIMENSIONS = 40;
export const MAX_RUBRIC_LINES = 50;
const MAX_TEXT = 2000;

export interface RubricDimension {
  name: string;
  scored: string;
  guide: Record<(typeof RUBRIC_GUIDE_SCORES)[number], string>;
  maps_to: string | null;
}

export interface Rubric {
  output_type: string;
  audience: string | null;
  dimensions: RubricDimension[];
  sure_yes: string[];
  sure_no: string[];
  high: number;
  low: number;
  shape_prompt: string;
  shipped: boolean;
}

export type RubricParse = { ok: true; rubric: Rubric } | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function unfence(content: string): string {
  const fenced = content.trim().match(/^```(?:json)?\s*\n([\s\S]*?)\n```$/);
  return fenced ? fenced[1] : content;
}

function textField(raw: unknown, label: string, errors: string[], required = true): string {
  if (typeof raw !== 'string' || !raw.trim()) {
    if (required) errors.push(`${label} is required text.`);
    return '';
  }
  if (raw.length > MAX_TEXT) errors.push(`${label} is over ${MAX_TEXT} characters.`);
  return raw.trim();
}

function lines(raw: unknown, label: string, errors: string[]): string[] {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw) || !raw.every((l) => typeof l === 'string')) {
    errors.push(`${label} is a list of text.`);
    return [];
  }
  const out = raw.map((l) => l.trim()).filter(Boolean);
  if (out.length > MAX_RUBRIC_LINES) errors.push(`${label} has more than ${MAX_RUBRIC_LINES} lines.`);
  return out;
}

function score(raw: unknown, label: string, errors: string[]): number {
  if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0 || raw > 100) {
    errors.push(`${label} is a number between 0 and 100.`);
    return 0;
  }
  return raw;
}

function dimension(raw: unknown, index: number, errors: string[]): RubricDimension | null {
  const at = `dimensions[${index}]`;
  if (!isRecord(raw)) {
    errors.push(`${at} is an object.`);
    return null;
  }
  const guideRaw = isRecord(raw.guide) ? raw.guide : null;
  if (!guideRaw) errors.push(`${at}.guide gives what a 0, 2, 4 and 5 look like.`);
  const guide = {} as RubricDimension['guide'];
  for (const s of RUBRIC_GUIDE_SCORES) guide[s] = textField(guideRaw?.[s], `${at}.guide.${s}`, errors);
  return {
    name: textField(raw.name, `${at}.name`, errors),
    scored: textField(raw.scored ?? raw.what, `${at}.scored`, errors),
    guide,
    maps_to: typeof raw.maps_to === 'string' && raw.maps_to.trim() ? raw.maps_to.trim() : null,
  };
}

/** Parse and validate a rubric body. Lists every problem, so one round of fixes is enough. */
export function parseRubric(content: string): RubricParse {
  let raw: unknown;
  try {
    raw = JSON.parse(unfence(content));
  } catch {
    return { ok: false, errors: ['A rubric body is JSON: output_type, dimensions, sure_yes, sure_no, high, low, shape_prompt.'] };
  }
  if (!isRecord(raw)) return { ok: false, errors: ['A rubric body is a JSON object.'] };
  const errors: string[] = [];

  const outputType = typeof raw.output_type === 'string' ? raw.output_type.trim() : '';
  if (!OUTPUT_TYPE_SLUG.test(outputType)) errors.push('output_type is a slug matching the skill output, e.g. "content-draft".');
  const audience = typeof raw.audience === 'string' && raw.audience.trim() ? raw.audience.trim().toLowerCase() : null;

  const dims = Array.isArray(raw.dimensions) ? raw.dimensions : [];
  if (dims.length === 0) errors.push('dimensions needs at least one dimension.');
  if (dims.length > MAX_RUBRIC_DIMENSIONS) errors.push(`At most ${MAX_RUBRIC_DIMENSIONS} dimensions.`);
  const dimensions = dims.map((d, i) => dimension(d, i, errors)).filter((d): d is RubricDimension => d !== null);

  const high = score(raw.high, 'high', errors);
  const low = score(raw.low, 'low', errors);
  if (errors.every((e) => !e.startsWith('high') && !e.startsWith('low')) && low >= high) {
    errors.push('low is below high.');
  }

  const rubric: Rubric = {
    output_type: outputType,
    audience,
    dimensions,
    sure_yes: lines(raw.sure_yes, 'sure_yes', errors),
    sure_no: lines(raw.sure_no, 'sure_no', errors),
    high,
    low,
    shape_prompt: textField(raw.shape_prompt, 'shape_prompt', errors),
    shipped: raw.shipped === true,
  };
  return errors.length > 0 ? { ok: false, errors } : { ok: true, rubric };
}

/** The stored body: normalized, pretty JSON. */
export function serializeRubric(rubric: Rubric): string {
  return JSON.stringify(rubric, null, 2);
}

export interface RubricCandidate {
  id: string;
  title: string;
  content: string;
  updatedAt: Date | string;
}

export interface SelectedRubric {
  artifactId: string;
  title: string;
  rubric: Rubric;
  /** How it matched: the audience asked for, a rubric for every audience, or another audience's. */
  match: 'audience' | 'general' | 'other_audience';
}

/**
 * The rubric for an output type: the audience-specific one first, then one
 * with no audience, then any other for that output type. Newest wins a tie.
 */
export function selectRubric(
  candidates: readonly RubricCandidate[],
  outputType: string,
  audience?: string | null
): SelectedRubric | null {
  const wantedType = outputType.trim().toLowerCase();
  const wantedAudience = audience?.trim().toLowerCase() || null;
  const parsed = candidates
    .map((c) => ({ c, parsed: parseRubric(c.content) }))
    .filter((x): x is { c: RubricCandidate; parsed: { ok: true; rubric: Rubric } } => x.parsed.ok)
    .filter((x) => x.parsed.rubric.output_type === wantedType)
    .sort((a, b) => new Date(b.c.updatedAt).getTime() - new Date(a.c.updatedAt).getTime());

  const pick = (match: SelectedRubric['match'], test: (r: Rubric) => boolean): SelectedRubric | null => {
    const hit = parsed.find((x) => test(x.parsed.rubric));
    return hit ? { artifactId: hit.c.id, title: hit.c.title, rubric: hit.parsed.rubric, match } : null;
  };
  return (
    (wantedAudience ? pick('audience', (r) => r.audience === wantedAudience) : null) ??
    pick('general', (r) => r.audience === null) ??
    pick('other_audience', () => true)
  );
}

export type RubricContentCheck = { ok: true; content: string } | { ok: false; message: string };

/**
 * The write-path rule for every artifact write (REST and MCP): content for a
 * `rubric` must parse, and is stored normalized; any other type passes
 * through unchanged.
 */
export function checkArtifactContent(type: string, content: string): RubricContentCheck {
  if (type !== RUBRIC_ARTIFACT_TYPE) return { ok: true, content };
  const parsed = parseRubric(content);
  if (!parsed.ok) return { ok: false, message: `Not a valid rubric: ${parsed.errors.join(' ')}` };
  return { ok: true, content: serializeRubric(parsed.rubric) };
}
