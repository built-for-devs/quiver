/**
 * Artifact scores (lib/artifacts/score.ts)
 *
 * What it does: The shape of the rubric score a scorer records on an
 *   artifact (MCP `update_artifact` with `score`), and how it is read back.
 *   One score per artifact, the latest, stored in `Artifact.score`.
 *
 *     { value, max, rubric_output_type, reason, sure_no_hits: [], scoredAt, scoredBy }
 *
 * What it reads from: nothing. Pure and client-safe.
 *
 * Edge cases:
 *   - `value` is between 0 and `max`; `max` is positive.
 *   - A stored score of the wrong shape reads as null rather than throwing.
 */

import { z } from 'zod';

export const artifactScoreSchema = z
  .object({
    value: z.number().finite().min(0),
    max: z.number().finite().positive().max(1000),
    rubric_output_type: z.string().trim().min(1).max(64),
    reason: z.string().trim().max(2000).optional(),
    sure_no_hits: z.array(z.string().trim().min(1).max(500)).max(50).optional(),
  })
  .refine((s) => s.value <= s.max, 'value is at most max');

export type ArtifactScoreInput = z.infer<typeof artifactScoreSchema>;

export interface StoredArtifactScore extends ArtifactScoreInput {
  sure_no_hits: string[];
  scoredAt: string;
  scoredBy: string;
}

export function toStoredScore(input: ArtifactScoreInput, scoredBy: string, now: Date = new Date()): StoredArtifactScore {
  return { ...input, sure_no_hits: input.sure_no_hits ?? [], scoredAt: now.toISOString(), scoredBy };
}

export function readArtifactScore(stored: unknown): StoredArtifactScore | null {
  const parsed = artifactScoreSchema.safeParse(stored);
  if (!parsed.success || !stored || typeof stored !== 'object') return null;
  const raw = stored as Record<string, unknown>;
  return {
    ...parsed.data,
    sure_no_hits: parsed.data.sure_no_hits ?? [],
    scoredAt: typeof raw.scoredAt === 'string' ? raw.scoredAt : '',
    scoredBy: typeof raw.scoredBy === 'string' ? raw.scoredBy : '',
  };
}
