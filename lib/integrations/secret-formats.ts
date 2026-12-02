/**
 * Known secret formats (lib/integrations/secret-formats.ts)
 *
 * What it does: The format half of the integrations secret check
 *   (lib/integrations/secret-like.ts): credential prefixes, bearer headers,
 *   PEM blocks, credentials in a URL, hook URLs that carry their token, dashed
 *   UUIDs, and the Stripe object ids that are references, not credentials.
 *
 * What it reads from: nothing. Pure and client-safe.
 *
 * What it produces: `knownSecretFormat` (whole value), `hasTokenPrefix`
 *   (one piece), `isStripeObjectId`, `EMBEDDED_STRIPE_ID` and
 *   `isPlaceholder`.
 *
 * Edge cases:
 *   - A template is not a credential. A placeholder (`{x}`, `{{x}}`, `${X}`,
 *     `$X`, `<x>`, `%X%`) where the secret goes passes: a URL whose password
 *     is a placeholder (its user a placeholder or a plain name), a hook URL
 *     whose token is a placeholder, `Bearer {{token}}`.
 *   - Stripe ids pass only with the body length Stripe issues for the prefix.
 *     Trade-off: a random base62 string of exactly that length after a known
 *     prefix still passes; an id of another length is judged like any other
 *     value and may be refused.
 */

/**
 * Credential formats with a recognisable prefix: Stripe, OpenAI, Anthropic,
 * Slack, GitHub, GitLab, AWS (access key ids and IAM unique ids), npm, Google,
 * Mailgun, Linear, Notion, Twilio API key sids, SendGrid, JWTs, Stripe
 * webhook secrets and card tokens. Each needs the random part after the
 * prefix, so a field named `pk_customer_id`, `sk-product-category` or
 * `key-account-owner` is not one.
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
  /^SG\.[A-Za-z0-9_-]{16,}\.[A-Za-z0-9_-]{16,}$/,
  /^eyJ[A-Za-z0-9_-]+\./,
  /^whsec_[A-Za-z0-9+/=]{16,}/,
  /^tok_[A-Za-z0-9]{14,}/,
];

/** A template placeholder where a secret would go. */
const PLACEHOLDER = /^(?:\{\{[^{}]+\}\}|\{[^{}]+\}|\$\{[A-Za-z_][A-Za-z0-9_]*\}|\$[A-Za-z_][A-Za-z0-9_]*|<[^<>]+>|%[A-Za-z_][A-Za-z0-9_]*%)+$/;

export function isPlaceholder(text: string): boolean {
  return PLACEHOLDER.test(text);
}

/** `Bearer <token>`: a credential unless the token is a placeholder. */
const BEARER = /^bearer\s+(\S+)/i;
/** A PEM block header, in any case: private keys and other key material. */
const PEM_HEADER = /-----BEGIN [A-Z0-9 ]+-----/i;
/** Credentials in a URL's authority: `scheme://user:password@host`. */
const URL_CREDENTIALS = /[a-z][a-z0-9+.-]*:\/\/([^\s/?#@:]+):([^\s/?#@]+)@/gi;
/** A user name that is a plain word, not a key: letters, digits, `.`, `_`, `-`, 1 to 32 long. */
const PLAIN_USER = /^[A-Za-z][A-Za-z0-9._-]{0,31}$/;
/** A dashed UUID anywhere in a value, with or without word characters around it. */
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

/**
 * Hook URLs whose path carries the token, each with the token segments
 * captured. A hook URL passes only when every captured segment is a placeholder.
 */
const HOOK_URLS: readonly RegExp[] = [
  /hooks\.slack\.com\/(?:services|workflows|triggers)\/([^\s?#]+)/i,
  /hooks\.zapier\.com\/hooks\/catch\/([^\s/?#]+)\/([^\s/?#]+)/i,
  /discord(?:app)?\.com\/api\/webhooks\/([^\s/?#]+)\/([^\s/?#]+)/i,
];
/** A Sentry DSN: the key is the URL's user, before `@…ingest…sentry.io`. */
const SENTRY_DSN = /[a-z]+:\/\/([^\s/?#@:]+)(?::[^\s/?#@]*)?@[^\s/?#]*ingest[^\s/?#]*\.sentry\.io/i;

function hasUrlCredentials(value: string): boolean {
  for (const [, user, password] of Array.from(value.matchAll(URL_CREDENTIALS))) {
    if (!isPlaceholder(password)) return true;
    if (!isPlaceholder(user) && !PLAIN_USER.test(user)) return true;
  }
  return false;
}

function hasHookToken(value: string): boolean {
  for (const pattern of HOOK_URLS) {
    const match = value.match(pattern);
    if (!match) continue;
    const segments = match.slice(1).flatMap((group) => group.split('/')).filter(Boolean);
    // The last segment is the token; ids before it are not secret alone.
    const token = segments[segments.length - 1];
    if (token !== undefined && !isPlaceholder(token)) return true;
  }
  const dsn = value.match(SENTRY_DSN);
  return dsn !== null && !isPlaceholder(dsn[1]);
}

function hasLiteralBearer(value: string): boolean {
  const match = value.match(BEARER);
  return match !== null && !isPlaceholder(match[1]);
}

/**
 * Whether the whole value is a known secret format: a literal bearer token,
 * a PEM block, credentials in a URL, a hook URL with its token, or a UUID.
 */
export function knownSecretFormat(value: string): boolean {
  return hasLiteralBearer(value) || PEM_HEADER.test(value) || hasUrlCredentials(value) || hasHookToken(value) || UUID.test(value);
}

/** Whether one piece of a value starts with a known credential prefix. */
export function hasTokenPrefix(piece: string): boolean {
  return TOKEN_PREFIXES.some((re) => re.test(piece));
}

/**
 * Stripe object ids, which name a record and grant nothing, by the base62
 * body length Stripe issues for each prefix: 14 for customers, products,
 * subscription items and plans; 16 for connected accounts; 32 for Connect
 * client ids; 24 for the rest. Never `sk_`, `rk_`, `pk_`, `whsec_` or `tok_`.
 */
const STRIPE_ID_BODY_LENGTHS: Readonly<Record<string, number>> = {
  cus: 14, prod: 14, si: 14, plan: 14,
  acct: 16,
  ca: 32,
  price: 24, sub_sched: 24, sub: 24, pi: 24, ch: 24, in: 24, ii: 24, il: 24, ili: 24, pm: 24, pmc: 24,
  txn: 24, cbtxn: 24, txr: 24, re: 24, evt: 24, we: 24, seti: 24, src: 24, card: 24, po: 24, py: 24,
  tr: 24, trr: 24, pyr: 24, cn: 24, ba: 24, fee: 24, ic: 24, ich: 24, prc: 24, promo: 24, plink: 24,
  shr: 24, file: 24, link: 24, qt: 24, du: 24, dp: 24, bpc: 24, bps: 24,
};
const STRIPE_ID_SOURCE = Object.entries(STRIPE_ID_BODY_LENGTHS)
  .map(([prefix, length]) => `${prefix}_[A-Za-z0-9]{${length}}`)
  .join('|');
const STRIPE_OBJECT_ID = new RegExp(`^(?:${STRIPE_ID_SOURCE})$`);
const STRIPE_CHECKOUT_SESSION_ID = /^cs_(?:test|live)_[A-Za-z0-9]{14,80}$/;

/** A Stripe id inside a longer piece (`stripe_price_…`), not glued to letters or digits on either side. */
export const EMBEDDED_STRIPE_ID = new RegExp(`(?<![A-Za-z0-9])(?:${STRIPE_ID_SOURCE})(?![A-Za-z0-9])`, 'g');

export function isStripeObjectId(piece: string): boolean {
  return STRIPE_OBJECT_ID.test(piece) || STRIPE_CHECKOUT_SESSION_ID.test(piece);
}
