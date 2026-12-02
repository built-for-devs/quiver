/**
 * Secret check, final review: keys inside URLs, short hex keys, hook URLs,
 * placeholders, mapping keys, and the false-positive sets (German compounds,
 * non-Latin and accented names, Stripe ids, URL templates).
 */
import { describe, it, expect } from 'vitest';
import { looksLikeSecret, validateIntegration } from '@/lib/integrations/config';
import { GERMAN_COMPOUNDS, NON_LATIN_AND_ACCENTED, stripeIds, urlTemplates } from './fixtures/false-positive-sets';

function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}
function randomString(next: () => number, length: number, alphabet: string): string {
  return Array.from({ length }, () => alphabet[Math.floor(next() * alphabet.length)]).join('');
}
const ALPHANUMERIC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const HEX = '0123456789abcdef';
const at = '@';

describe('false-positive sets', () => {
  const sets: [string, readonly string[], number][] = [
    ['German compounds', GERMAN_COMPOUNDS, 25],
    ['non-Latin and accented names', NON_LATIN_AND_ACCENTED, 15],
    ['Stripe object ids', stripeIds(), 40],
    ['URL and header templates', urlTemplates(), 12],
  ];
  for (const [name, values, minimum] of sets) {
    it(`accepts every one of the ${name}`, () => {
      expect(values.length).toBeGreaterThanOrEqual(minimum);
      expect(values.filter((v) => looksLikeSecret(v))).toEqual([]);
    });
  }
});

describe('keys inside URLs', () => {
  it('refuses at least 98% of random 20 to 64 character keys in a path segment, query value or fragment-bearing URL', () => {
    const alphabets = [ALPHANUMERIC, `${ALPHANUMERIC}-_`, HEX];
    const templates = [
      (k: string) => `https://api.example.test/v1/items?key=${k}`,
      (k: string) => `https://example.test/hooks/${k}`,
      (k: string) => `https://example.test/a/b?x=1&token=${k}#frag`,
      (k: string) => `https://example.test/v2/${k}/events`,
    ];
    const next = seededRandom(7);
    const urls = Array.from({ length: 1000 }, (_, i) => templates[i % 4](randomString(next, 20 + Math.floor(next() * 45), alphabets[Math.floor(next() * 3)])));
    const missed = urls.filter((u) => !looksLikeSecret(u));
    expect(1 - missed.length / urls.length, missed.slice(0, 3).join(', ')).toBeGreaterThanOrEqual(0.98);
  });

  it('still accepts URLs of words and numeric record ids', () => {
    for (const url of [
      'https://app.hubspot.com/contacts/12345678/record/0-1/98765432101234',
      'https://example.lightning.force.com/lightning/r/Account/001000000000000000/view',
      'https://api.example.test/v2/accounts/1234567890123456789012/fields?include=custom_properties',
    ]) {
      expect(looksLikeSecret(url), url).toBe(false);
    }
  });
});

describe('short credentials', () => {
  it('refuses at least 98% of random hex keys of 16 to 19 characters', () => {
    const next = seededRandom(42);
    const samples = Array.from({ length: 1000 }, () => randomString(next, 16 + Math.floor(next() * 4), HEX));
    expect(samples.filter((s) => looksLikeSecret(s)).length / samples.length).toBeGreaterThanOrEqual(0.98);
  });

  it('refuses hook URLs that carry their token', () => {
    const next = seededRandom(9);
    const token = () => randomString(next, 24, ALPHANUMERIC);
    for (const value of [
      ['https://hooks.zapier.com', 'hooks', 'catch', '123456', 'abc1de2'].join('/'),
      ['https://discord.com', 'api', 'webhooks', '123456789012345678', token()].join('/'),
      ['https://discordapp.com', 'api', 'webhooks', '123456789012345678', token()].join('/'),
      `https://${randomString(next, 32, HEX)}${at}o123456.ingest.sentry.io/7654321`,
      `https://${randomString(next, 32, HEX)}${at}o123456.ingest.us.sentry.io/7654321`,
      ['SG', randomString(next, 22, ALPHANUMERIC), randomString(next, 43, ALPHANUMERIC)].join('.'),
    ]) {
      expect(looksLikeSecret(value), value).toBe(true);
    }
  });

  it('keeps the 20-character floor for other shapes', () => {
    expect(looksLikeSecret('Xk9vTq2LmPz8WnRb4')).toBe(false);
  });
});

describe('placeholders', () => {
  it('still refuses a real literal password next to a user', () => {
    for (const value of [
      `https://user:${'hunter'}2pass${at}example.test`,
      `postgres://app_user:${'S3cr'}etPassw0rd${at}db.example.test/app`,
      `https://{user}:${'hunter'}2${at}example.test`,
    ]) {
      expect(looksLikeSecret(value), value).toBe(true);
    }
  });

  it('refuses a bearer header with a literal token, and a Slack webhook with a literal token', () => {
    expect(looksLikeSecret(`Bearer ${'abc'}.def.ghi`)).toBe(true);
    expect(looksLikeSecret(['https://hooks.slack.com', 'services', 'T0000', 'B0000', 'x'.repeat(8)].join('/'))).toBe(true);
  });
});

describe('mapping keys', () => {
  it('refuses a mapping key that looks like a credential', () => {
    const key = ['sk', 'live', 'abcdefghijklmnop'].join('_');
    const result = validateIntegration('crm', 'attio', { [key]: 'stage' });
    expect(result).toMatchObject({ ok: false, error: expect.stringMatching(/key looks like a key or token/) });
    expect(validateIntegration('crm', 'attio', { lifecycle_stage: 'stage' }).ok).toBe(true);
  });
});
