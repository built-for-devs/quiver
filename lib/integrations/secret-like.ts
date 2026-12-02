/**
 * Secret-like values (lib/integrations/secret-like.ts)
 *
 * What it does: Decides whether an integrations mapping value looks like a
 *   key or token, which never belongs in the integrations config. Field names
 *   can be long and can mix cases and digits (`hs_latest_sequence_enrolled_date`,
 *   `LeadScoreVersion2ForEnterpriseAccounts`, `address1line2street3unit4city5`),
 *   so length and character classes alone are not the test. The test is
 *   whether the value reads as WORDS.
 *
 * What it produces: `looksLikeSecret`, `wordyShare` and `commonPairShare`.
 *
 * What it reads from: lib/integrations/secret-formats.ts for the known
 *   formats (prefixes, bearer headers, PEM blocks, URL credentials, hook
 *   URLs, UUIDs, Stripe ids and placeholders). Pure and client-safe.
 *
 * Edge cases:
 *   - Accents are removed and anything outside ASCII is a separator, so
 *     non-Latin text (Cyrillic, Greek, Arabic, CJK, Thai) is never judged.
 *   - A URL is cut into its path segments, query keys and values and
 *     fragment, each judged as a bare piece; the host is left out, and a
 *     segment of digits only is a record id.
 *   - Any other value is cut into pieces at whitespace and at the characters
 *     that join a key to its surroundings (`=`, `?`, `&`, `:`, `,`, `;`,
 *     quotes, brackets). `/` and `+` stay inside a piece: they are base64
 *     characters (an AWS secret access key has `/` in it).
 *   - Each piece is cut again into runs at `.`, `_`, `-`, `/` and `+`. Base64
 *     with `/` or `+`, and base64url with `-` or `_` that mixes cases and
 *     digits, is also judged whole, so a short key is not cut into runs too
 *     short to judge. A HubSpot `hs_` or Salesforce `__c` field is judged on
 *     its body like any other value.
 *   - Length floor: hex with letters and digits is judged from 16 characters;
 *     every other run from 20, because shorter field names and random strings
 *     cannot be told apart.
 *   - A mixed-case run is judged on its camelCase segments and letter pairs:
 *     random letters use rare pairs (`qx`, `zk`) far more often than words. A
 *     run in one case is judged on its letter pairs and vowels.
 *   - Read as words: quarters, versions and sales abbreviations (`Q3`, `v2`,
 *     `FY`, `ARR`, `Id`); upper-case runs of known acronyms (`SQLMQLSALPQL`);
 *     consonant clusters that spell one sound (`sch`, `ng`), so German
 *     compounds pass; a Stripe id after a word prefix (`stripe_price_…`).
 *   - Known in its limits: a random key that happens to read as words, or a
 *     field name made of many one- and two-letter parts, is misjudged. A
 *     low-entropy password (`Summer2024`, `correcthorsebattery`) cannot be told
 *     apart from words, so it passes; this check catches generated keys and
 *     known formats, not chosen passwords.
 */

import { EMBEDDED_STRIPE_ID, hasTokenPrefix, isPlaceholder, isStripeObjectId, knownSecretFormat } from './secret-formats';

/** Pieces are cut here; `/` and `+` stay inside a piece, as in base64 keys. */
const PIECE_SEPARATORS = /[\s=?&:,;"'()<>[\]{}]+/;
/** Runs are cut here, inside a piece. */
const RUN_SEPARATORS = /[._/+-]+/;
/** A run shorter than this is too short to judge. */
const MIN_JUDGED_RUN = 20;
/** A judged run is a credential when less than this share of it reads as words. */
const MIN_WORDY_SHARE = 0.7;
/** A judged run is a credential when it breaks into this many one- and two-letter segments. */
const MAX_SHORT_SEGMENTS = 4;
/** A whole piece in base64 or base64url characters, 32 or more long. */
const BASE64ISH = /^[A-Za-z0-9+/_-]{32,}$/;
/** A hex run of 16 or more (with letters and digits, checked where it is used). */
const HEX = /^[0-9a-f]{16,}$/i;
/** Hex keys are judged from this length; every other shape from MIN_JUDGED_RUN. */
const MIN_HEX_RUN = 16;

/**
 * The 200 most common letter pairs in English words, plus 26 common in
 * Germanic compounds. Field names, even in other Latin-script languages, are
 * mostly made of these; random letters are not.
 */
const COMMON_LETTER_PAIRS: ReadonlySet<string> = new Set(
  [
    'ab ac ad ae ag ai al am an ap ar as at au ba be bi bl bo br bu ca ce ch ci',
    'ck cl co cr ct cu cy da de di do dr ea ec ed ee ef eg ei el em en eo ep er',
    'es et eu ex fe fi fl fo fu ga ge gi gl go gr gu ha he hi ho hr hy ia ib ic',
    'id ie if ig il im in io ip ir is it iv iz ke ki la le li ll lo lt lu ly ma',
    'mb me mi mo mp mu my na nc nd ne ng ni nn no ns nt oa ob oc od og oi ol om',
    'on oo op or os ot ou ov ow pa pe ph pi pl po pr pt pu qu ra rc rd re ri rm',
    'rn ro rp rr rs rt ru ry sa sc se sh si sl sm so sp ss st su ta te th ti to',
    'tr tt tu ty ua ub uc ud ui ul um un up ur us ut va ve vi wa wi yl yp ys ze',
    // Pairs common in German, Dutch and Nordic compound words (`…ungs…`, `zu…`, `…tz…`).
    'ah eb fr ft gs hl hn ka kt ku mm ms nk nu rl sb sf sw sz ts tz ue uf we za zu',
  ].join(' ').split(' '),
);
/** A mixed-case run is random when less than this share of its letter pairs is common. */
const MIN_COMMON_PAIR_SHARE = 0.6;
/** Fewer letter pairs than this are too few to judge. */
const MIN_JUDGED_PAIRS = 6;

/**
 * Short business tokens that read as words in field names: quarters, versions
 * and sales abbreviations (`Q3`, `v2`, `FY`, `ARR`, `SDR`, `Id`).
 */
const BUSINESS_TOKEN = /^(?:q[1-4]|v[1-9]|fy|ytd|qtd|mtd|arr|mrr|sdr|ae|id)$/i;

/**
 * Acronyms common in sales, marketing and analytics field names. An upper-case
 * run made entirely of them (`SQLMQLSALPQL`) reads as words.
 */
const KNOWN_ACRONYMS: ReadonlySet<string> = new Set([
  'ABM', 'ACV', 'AE', 'API', 'ARR', 'ATL', 'B2B', 'B2C', 'BDR', 'BTL', 'CAC', 'CPA', 'CPC', 'CPL', 'CPM', 'CRM', 'CS',
  'CSAT', 'CSM', 'CTA', 'CTR', 'CX', 'DAU', 'EBITDA', 'ERP', 'EU', 'FY', 'GDPR', 'GTM', 'ICP', 'ID', 'IOS', 'IP', 'ISO',
  'KPI', 'LTV', 'MAU', 'MDF', 'MQA', 'MQL', 'MRR', 'NA', 'NPS', 'NRR', 'OKR', 'PLG', 'PO', 'PQA', 'PQL', 'PR', 'QA',
  'QBR', 'QTD', 'ROAS', 'ROI', 'SAL', 'SAO', 'SDR', 'SEM', 'SEO', 'SFDC', 'SKU', 'SLA', 'SMB', 'SMS', 'SQL', 'SQO',
  'TAM', 'TCV', 'UI', 'UK', 'URL', 'US', 'USD', 'UTC', 'UTM', 'UX', 'WAU', 'YOY', 'YTD',
]);

/** Whether an upper-case run splits wholly into known acronyms. */
function isAcronymRun(run: string): boolean {
  const upper = run.toUpperCase();
  const reachable = new Array<boolean>(upper.length + 1).fill(false);
  reachable[0] = true;
  for (let end = 1; end <= upper.length; end += 1) {
    for (let start = Math.max(0, end - 6); start < end && !reachable[end]; start += 1) {
      reachable[end] = reachable[start] && KNOWN_ACRONYMS.has(upper.slice(start, end));
    }
  }
  return reachable[upper.length];
}

/**
 * Camel-case aware segments: `XUtnFEMI` → `X`, `Utn`, `FEMI`; digit groups
 * apart, except a quarter or version (`Q3`, `v2`) stays one segment.
 */
const SEGMENT = /[qQ][1-4](?![0-9])|[vV][1-9](?![0-9])|[A-Z]+(?![a-z])|[A-Z]?[a-z]+|[0-9]+/g;

function segments(text: string): string[] {
  return text.match(SEGMENT) ?? [];
}

/** One- and two-letter segments: many of them is how random mixed-case text breaks up. */
function shortLetterSegments(text: string): number {
  return segments(text).filter((s) => /^[A-Za-z]{1,2}$/.test(s) && !BUSINESS_TOKEN.test(s)).length;
}

/** Letter groups that spell one consonant sound. */
const CONSONANT_CLUSTERS = /tsch|sch|ch|ck|ng|ph|th|qu|sz|tz/g;

function isWordy(segment: string): boolean {
  if (BUSINESS_TOKEN.test(segment)) return true;
  if (/^[A-Z0-9]+$/.test(segment) && /[A-Z]/.test(segment) && isAcronymRun(segment)) return true;
  if (/^[0-9]+$/.test(segment)) return segment.length <= 4;
  if (/^[A-Z]+$/.test(segment) && segment.length <= 4) return true;
  const lower = segment.toLowerCase();
  if (lower.length < 3 || !/[aeiouy]/.test(lower)) return false;
  // Words have no long consonant runs ("strength" has four). Clusters that
  // spell one sound (German `sch`, `ch`, `ng`, `ck`) count as one consonant,
  // so compounds such as `Rechnungsstellungsadresse` read as words.
  return !/[^aeiouy]{5,}/.test(lower.replace(CONSONANT_CLUSTERS, 'c'));
}

/** How much of a run reads as words, digit groups and short acronyms: 0 to 1. */
export function wordyShare(run: string): number {
  let wordy = 0;
  for (const segment of segments(run)) if (isWordy(segment)) wordy += segment.length;
  return run.length === 0 ? 1 : wordy / run.length;
}

/**
 * Share of letter pairs inside word segments that are common in English, 0 to 1.
 * Pairs across a camelCase boundary and inside acronyms (`MRR`, `URL`) are not
 * counted. 1 when there are too few pairs to judge.
 */
export function commonPairShare(run: string): number {
  let pairs = 0;
  let common = 0;
  for (const segment of segments(run)) {
    if (!/^[A-Za-z]+$/.test(segment) || (segment.length > 1 && segment === segment.toUpperCase())) continue;
    const lower = segment.toLowerCase();
    for (let i = 1; i < lower.length; i += 1) {
      pairs += 1;
      if (COMMON_LETTER_PAIRS.has(lower.slice(i - 1, i + 1))) common += 1;
    }
  }
  return pairs < MIN_JUDGED_PAIRS ? 1 : common / pairs;
}

/** A single-case run needs at least this many distinct characters to be judged on its letters. */
const MIN_DISTINCT_CHARS = 8;
/** A single-case run is random when less than this share of its letter pairs is common. */
const MIN_SINGLE_CASE_PAIR_SHARE = 0.65;
/** A single-case run is random when less than this share of its letters are vowels. */
const MIN_VOWEL_SHARE = 0.25;

/**
 * For a run in one case: the share of common letter pairs inside its letter
 * groups (digits split groups), and the share of vowels among its letters.
 */
function singleCaseScores(run: string): { pairShare: number; vowelShare: number; pairs: number } {
  const lower = run.toLowerCase();
  let pairs = 0;
  let common = 0;
  for (const group of lower.match(/[a-z]+/g) ?? []) {
    if (BUSINESS_TOKEN.test(group)) continue;
    for (let i = 1; i < group.length; i += 1) {
      pairs += 1;
      if (COMMON_LETTER_PAIRS.has(group.slice(i - 1, i + 1))) common += 1;
    }
  }
  const letters = lower.replace(/[^a-z]/g, '');
  const vowels = letters.replace(/[^aeiouy]/g, '').length;
  return { pairShare: pairs === 0 ? 1 : common / pairs, vowelShare: letters.length === 0 ? 1 : vowels / letters.length, pairs };
}

/**
 * A run in one case (letters and digits) that reads as random: enough distinct
 * characters, and rare letter pairs, few vowels, or letters broken up by digits
 * into groups too short to be words.
 */
function randomSingleCaseRun(run: string): boolean {
  if (new Set(run.toLowerCase()).size < MIN_DISTINCT_CHARS) return false;
  const { pairShare, vowelShare, pairs } = singleCaseScores(run);
  if (pairs < MIN_JUDGED_PAIRS) return /[0-9]/.test(run) && /[a-z]/i.test(run);
  return pairShare < MIN_SINGLE_CASE_PAIR_SHARE || vowelShare < MIN_VOWEL_SHARE;
}

/**
 * A run that reads as random rather than as words. Hex with letters and digits
 * is judged from 16 characters; every other shape from 20 (MIN_JUDGED_RUN),
 * because shorter field names and random strings cannot be told apart.
 */
function randomRun(run: string, minLength: number = MIN_JUDGED_RUN): boolean {
  if (run.length >= MIN_HEX_RUN && HEX.test(run) && /[0-9]/.test(run) && /[a-f]/i.test(run)) return true;
  if (run.length < minLength) return false;
  const mixedCase = /[a-z]/.test(run) && /[A-Z]/.test(run);
  // A run in one case has no camelCase boundaries to find words by, so it is
  // judged on its letter pairs and vowels, not on segments.
  if (!mixedCase && /[a-z]/i.test(run)) return randomSingleCaseRun(run);
  if (shortLetterSegments(run) >= MAX_SHORT_SEGMENTS) return true;
  if (wordyShare(run) < MIN_WORDY_SHARE) return true;
  return mixedCase && commonPairShare(run) < MIN_COMMON_PAIR_SHARE;
}

/** A base64 piece is judged when, without its `/`, `+` and `=`, this much is left. */
const MIN_JOINED_BASE64 = 16;
/** A piece in base64 characters, 20 or more long, with a `/` or `+` in it. */
const SHORT_BASE64 = /^(?=.*[+/])[A-Za-z0-9+/]{20,}={0,2}$/;

/** A piece in base64url characters, 20 or more long, with a `-` or `_` in it. */
const SHORT_BASE64URL = /^(?=.*[-_])[A-Za-z0-9_-]{20,}$/;

/** The piece without its separators and digit-only segments, judged as one run. */
function randomJoined(piece: string, separators: RegExp): boolean {
  // A segment of digits only is a record id or a number, not part of a key.
  const words = piece.split(separators).filter((part) => !/^[0-9]+$/.test(part)).join('');
  return randomRun(words, MIN_JOINED_BASE64);
}

/**
 * Base64 with `/` or `+`, or base64url with `-` or `_` that mixes cases and
 * digits, is cut into short runs by the run split, so it is also judged
 * whole, without its separators: a path of words (`contact/properties/email`)
 * still reads as words; a key does not.
 */
function randomBase64Piece(piece: string): boolean {
  if (SHORT_BASE64.test(piece)) return randomJoined(piece, /[+/=]+/);
  // snake_case and kebab-case names are left to the run-by-run check.
  const mixed = /[a-z]/.test(piece) && /[A-Z]/.test(piece) && /[0-9]/.test(piece);
  return mixed && SHORT_BASE64URL.test(piece) && randomJoined(piece, /[-_]+/);
}

function secretPart(part: string): boolean {
  if (BASE64ISH.test(part) && shortLetterSegments(part) >= MAX_SHORT_SEGMENTS) return true;
  if (randomBase64Piece(part)) return true;
  return part.split(RUN_SEPARATORS).some((run) => randomRun(run));
}

/** One piece: a Stripe id passes, a credential prefix is refused, else its parts are judged. */
function secretPiece(piece: string): boolean {
  if (isPlaceholder(piece) || isStripeObjectId(piece)) return false;
  if (hasTokenPrefix(piece)) return true;
  // A Stripe id after a word prefix (`stripe_price_…`) is a reference, not part of a key.
  return piece
    .replace(EMBEDDED_STRIPE_ID, ' ')
    .split(' ')
    .filter(Boolean)
    .some((part) => secretPart(part));
}

const URL_TOKEN = /^[a-z][a-z0-9+.-]*:\/\//i;

/**
 * A URL's path segments, query keys and values, and fragment, each a bare
 * piece. The host is left out. A segment of digits only is a record id.
 */
function urlPieces(token: string): string[] {
  const rest = token.replace(URL_TOKEN, '');
  const pathStart = rest.search(/[/?#]/);
  if (pathStart === -1) return [];
  return rest
    .slice(pathStart)
    .split(/[/?#&=;]+/)
    .filter((part) => part !== '' && !/^[0-9]+$/.test(part));
}

/** Accents removed, and anything outside ASCII made a separator: non-Latin text is never judged. */
function latinOnly(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]+/g, '').replace(/[^\x00-\x7F]+/g, ' ');
}

/**
 * Whether a mapping value looks like a key, token or secret URL rather than a
 * field name or object id: a known credential prefix, a bearer header, a
 * Slack webhook URL, a UUID, or a piece that reads as random rather than as
 * words.
 */
export function looksLikeSecret(value: string): boolean {
  const v = value.trim();
  if (knownSecretFormat(v)) return true;
  return latinOnly(v)
    .split(/\s+/)
    .filter(Boolean)
    .some((token) =>
      URL_TOKEN.test(token)
        ? urlPieces(token).some((piece) => secretPiece(piece))
        : token.split(PIECE_SEPARATORS).filter(Boolean).some((piece) => secretPiece(piece))
    );
}
