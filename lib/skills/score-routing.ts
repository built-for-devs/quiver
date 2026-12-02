/**
 * Rubric score lines (lib/skills/score-routing.ts)
 *
 * What it does: What a save does with the score a skill reports. The skill
 *   scores its draft and passes `score`; the rubric's `high` and `low` lines
 *   decide, in code:
 *
 *     above high        saved for review
 *     between the lines saved for review, and a yes_no decision opened
 *     below low         saved as a draft, and a redraft decision opened
 *
 *   Both lines are on the rubric's own scale: 0 to 10 when `high` is 10 or
 *   less (the shipped rubrics: "score out of 10 is total / max * 10"), else
 *   0 to 100. A score equal to a line is between the lines.
 *
 * What it reads from: nothing. Pure.
 *
 * What it produces: `routeScore`, `shippedThresholds`, `scoreDecisionKey`, `scoreDecisionKeyPrefix`,
 *   `SCORE_OUTCOMES`.
 */

import matter from 'gray-matter';

export const SCORE_OUTCOMES = ['above_high', 'between', 'below_low'] as const;
export type ScoreOutcome = (typeof SCORE_OUTCOMES)[number];

export interface Thresholds {
  high: number;
  low: number;
}

export interface ScoreRoute {
  outcome: ScoreOutcome;
  /** The score on the rubric's scale, rounded to one decimal. */
  scaled: number;
  scale: 10 | 100;
  /** The score out of 10, one decimal, for the decision's `score` field (as the rubrics and conventions put it). */
  out_of_10: number;
  status: 'review' | 'draft';
}

export function routeScore(score: { value: number; max: number }, lines: Thresholds): ScoreRoute {
  const scale: 10 | 100 = lines.high <= 10 ? 10 : 100;
  const ratio = score.max > 0 ? score.value / score.max : 0;
  const scaled = Math.round(ratio * scale * 10) / 10;
  const outcome: ScoreOutcome = scaled > lines.high ? 'above_high' : scaled < lines.low ? 'below_low' : 'between';
  return {
    outcome,
    scaled,
    scale,
    out_of_10: Math.round(ratio * 100) / 10,
    status: outcome === 'below_low' ? 'draft' : 'review',
  };
}

/** `high` and `low` from a shipped rubric file's frontmatter, or null. */
export function shippedThresholds(rubricMarkdown: string): Thresholds | null {
  try {
    const data = matter(rubricMarkdown).data as Record<string, unknown>;
    const high = Number(data.high);
    const low = Number(data.low);
    if (!Number.isFinite(high) || !Number.isFinite(low) || low >= high || low < 0 || high > 100) return null;
    return { high, low };
  } catch {
    return null;
  }
}

/** The prefix every score decision key for an artifact starts with. */
export function scoreDecisionKeyPrefix(artifactId: string): string {
  return `score:${artifactId}:`;
}

/** One open decision per artifact and outcome: asking again while it is pending or answered returns it. */
export function scoreDecisionKey(artifactId: string, outcome: ScoreOutcome): string {
  return `${scoreDecisionKeyPrefix(artifactId)}${outcome}`;
}
