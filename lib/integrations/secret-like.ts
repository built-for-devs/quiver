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
 *   - Stripe object ids name a record and grant nothing. Only the strict id
 *     shape (a known prefix, `_`, then 14 to 30 letters and digits; Checkout
 *     Session ids are longer) is accepted without judging.
 *   - A mixed-case run is also judged on its letter pairs: random letters
 *     use rare pairs (`qx`, `zk`) far more often than words do.
 *   - In a URL, a path segment of digits only is a record id, not a key.
 *   - Known in its limits: a random key that happens to read as words, or a
 *     field name made of many one- and two-letter parts, is misjudged.
 */

/**
 * Credential formats with a recognisable prefix: Stripe, OpenAI, Anthropic,
 * Slack, GitHub, GitLab, AWS (access key ids and IAM unique ids), npm, Google,
 * Mailgun, Linear, Notion, Twilio API key sids, and JWTs. Each needs the
 * random part after the prefix, so a field named `pk_customer_id`,
 * `sk-product-category` or `key-account-owner` is not one.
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
];

/** `Bearer <token>`, judged on the whole value. */
const BEARER = /^bearer\s+\S+/i;
/** Slack incoming-webhook and workflow URLs: the path is the secret. */
const SLACK_WEBHOOK = /hooks\.slack\.com\/(?:services|workflows|triggers)\//i;
const UUID = /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i;
const URL_VALUE = /^https?:\/\//i;

/** Stripe object ids in their strict shape, which name a record and grant nothing. */
const STRIPE_OBJECT_ID =
  /^(?:price|prod|cus|sub|pi|ch|in|pm|si|ii|txn|re|evt|acct|seti|src|card|po|tr|pyr|tok|cn)_[A-Za-z0-9]{14,30}$/;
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
/** A hex run of 32 or more. */
const HEX = /^[0-9a-f]{32,}$/i;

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

/** Camel-case aware segments: `XUtnFEMI` → `X`, `Utn`, `FEMI`; digit groups apart. */
const SEGMENT = /[A-Z]+(?![a-z])|[A-Z]?[a-z]+|[0-9]+/g;

function segments(text: string): string[] {
  return text.match(SEGMENT) ?? [];
}

/** One- and two-letter segments: many of them is how random mixed-case text breaks up. */
function shortLetterSegments(text: string): number {
  return segments(text).filter((s) => /^[A-Za-z]{1,2}$/.test(s)).length;
}

function isWordy(segment: string): boolean {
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

/** A run of 20 or more that reads as random rather than as words. */
function randomRun(run: string, inUrlPath: boolean): boolean {
  if (run.length < MIN_JUDGED_RUN) return false;
  if (inUrlPath && /^[0-9]+$/.test(run)) return false;
  if (HEX.test(run) && /[0-9]/.test(run) && /[a-f]/i.test(run)) return true;
  if (shortLetterSegments(run) >= MAX_SHORT_SEGMENTS) return true;
  if (wordyShare(run) < MIN_WORDY_SHARE) return true;
  const mixedCase = /[a-z]/.test(run) && /[A-Z]/.test(run);
  return mixedCase && commonPairShare(run) < MIN_COMMON_PAIR_SHARE;
}

function secretPiece(piece: string, isUrl: boolean): boolean {
  if (STRIPE_OBJECT_ID.test(piece) || STRIPE_CHECKOUT_SESSION_ID.test(piece)) return false;
  if (TOKEN_PREFIXES.some((re) => re.test(piece))) return true;
  if (BASE64ISH.test(piece) && shortLetterSegments(piece) >= MAX_SHORT_SEGMENTS) return true;
  const inUrlPath = isUrl && piece.includes('/');
  return piece.split(RUN_SEPARATORS).some((run) => randomRun(run, inUrlPath));
}

/**
 * Whether a mapping value looks like a key, token or secret URL rather than a
 * field name or object id: a known credential prefix, a bearer header, a
 * Slack webhook URL, a UUID, or a piece that reads as random rather than as
 * words.
 */
export function looksLikeSecret(value: string): boolean {
  const v = value.trim();
  if (BEARER.test(v) || SLACK_WEBHOOK.test(v) || UUID.test(v)) return true;
  const isUrl = URL_VALUE.test(v);
  return v
    .split(PIECE_SEPARATORS)
    .filter(Boolean)
    .some((piece) => secretPiece(piece, isUrl));
}
