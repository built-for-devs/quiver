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

describe('secret check: Stripe prefixes', () => {
  it('refuses card tokens and webhook secrets, and never allows a key prefix in an id shape', () => {
    const body = '1N3T00LkdIwHu7ixt44h1F8k';
    for (const prefix of ['tok', 'sk', 'rk', 'pk', 'whsec']) {
      expect(looksLikeSecret([prefix, body].join('_')), prefix).toBe(true);
    }
  });

  it('accepts the other non-credential object ids', () => {
    for (const prefix of ['ii', 'src', 'ba', 'fee', 'ic', 'sub_sched', 'prc']) {
      const id = [prefix, '1MxvRqLkdIwHu7ixY0xbUcxk'].join('_');
      expect(looksLikeSecret(id), id).toBe(false);
    }
    for (const prefix of ['plan', 'cus', 'prod', 'si']) {
      const id = [prefix, 'NffrFeUfNV2Hib'].join('_');
      expect(looksLikeSecret(id), id).toBe(false);
    }
  });
});

describe('secret check: business tokens', () => {
  it('reads q1 to q4, v1 to v9 and common sales abbreviations as words', () => {
    for (const name of [
      'Q1_Q3_Q4_Owner_Arr_Size_Value_Qtd__c',
      'hs_v3_q2_campaign_zone_q4_q1_created_lost',
      'fy_ytd_mtd_qtd_arr_mrr_sdr_ae_id_rollup',
      'Pipeline_V2_FY_SDR_AE_Id',
    ]) {
      expect(looksLikeSecret(name), name).toBe(false);
    }
  });
});

describe('secret check: PEM blocks', () => {
  it('refuses private keys and other PEM blocks', () => {
    const dashes = '-'.repeat(5);
    for (const label of ['PRIVATE KEY', 'RSA PRIVATE KEY', 'EC PRIVATE KEY', 'OPENSSH PRIVATE KEY', 'ENCRYPTED PRIVATE KEY']) {
      const header = `${dashes}BEGIN ${label}${dashes}`;
      expect(looksLikeSecret(header), label).toBe(true);
      expect(looksLikeSecret(`${header}\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASC`), label).toBe(true);
    }
  });
});

describe('secret check: catch rate per shape', () => {
  const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const LOWER = 'abcdefghijklmnopqrstuvwxyz';
  const DIGITS = '0123456789';
  const shapes: [string, string, number, number][] = [
    ['upper case and digits, 20 to 40', UPPER + DIGITS, 20, 40],
    ['lower case and digits, 20 to 40', LOWER + DIGITS, 20, 40],
    ['hex, 20 to 31', '0123456789abcdef', 20, 31],
    ['upper-case letters, 20 to 40', UPPER, 20, 40],
    ['lower-case letters, 20 to 40', LOWER, 20, 40],
  ];
  for (const [name, alphabet, min, max] of shapes) {
    it(`refuses at least 98% of random ${name} characters`, () => {
      const next = seededRandom(42);
      const samples = Array.from({ length: 1000 }, () => randomString(next, min + Math.floor(next() * (max - min + 1)), alphabet));
      const caught = samples.filter((s) => looksLikeSecret(s)).length;
      expect(caught / samples.length, samples.filter((s) => !looksLikeSecret(s)).slice(0, 5).join(', ')).toBeGreaterThanOrEqual(0.98);
    });
  }

  it('still accepts long single-case field names', () => {
    for (const name of [
      'NUMBEROFEMPLOYEESRANGEBUCKET',
      'LASTMODIFIEDBYINTEGRATIONUSERID',
      'annualrecurringrevenuebyquarter',
      'customerlifetimevalue2024quarter3',
      'opportunityamountinusdconverted',
      'gdprconsenttimestamputc',
      'SFDCLEADSOURCEDETAILWEBINAR',
      'kundennummerexternschluessel',
      'a'.repeat(120),
    ]) {
      expect(looksLikeSecret(name), name).toBe(false);
    }
  });
});

describe('secret check: Stripe id bodies', () => {
  it('accepts each prefix only with its real body length', () => {
    expect(looksLikeSecret(['acct', '1032D82eZvKYlo2C'].join('_'))).toBe(false);
    expect(looksLikeSecret(['price', '1MqCzxLkdIwHu7ixYbCsvZJz'].join('_'))).toBe(false);
    const next = seededRandom(17);
    // A random body of another length is judged like any other value.
    expect(looksLikeSecret(['cus', randomString(next, 24)].join('_'))).toBe(true);
    expect(looksLikeSecret(['price', randomString(next, 20)].join('_'))).toBe(true);
    expect(looksLikeSecret(['acct', randomString(next, 30)].join('_'))).toBe(true);
  });

  it('accepts a valid Stripe id after a word prefix', () => {
    expect(looksLikeSecret(['stripe', 'price', '1MqCzxLkdIwHu7ixYbCsvZJz'].join('_'))).toBe(false);
    expect(looksLikeSecret(['billing.stripe', 'cus', 'NffrFeUfNV2Hib'].join('_'))).toBe(false);
  });
});

describe('secret check: embedded credentials', () => {
  const uuid = ['550e8400', 'e29b', '41d4', 'a716', '446655440000'].join('-');

  it('refuses a dashed UUID anywhere in a value', () => {
    for (const value of [`id_${uuid}`, `contact${uuid}`, `https://api.example.test/v1/keys/${uuid}/rotate`, uuid.toUpperCase()]) {
      expect(looksLikeSecret(value), value).toBe(true);
    }
  });

  it('refuses credentials embedded in a URL', () => {
    const at = '@';
    for (const value of [
      `postgres://admin:${'hunter'}2${at}db.example.test:5432/app`,
      `https://user:${'p4ss'}word${at}example.test/path`,
      `redis://default:${'s3cret'}${at}cache.example.test`,
    ]) {
      expect(looksLikeSecret(value), value).toBe(true);
    }
    expect(looksLikeSecret(`mailto:owner${at}example.test`)).toBe(false);
    expect(looksLikeSecret('https://example.test/user/profile')).toBe(false);
  });

  it('refuses a PEM header in any case', () => {
    const dashes = '-'.repeat(5);
    expect(looksLikeSecret(`${dashes}begin private key${dashes}`)).toBe(true);
    expect(looksLikeSecret(`${dashes}Begin Rsa Private Key${dashes}`)).toBe(true);
  });
});

describe('secret check: short base64', () => {
  const BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

  it('refuses at least 98% of random base64 of 20 to 31 characters that contains / or +', () => {
    const next = seededRandom(42);
    const samples = Array.from({ length: 1000 }, () => {
      const body = randomString(next, 20 + Math.floor(next() * 12), BASE64);
      if (/[+/]/.test(body)) return body;
      const at = Math.floor(next() * body.length);
      return body.slice(0, at) + (next() < 0.5 ? '/' : '+') + body.slice(at + 1);
    });
    const caught = samples.filter((s) => looksLikeSecret(s)).length;
    expect(caught / samples.length, samples.filter((s) => !looksLikeSecret(s)).slice(0, 5).join(', ')).toBeGreaterThanOrEqual(0.98);
  });

  it('still accepts paths made of words', () => {
    for (const path of ['contact/properties/email', 'Contact/Properties/Email', 'deals/123456/line_items', 'api/v2/accounts/fields']) {
      expect(looksLikeSecret(path), path).toBe(false);
    }
  });
});

describe('secret check: URL placeholders and base64url', () => {
  it('accepts URL userinfo made only of {…} or {{…}} placeholders', () => {
    const at = '@';
    for (const value of [
      `https://{user}:{password}${at}api.example.test/v1`,
      `postgres://{{db_user}}:{{db_password}}${at}db.example.test:5432/app`,
      `https://{user}:{{token}}${at}example.test`,
    ]) {
      expect(looksLikeSecret(value), value).toBe(false);
    }
    expect(looksLikeSecret(`https://{user}:${'hunter'}2${at}example.test`)).toBe(true);
  });

  it('refuses at least 98% of random base64url of 20 to 31 characters that contains - or _', () => {
    const URL_SAFE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    const next = seededRandom(42);
    const samples = Array.from({ length: 1000 }, () => {
      const body = randomString(next, 20 + Math.floor(next() * 12), URL_SAFE);
      if (/[-_]/.test(body)) return body;
      const at = Math.floor(next() * body.length);
      return body.slice(0, at) + (next() < 0.5 ? '-' : '_') + body.slice(at + 1);
    });
    const caught = samples.filter((s) => looksLikeSecret(s)).length;
    expect(caught / samples.length, samples.filter((s) => !looksLikeSecret(s)).slice(0, 5).join(', ')).toBeGreaterThanOrEqual(0.98);
  });

  it('still accepts snake_case and kebab-case names with digits and mixed case', () => {
    for (const name of [
      'Custom_Field_2024_Q1_Revenue',
      'first-touch-utm-campaign-2025',
      'Lead_Score_V2_Enterprise_Accounts',
      'billing-address-line2-override',
      'Opportunity_Stage_3_Entered_At',
      'event-properties-plan-tier-v3',
      'HubSpot_Owner_Assigned_Date_Time',
    ]) {
      expect(looksLikeSecret(name), name).toBe(false);
    }
  });
});
