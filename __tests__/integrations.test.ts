/**
 * Tests for the integrations config: validation (lib/integrations/config.ts),
 * the MCP tools get_integrations / set_integrations (mcp/tools/integrations.ts),
 * and the settings storage behind it (lib/db/workspace-settings.ts).
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@modelcontextprotocol/sdk/server/mcp.js', () => {
  class MockMcpServer {
    handlers = new Map<string, (args: unknown) => unknown>();
    tool(name: string, ...rest: unknown[]) {
      this.handlers.set(name, rest[rest.length - 1] as (args: unknown) => unknown);
    }
  }
  return { McpServer: MockMcpServer };
});

const store = { config: {} as Record<string, unknown> };
vi.mock('@/lib/db/integrations', () => ({
  getIntegrations: vi.fn(async () => store.config),
  setIntegration: vi.fn(async (category: string, entry: unknown) => {
    store.config = { ...store.config, [category]: entry };
    return store.config;
  }),
  removeIntegration: vi.fn(async (category: string) => {
    const { [category]: _gone, ...rest } = store.config;
    store.config = rest;
    return rest;
  }),
  IntegrationLimitError: class IntegrationLimitError extends Error {},
}));

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { registerIntegrationTools } from '@/mcp/tools/integrations';
import { categoryEntry, looksLikeSecret, parseIntegrations, validateIntegration } from '@/lib/integrations/config';
import { READ_ONLY_TOOLS } from '@/mcp/lib/read-only-tools';

type Result = { content: { text: string }[]; isError?: boolean };
function handler(name: string) {
  const server = new McpServer({ name: 't', version: '0' }) as unknown as { handlers: Map<string, (a: unknown) => Promise<Result>> };
  registerIntegrationTools(server as unknown as McpServer);
  return server.handlers.get(name)!;
}

beforeEach(() => {
  store.config = {};
  vi.clearAllMocks();
});

describe('validateIntegration', () => {
  it('accepts slugs and a text mapping', () => {
    expect(validateIntegration('crm', 'attio', { lifecycle_stage: ' stage ' })).toEqual({
      ok: true,
      entry: { tool: 'attio', fields: { lifecycle_stage: 'stage' } },
    });
  });

  it('refuses bad slugs, non-text mappings and anything that looks like a credential', () => {
    expect(validateIntegration('CRM!', 'attio', {}).ok).toBe(false);
    expect(validateIntegration('crm', 'Attio CRM', {}).ok).toBe(false);
    expect(validateIntegration('crm', 'attio', { stage: 5 }).ok).toBe(false);
    expect(validateIntegration('crm', 'attio', { key: 'sk_live_abcdefghijklmnop' }).ok).toBe(false);
  });

  it('accepts real field names and object ids', () => {
    for (const name of [
      'hs_latest_sequence_enrolled_date',
      'hs_analytics_first_touch_converting_campaign',
      'properties.hs_analytics_first_touch_converting_campaign',
      'custom_field_lifecycle_stage_entered_at_2024',
      'Lifecycle Stage Entered Date And Time Of Last Change',
      'LeadScoreVersion2ForEnterpriseAccounts',
      'CustomerLifetimeValue2024Quarter3',
      'Q3FY2024ForecastCategoryNameLong',
      'address1line2street3unit4city5',
      'Annual_Contract_Value_Renewal_Forecast__c',
      'price_1MoBy5LkdIwHu7ixZhnattbh',
      'prod_NWjs8kKbJWmuuc',
      'cus_NffrFeUfNV2Hib',
      'sub_1MowQVLkdIwHu7ixeRlqHVzs',
      'pi_3MtwBwLkdIwHu7ix28a3tqPa',
      'ch_3MmlLrLkdIwHu7ix0snN0B15',
      'in_1MtHbELkdIwHu7ixl4OzzPMv',
    ]) {
      expect(looksLikeSecret(name), name).toBe(false);
      expect(validateIntegration('crm', 'hubspot', { stage: name }).ok, name).toBe(true);
    }
  });

  it('refuses keys, tokens and webhook URLs', () => {
    for (const token of [
      'sk_live_abcdefghijklmnop',
      'sk_test_51MoBy5LkdIwHu7ix',
      'ghp_A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8',
      'github_pat_11ABCDEFG0123456789_abcdefghijklmnopqrstuvwxyz',
      'xoxb-1234567890-abcdefghij',
      'AKIAIOSFODNN7EXAMPLE',
      'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
      'dGhpcyBpcyBhIGxvbmcgYmFzZTY0IHNlY3JldCBrZXkgdmFsdWU+Lw==',
      // Webhook-shaped URLs are built here, so no webhook literal is committed.
      ['https://hooks.slack.com', 'services', 'T0000', 'B0000', 'x'.repeat(8)].join('/'),
      ['hooks.slack.com', 'services', 'T1111', 'B1111', 'y'.repeat(8)].join('/'),
      'Bearer abc.def.ghi',
      'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.abc',
      '123e4567-e89b-12d3-a456-426614174000',
      'aB3dE5fG7hJ9kL1mN3pQ5rS7tU9vW1xY3z',
      'xkqzjvbnwmplrtsdfghcxzqk',
      'QWXZKJVBNMPLRTSDFGHCXZQK',
      '839472938472938472938472',
    ]) {
      expect(looksLikeSecret(token), token).toBe(true);
    }
  });

  it('reads leniently', () => {
    expect(parseIntegrations({ crm: { tool: 'attio', fields: { a: 'b', c: 1 } }, 'Bad!': {}, email: { tool: 5 } })).toEqual({
      crm: { tool: 'attio', fields: { a: 'b' } },
    });
    expect(parseIntegrations('nope')).toEqual({});
  });
});

describe('set_integrations / get_integrations', () => {
  it('writes one category and reads it back', async () => {
    const set = await handler('set_integrations')({ category: 'crm', tool: 'attio', fields: { lifecycle_stage: 'stage' } });
    expect(set.isError).not.toBe(true);
    const one = JSON.parse((await handler('get_integrations')({ category: 'crm' })).content[0].text);
    expect(one).toEqual({ category: 'crm', configured: true, tool: 'attio', fields: { lifecycle_stage: 'stage' } });
    const missing = JSON.parse((await handler('get_integrations')({ category: 'email' })).content[0].text);
    expect(missing).toEqual({ category: 'email', configured: false });
  });

  it('removes a category', async () => {
    store.config = { crm: { tool: 'attio', fields: {} } };
    const result = await handler('set_integrations')({ category: 'crm', remove: true });
    expect(JSON.parse(result.content[0].text)).toEqual({});
  });

  it('refuses invalid input with a message', async () => {
    expect((await handler('set_integrations')({ category: 'crm' })).isError).toBe(true);
    expect((await handler('set_integrations')({ category: 'crm', tool: 'attio', fields: { k: 'xoxb_1234567890abcdef' } })).isError).toBe(true);
  });

  it('is readable with the read-only key and writable only with full access', () => {
    expect(READ_ONLY_TOOLS.has('get_integrations')).toBe(true);
    expect(READ_ONLY_TOOLS.has('set_integrations')).toBe(false);
  });
});

describe('reserved and inherited category names', () => {
  it('refuses reserved names on write', () => {
    for (const name of ['__proto__', 'constructor', 'prototype', 'hasownproperty', 'tostring', 'valueof']) {
      const result = validateIntegration(name, 'attio', {});
      expect(result.ok).toBe(false);
    }
    expect(validateIntegration('constructor', 'attio', {})).toMatchObject({ ok: false, error: expect.stringMatching(/reserved/) });
  });

  it('never reads an inherited property as a category or a field mapping', () => {
    const stored = JSON.parse('{"__proto__": {"tool": "evil", "fields": {}}, "constructor": {"tool": "x", "fields": {}}, "crm": {"tool": "attio", "fields": {"__proto__": "x", "stage": "lifecycle"}}}');
    const parsed = parseIntegrations(stored);
    expect(Object.keys(parsed)).toEqual(['crm']);
    expect(Object.getPrototypeOf(parsed.crm.fields)).toBe(null);
    expect(Object.hasOwn(parsed.crm.fields, '__proto__')).toBe(false);
    expect(parsed.crm.fields.stage).toBe('lifecycle');
    expect(categoryEntry(parsed, 'constructor')).toBeNull();
    expect(categoryEntry(parsed, 'toString')).toBeNull();
    expect(categoryEntry(parsed, 'crm')).toEqual(parsed.crm);
  });

  it('refuses a reserved field-mapping key', () => {
    expect(validateIntegration('crm', 'attio', { __proto__x: 'ok' }).ok).toBe(true);
    expect(validateIntegration('crm', 'attio', JSON.parse('{"__proto__": "x"}')).ok).toBe(false);
  });
});
