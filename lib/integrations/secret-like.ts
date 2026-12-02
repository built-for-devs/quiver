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
 * What it reads from: nothing. Pure and client-safe.
 *
 * What it produces: `looksLikeSecret`, `wordyShare` and `commonPairShare`.
 *
 * Edge cases:
 *   - The value is cut into pieces at whitespace and at the characters that
 *     join a key to its surroundings (`=`, `?`, `&`, `:`, `,`, `;`, quotes,
 *     brackets), so a key inside `key=…`, a URL or a header is seen. `/` and
 *     `+` stay inside a piece: they are base64 characters (an AWS secret
 *     access key has `/` in it).
 *   - Each piece is cut again into runs at `.`, `_`, `-`, `/` and `+`, and a
 *     run of 20 or more characters is judged. A HubSpot `hs_` field or a
 *     Salesforce `__c` field is judged on its body like any other value.
 *   - Stripe object ids name a record and grant nothing. Only the id shape
 *     Stripe issues for each prefix (STRIPE_ID_BODY_LENGTHS; Checkout Session
 *     ids are longer) is accepted without judging.
 *   - A mixed-case run is also judged on its letter pairs: random letters
 *     use rare pairs (`qx`, `zk`) far more often than words do. A run in one
 *     case is judged on its letter pairs and vowels only, since it has no
 *     camelCase boundaries; a hex run of 20 or more is refused.
 *   - Quarters, versions and sales abbreviations (`Q3`, `v2`, `FY`, `YTD`,
 *     `ARR`, `SDR`, `AE`, `Id`) read as words.
 *   - Card tokens (`tok_`), webhook secrets (`whsec_`) and PEM blocks
 *     (`-----BEGIN … PRIVATE KEY-----`) are refused.
 *   - In a URL, a path segment of digits only is a record id, not a key.
 *   - Also refused anywhere in a value: a dashed UUID, credentials in a URL
 *     (`scheme://user:password@host`) and a PEM header in any case.
 *   - Base64 with `/` or `+`, and base64url with `-` or `_` that mixes cases
 *     and digits, is judged whole as well as run by run, so a short key is not
 *     cut into runs too short to judge.
 *   - URL credentials made only of `{…}` or `{{…}}` placeholders are a template.
 *   - A Stripe id after a word prefix (`stripe_price_…`) is a reference.
 *     Upper-case runs made wholly of known acronyms (`SQLMQLSALPQL`) read as words.
 *   - Known in its limits: a random key that happens to read as words, or a
 *     field name made of many one- and two-letter parts, is misjudged. A
 *     low-entropy password (`Summer2024`, `correcthorsebattery`) cannot be told
 *     apart from words, so it passes; this check catches generated keys and
 *     known formats, not chosen passwords.
 */

/**
 * Credential formats with a recognisable prefix: Stripe, OpenAI, Anthropic,
 * Slack, GitHub, GitLab, AWS (access key ids and IAM unique ids), npm, Google,
 * Mailgun, Linear, Notion, Twilio API key sids, JWTs, Stripe webhook secrets
 * and card tokens. Each needs the random part after the prefix, so a field
 * named `pk_customer_id`, `sk-product-category` or `key-account-owner` is not one.
 */
const TOKEN_PREFIXES: readonly RegExp[] = [
  /^[spr]k_(?:live|test)_[A-Za-z0-9]{8,}/,
  /^sk-(?:proj-|ant-|svcacct-)?(?=[A-Za-z0-9_-]*\d)[A-Za-z0-9_-]{16,}$/,
  /^xox[abprsecdo][-_][A-Za-z0-9_-]{8,}/,
  /^xapp-[A-Za-z0-9-]{8,}/,
  /^gh[pousr]_[A-Za-z0-9]{20,}/,
  /^github_pat_[A-Za-z0-9_]{20,}/,
  /^glpat-[A-Za-z0-9_-]{16,}/,
  /^(?:AKIA|ASIA|AGPA|AIDA|AIPA|ANVA|ABIA)[0-9A-Z]{16}$/,
  /^npm_[A-Za-z0-9]{30,}$/,
  /^AIza[0-9A-Za-z_-]{35}$/,
  /^key-[0-9a-f]{32}$/,
  /^lin_api_[A-Za-z0-9]{20,}$/,
  /^ntn_[A-Za-z0-9]{20,}$/,
  /^SK[0-9a-fA-F]{32}$/,
  /^eyJ[A-Za-z0-9_-]+\./,
  /^whsec_[A-Za-z0-9+/=]{16,}/,
  /^tok_[A-Za-z0-9]{14,}/,
];

/** `Bearer <token>`, judged on the whole value. */
const BEARER = /^bearer\s+\S+/i;
/** Slack incoming-webhook and workflow URLs: the path is the secret. */
const SLACK_WEBHOOK = /hooks\.slack\.com\/(?:services|workflows|triggers)\//i;
/** A PEM block header: private keys and other key material. */
const PEM_HEADER = /-----BEGIN [A-Z0-9 ]+-----/i;
/** Credentials in a URL's authority: `scheme://user:password@host`. */
const URL_CREDENTIALS = /[a-z][a-z0-9+.-]*:\/\/([^\s/?#@:]+):([^\s/?#@]+)@/gi;
/** Userinfo made only of template placeholders: `{user}`, `{{password}}`. */
const PLACEHOLDERS_ONLY = /^(?:\{\{[^{}]+\}\}|\{[^{}]+\})+$/;

/** Whether a URL in the value carries a user and password that are not just placeholders. */
function hasUrlCredentials(value: string): boolean {
  for (const [, user, password] of Array.from(value.matchAll(URL_CREDENTIALS))) {
    if (!(PLACEHOLDERS_ONLY.test(user) && PLACEHOLDERS_ONLY.test(password))) return true;
  }
  return false;
}
/** A dashed UUID anywhere in a value, with or without word characters around it. */
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const URL_VALUE = /^https?:\/\//i;

/**
 * Stripe object ids, which name a record and grant nothing, by the body
 * lengths Stripe issues for each prefix (base62). Most ids have a 24-character
 * body; customers, products, subscription items and plans have 14; connected
 * accounts have 16. Trade-off: a random base62 string of exactly that length
 * after a known prefix still passes; an id of another length (an older or
 * unusual id) is judged like any other value and may be refused.
 */
const STRIPE_ID_BODY_LENGTHS: Readonly<Record<string, number>> = {
  cus: 14,
  prod: 14,
  si: 14,
  plan: 14,
  acct: 16,
  price: 24,
  sub_sched: 24,
  sub: 24,
  pi: 24,
  ch: 24,
  in: 24,
  ii: 24,
  pm: 24,
  txn: 24,
  re: 24,
  evt: 24,
  seti: 24,
  src: 24,
  card: 24,
  po: 24,
  tr: 24,
  pyr: 24,
  cn: 24,
  ba: 24,
  fee: 24,
  ic: 24,
  prc: 24,
};
const STRIPE_ID_SOURCE = Object.entries(STRIPE_ID_BODY_LENGTHS)
  .map(([prefix, length]) => `${prefix}_[A-Za-z0-9]{${length}}`)
  .join('|');
const STRIPE_OBJECT_ID = new RegExp(`^(?:${STRIPE_ID_SOURCE})$`);
/** A Stripe id inside a longer piece (`stripe_price_…`), not glued to letters or digits on either side. */
const EMBEDDED_STRIPE_ID = new RegExp(`(?<![A-Za-z0-9])(?:${STRIPE_ID_SOURCE})(?![A-Za-z0-9])`, 'g');
const STRIPE_CHECKOUT_SESSION_ID = /^cs_(?:test|live)_[A-Za-z0-9]{14,80}$/;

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
/** A hex run of 20 or more (with letters and digits, checked where it is used). */
const HEX = /^[0-9a-f]{20,}$/i;

/**
 * The 200 most common letter pairs in English words. Field names, even in
 * other Latin-script languages, are mostly made of these; random letters are not.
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

function isWordy(segment: string): boolean {
  if (BUSINESS_TOKEN.test(segment)) return true;
  if (/^[A-Z0-9]+$/.test(segment) && /[A-Z]/.test(segment) && isAcronymRun(segment)) return true;
  if (/^[0-9]+$/.test(segment)) return segment.length <= 4;
  if (/^[A-Z]+$/.test(segment) && segment.length <= 4) return true;
  const lower = segment.toLowerCase();
  if (lower.length < 3 || !/[aeiouy]/.test(lower)) return false;
  // Words have no long consonant runs ("strength" has four).
  return !/[^aeiouy]{5,}/.test(lower);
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

/** A run of 20 or more that reads as random rather than as words. */
function randomRun(run: string, inUrlPath: boolean, minLength: number = MIN_JUDGED_RUN): boolean {
  if (run.length < minLength) return false;
  if (inUrlPath && /^[0-9]+$/.test(run)) return false;
  if (HEX.test(run) && /[0-9]/.test(run) && /[a-f]/i.test(run)) return true;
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

/**
 * Base64 with `/` or `+` is cut into short runs by the run split, so it is
 * also judged whole, with those characters removed: a path of words
 * (`contact/properties/email`) still reads as words; a key does not.
 */
/** A piece in base64url characters, 20 or more long, with a `-` or `_` in it. */
const SHORT_BASE64URL = /^(?=.*[-_])[A-Za-z0-9_-]{20,}$/;

/** The piece without its separators and digit-only segments, judged as one run. */
function randomJoined(piece: string, separators: RegExp): boolean {
  // A segment of digits only is a record id or a number, not part of a key.
  const words = piece.split(separators).filter((part) => !/^[0-9]+$/.test(part)).join('');
  return randomRun(words, false, MIN_JOINED_BASE64);
}

function randomBase64Piece(piece: string, isUrl: boolean): boolean {
  if (isUrl) return false;
  if (SHORT_BASE64.test(piece)) return randomJoined(piece, /[+/=]+/);
  // base64url: judged whole only when it mixes cases and digits, as keys do;
  // snake_case and kebab-case names are left to the run-by-run check.
  const mixed = /[a-z]/.test(piece) && /[A-Z]/.test(piece) && /[0-9]/.test(piece);
  return mixed && SHORT_BASE64URL.test(piece) && randomJoined(piece, /[-_]+/);
}

function secretPart(part: string, isUrl: boolean): boolean {
  if (BASE64ISH.test(part) && shortLetterSegments(part) >= MAX_SHORT_SEGMENTS) return true;
  if (randomBase64Piece(part, isUrl)) return true;
  const inUrlPath = isUrl && part.includes('/');
  return part.split(RUN_SEPARATORS).some((run) => randomRun(run, inUrlPath));
}

function secretPiece(piece: string, isUrl: boolean): boolean {
  if (STRIPE_OBJECT_ID.test(piece) || STRIPE_CHECKOUT_SESSION_ID.test(piece)) return false;
  if (TOKEN_PREFIXES.some((re) => re.test(piece))) return true;
  // A Stripe id after a word prefix (`stripe_price_…`) is a reference, not part of a key.
  return piece
    .replace(EMBEDDED_STRIPE_ID, ' ')
    .split(' ')
    .filter(Boolean)
    .some((part) => secretPart(part, isUrl));
}

/**
 * Whether a mapping value looks like a key, token or secret URL rather than a
 * field name or object id: a known credential prefix, a bearer header, a
 * Slack webhook URL, a UUID, or a piece that reads as random rather than as
 * words.
 */
export function looksLikeSecret(value: string): boolean {
  const v = value.trim();
  if (BEARER.test(v) || PEM_HEADER.test(v) || hasUrlCredentials(v) || SLACK_WEBHOOK.test(v) || UUID.test(v)) return true;
  const isUrl = URL_VALUE.test(v);
  return v
    .split(PIECE_SEPARATORS)
    .filter(Boolean)
    .some((piece) => secretPiece(piece, isUrl));
}
