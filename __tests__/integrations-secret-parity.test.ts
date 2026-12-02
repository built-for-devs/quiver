/**
 * Secret check: credential prefixes, allow-list shapes, URLs with numeric
 * ids and random mixed-case strings (lib/integrations/config.ts).
 */
import { describe, it, expect } from 'vitest';
import { looksLikeSecret, validateIntegration } from '@/lib/integrations/config';

/** A seeded generator, so the random-string sample is the same on every run. */
function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}

const ALPHANUMERIC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const HEX = '0123456789abcdef';

function randomString(next: () => number, length: number, alphabet = ALPHANUMERIC): string {
  return Array.from({ length }, () => alphabet[Math.floor(next() * alphabet.length)]).join('');
}

describe('secret check: credential prefixes', () => {
  it('refuses AWS ids with every IAM prefix, upper case only', () => {
    for (const prefix of ['AKIA', 'ASIA', 'AGPA', 'AIDA', 'AIPA', 'ANVA', 'ABIA']) {
      expect(looksLikeSecret(`${prefix}IOSFODNN7EXAMPLE`), prefix).toBe(true);
    }
    // Lower case is not an AWS id: the rule is case-sensitive.
    expect(looksLikeSecret('akiaregionsalesterritory')).toBe(false);
  });

  it('refuses npm, Google, Mailgun, Linear, Notion and Twilio keys', () => {
    for (const token of [
      'npm_abcdefghijklmnopqrstuvwxyz0123456789',
      'AIzaSyA1234567890abcdefghijklmnopqrstuv',
      `key-${'0123456789abcdef'.repeat(2)}`,
      `lin_api_${'aB3dE5fG7h'.repeat(4)}`,
      `ntn_${'aB3dE5fG7h'.repeat(4)}`,
      `SK${'0123456789abcdef'.repeat(2)}`,
    ]) {
      expect(looksLikeSecret(token), token).toBe(true);
    }
  });

  it('refuses every Slack token family', () => {
    for (const prefix of ['xoxb', 'xoxp', 'xoxa', 'xoxr', 'xoxs', 'xoxe', 'xoxc', 'xoxd', 'xapp']) {
      expect(looksLikeSecret(`${prefix}-1234567890-abcdefghij`), prefix).toBe(true);
    }
  });

  it('finds a key inside a header, a query string or an assignment', () => {
    for (const value of [
      'key=sk_live_abcdefgh12345',
      'https://api.example.test/v1?token=ghp_abcdefghijklmnopqrstuvwxyz0123',
      'Authorization: lin_api_aB3dE5fG7haB3dE5fG7haB3dE5fG7h',
    ]) {
      expect(looksLikeSecret(value), value).toBe(true);
    }
  });

  it('accepts field names that only start like a prefix', () => {
    for (const name of ['pk_customer_id', 'sk-product-category', 'key-account-owner', 'npm_package_name', 'SKU_variant_code']) {
      expect(looksLikeSecret(name), name).toBe(false);
    }
  });
});

describe('secret check: allow-listed shapes still judge the body', () => {
  it('refuses a random body behind a HubSpot prefix or a Salesforce suffix', () => {
    const next = seededRandom(7);
    expect(looksLikeSecret(`hs_${randomString(next, 28)}`)).toBe(true);
    expect(looksLikeSecret(`${randomString(next, 28)}__c`)).toBe(true);
  });

  it('accepts Stripe object ids only in the strict id shape', () => {
    for (const id of [
      'price_1MoBy5LkdIwHu7ixZhnattbh',
      'cus_NffrFeUfNV2Hib',
      'tok_1N3T00LkdIwHu7ixt44h1F8k',
      'cn_1MxvRqLkdIwHu7ixY0xbUcxk',
      'cs_test_a1YS1URlnyQCN5fUUduORoQ7Pw41PJqDWkIVQCpJPqkfIhd6tVY8XB1OLY',
      'cs_live_b1Fe2xdIwGHu7ixY0xbUcxkLkdIwHu7ixZhnattbhLkd',
    ]) {
      expect(looksLikeSecret(id), id).toBe(false);
    }
    const next = seededRandom(11);
    // Too long for an object id: judged like any other value.
    expect(looksLikeSecret(`price_${randomString(next, 48)}`)).toBe(true);
  });
});

describe('secret check: URLs', () => {
  it('accepts URLs whose path holds numeric record ids', () => {
    for (const url of [
      'https://app.hubspot.com/contacts/12345678/record/0-1/98765432101234',
      'https://api.example.com/v2/accounts/1234567890123456789012/fields',
      'https://example.lightning.force.com/lightning/r/Account/001000000000000000/view',
    ]) {
      expect(looksLikeSecret(url), url).toBe(false);
    }
  });

  it('refuses a URL that carries a random path segment', () => {
    const next = seededRandom(3);
    expect(looksLikeSecret(`https://discord.example/api/webhooks/123456789012345678/${randomString(next, 40)}`)).toBe(true);
  });
});

describe('secret check: random strings', () => {
  it('refuses nearly all 20 to 40 character mixed-case random strings', () => {
    const next = seededRandom(42);
    const samples = Array.from({ length: 500 }, () => randomString(next, 20 + Math.floor(next() * 21)));
    const missed = samples.filter((s) => !looksLikeSecret(s));
    expect(missed.length / samples.length, missed.slice(0, 5).join(', ')).toBeLessThanOrEqual(0.005);
  });

  it('refuses random hex runs of 32 or more', () => {
    const next = seededRandom(5);
    for (let i = 0; i < 50; i += 1) expect(looksLikeSecret(randomString(next, 32, HEX))).toBe(true);
  });

  it('accepts camelCase and PascalCase field names', () => {
    for (const name of [
      'LeadScoreVersion2ForEnterpriseAccounts',
      'CustomerLifetimeValue2024Quarter3',
      'Q3FY2024ForecastCategoryNameLong',
      'IOSAppVersionIDForUSUsers',
      'firstTouchAttributionCampaignName',
      'numberOfEmployeesRangeBucket',
      'LastModifiedByIntegrationUserId',
      'NUMBEROFEMPLOYEESRANGEBUCKET',
      'shippingAddressLine2Override',
      'fechaDeCreacionDelContacto',
      'KundennummerExternSchluessel',
      'kpiMRRGrowthYoYPct',
      'EBITDAForecastFY25Adjusted',
    ]) {
      expect(looksLikeSecret(name), name).toBe(false);
      expect(validateIntegration('crm', 'hubspot', { field: name }).ok, name).toBe(true);
    }
  });
});

describe('secret check: letter pairs', () => {
  it('scores words high and random letters low', async () => {
    const { commonPairShare } = await import('@/lib/integrations/secret-like');
    expect(commonPairShare('fechaDeCreacionDelContacto')).toBeGreaterThan(0.9);
    expect(commonPairShare('QxWvZkJqPyBnMtLrHsGd')).toBeLessThan(0.2);
    // Acronyms and too-short runs are not judged on pairs.
    expect(commonPairShare('MRRARRNRR')).toBe(1);
    expect(commonPairShare('Ab')).toBe(1);
  });
});

describe('secret check: reference examples', () => {
  it('accepts these field names and paths', () => {
    for (const name of [
      'Opportunity.Primary_Campaign_Source__r.Name',
      'utm_campaign_source_medium_content_term_2025',
      'contact/properties/email',
      'hs_email_last_send_date_for_marketing_campaign_2024',
      'Custom_Field_2024_Q1_Revenue__c',
      'a'.repeat(120),
    ]) {
      expect(looksLikeSecret(name), name).toBe(false);
    }
  });

  it('refuses these keys', () => {
    for (const token of [
      // Mailchimp-shaped (32 hex, a datacenter suffix), built here so no key-shaped literal is committed.
      ['5f2b8c1d9e7a4b3c', '6d0e1f2a3b4c5d6e'].join('') + '-us6',
      'Zm9vYmFyYmF6cXV4cXV1eGNvcmdlZ3JhdWx0MTIz',
      'q3Vb+Lr8/Zk2Tn9xW4yPs7Hd1Fg6Jm0Qc5Ra2Ue8Iw=',
      'a8F3kL9mQ2xZ7pR4tW1vB6nC0dE5gH8j',
      '0123456789abcdef0123456789abcdef',
      'QWERTYUIOPASDFGHJKLZXCVB',
      'hzqplmnrkbxtwvcdgjsfrtyp',
      'sk-proj-AbCdEf1234567890GhIjKl',
      'glpat-abcdefghij1234567890',
    ]) {
      expect(looksLikeSecret(token), token).toBe(true);
    }
  });
});
