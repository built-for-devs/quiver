/** Tests for the stored rubric score on artifacts (lib/artifacts/score.ts). */

import { describe, it, expect } from 'vitest';
import { artifactScoreSchema, readArtifactScore, toStoredScore } from '@/lib/artifacts/score';

describe('artifact score', () => {
  it('validates value against max and the output type', () => {
    expect(artifactScoreSchema.safeParse({ value: 8, max: 10, rubric_output_type: 'content-draft' }).success).toBe(true);
    expect(artifactScoreSchema.safeParse({ value: -1, max: 10, rubric_output_type: 'x' }).success).toBe(false);
    expect(artifactScoreSchema.safeParse({ value: 1, max: 0, rubric_output_type: 'x' }).success).toBe(false);
    expect(artifactScoreSchema.safeParse({ value: 1, max: 10, rubric_output_type: '' }).success).toBe(false);
  });

  it('round-trips through storage and reads a bad value as null', () => {
    const stored = toStoredScore({ value: 4, max: 5, rubric_output_type: 'launch', sure_no_hits: ['Invents a stat'] }, 'agent:t', new Date('2026-11-27T00:00:00Z'));
    expect(readArtifactScore(stored)).toEqual({ ...stored });
    expect(readArtifactScore({ value: 'high' })).toBeNull();
    expect(readArtifactScore(null)).toBeNull();
  });
});
