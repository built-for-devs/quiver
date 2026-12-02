/**
 * The secret check accepts every name in a corpus of real field names from
 * the tools a mapping points at (__tests__/fixtures/field-names.ts).
 */
import { describe, it, expect } from 'vitest';
import { looksLikeSecret, validateIntegration } from '@/lib/integrations/config';
import { FIELD_NAME_CORPUS } from './fixtures/field-names';

describe('field-name corpus', () => {
  it('has at least 200 distinct names', () => {
    expect(new Set(FIELD_NAME_CORPUS).size).toBeGreaterThanOrEqual(200);
  });

  it('refuses none of them', () => {
    const refused = FIELD_NAME_CORPUS.filter((name) => looksLikeSecret(name));
    expect(refused).toEqual([]);
    for (const name of FIELD_NAME_CORPUS) expect(validateIntegration('crm', 'hubspot', { field: name }).ok, name).toBe(true);
  });
});
