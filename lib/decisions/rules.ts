/**
 * Decision rules (lib/decisions/rules.ts)
 *
 * What it does: The pure rules for decisions: the four types, the status
 *   lifecycle, what a valid new decision and a valid answer look like, and
 *   which answers count as a yes. Shared by the MCP tools and
 *   lib/db/decisions.ts, so every path refuses the same things with the
 *   same words.
 *
 *   Types:
 *     yes_no            publish, send, file: answer `yes` or `no`
 *     pick_one          `options` holds the candidates; answer one option key
 *     answer            free text that feeds the originating skill
 *     yes_with_changes  `yes`, `no`, or `yes_with_changes` with a note that
 *                       goes back to the skill for a redraft
 *   Any pending decision can also be answered `yes_with_changes` with a note.
 *
 *   Lifecycle: pending -> answered (a person) -> done | failed (the agent
 *   carrying it out). Nothing moves backwards.
 *
 * What it reads from: nothing. Pure and client-safe.
 *
 * Edge cases:
 *   - Option keys are slugs; a pick_one answer must name one of them.
 *   - Text caps are refusals, never cuts.
 */

import { z } from 'zod';
import { MAX_AGENT_JSON_BYTES, withinJsonCap } from '@/lib/json-size';

export const DECISION_TYPES = ['yes_no', 'pick_one', 'answer', 'yes_with_changes'] as const;
export type DecisionType = (typeof DECISION_TYPES)[number];

export const DECISION_STATUSES = ['pending', 'answered', 'done', 'failed'] as const;
export type DecisionStatus = (typeof DECISION_STATUSES)[number];

export const ANSWER_CHOICES = ['yes', 'no', 'yes_with_changes', 'pick', 'text'] as const;

export const MAX_QUESTION_CHARS = 500;
export const MAX_DECISION_TEXT_CHARS = 10_000;
export const MAX_OPTIONS = 10;
export const MAX_COMMENT_CHARS = 5_000;
export const OPTION_KEY = /^[a-z0-9][a-z0-9_-]{0,39}$/;

export function isDecisionType(value: unknown): value is DecisionType {
  return typeof value === 'string' && (DECISION_TYPES as readonly string[]).includes(value);
}

export function isDecisionStatus(value: unknown): value is DecisionStatus {
  return typeof value === 'string' && (DECISION_STATUSES as readonly string[]).includes(value);
}

const optionSchema = z.object({
  key: z.string().regex(OPTION_KEY, 'Option keys are lowercase slugs, e.g. "option-a"'),
  label: z.string().trim().min(1).max(300),
  detail: z.string().max(MAX_DECISION_TEXT_CHARS).optional(),
});
export type DecisionOption = z.infer<typeof optionSchema>;

const httpUrl = z
  .string()
  .trim()
  .max(2000)
  .refine((v) => /^https?:\/\//i.test(v), 'Use an http(s) URL');

export const newDecisionSchema = z
  .object({
    type: z.enum(DECISION_TYPES).default('yes_no'),
    question: z.string().trim().min(1).max(MAX_QUESTION_CHARS),
    summary: z.string().max(MAX_DECISION_TEXT_CHARS).optional(),
    skill: z.string().trim().max(100).optional(),
    artifactId: z.string().trim().min(1).max(100).optional(),
    contentId: z.string().trim().min(1).max(100).optional(),
    evidenceUrl: httpUrl.optional(),
    recommend: z.string().max(300).optional(),
    reason: z.string().max(MAX_DECISION_TEXT_CHARS).optional(),
    /** The rubric score out of 10 (rubric total / max * 10), as the rubrics and conventions put it. */
    score: z.number().finite().min(0).max(10).optional(),
    options: z.array(optionSchema).max(MAX_OPTIONS).optional(),
    action: z
      .object({ skill: z.string().trim().min(1).max(100), params: z.record(z.string(), z.unknown()).optional() })
      .optional(),
    idempotencyKey: z.string().trim().min(1).max(200).optional(),
  })
  .superRefine((value, ctx) => {
    if (value.type === 'pick_one') {
      if (!value.options || value.options.length < 2) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['options'], message: 'A pick_one decision needs at least two options.' });
      } else if (new Set(value.options.map((o) => o.key)).size !== value.options.length) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['options'], message: 'Option keys must be unique.' });
      }
    } else if (value.options && value.options.length > 0) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['options'], message: 'Only a pick_one decision has options.' });
    }
    if (JSON.stringify(value.action ?? {}).length > MAX_DECISION_TEXT_CHARS) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['action'], message: 'action is too large.' });
    }
    if (value.action?.params !== undefined && !withinJsonCap(value.action.params)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['action', 'params'], message: `action.params is over ${MAX_AGENT_JSON_BYTES / 1024} KB serialized.` });
    }
  });
export type NewDecisionInput = z.input<typeof newDecisionSchema>;
export type NewDecision = z.output<typeof newDecisionSchema>;

export const answerSchema = z.object({
  choice: z.enum(ANSWER_CHOICES),
  /** pick_one: the option key. answer: the reply. */
  text: z.string().max(MAX_DECISION_TEXT_CHARS).optional(),
  note: z.string().max(MAX_DECISION_TEXT_CHARS).optional(),
});
export type DecisionAnswer = z.infer<typeof answerSchema>;

export type AnswerCheck = { ok: true; answer: DecisionAnswer } | { ok: false; error: string };

/** Whether `answer` is a valid answer to a decision of `type` with `options`. */
export function checkAnswer(type: string, options: unknown, raw: unknown): AnswerCheck {
  const parsed = answerSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: 'answer is { choice, text?, note? } with choice one of yes, no, yes_with_changes, pick, text.' };
  const answer = parsed.data;
  const note = answer.note?.trim();
  if (answer.choice === 'yes_with_changes') {
    if (!note) return { ok: false, error: 'yes_with_changes needs a note saying what to change.' };
    return { ok: true, answer: { choice: 'yes_with_changes', note } };
  }
  switch (type) {
    case 'yes_no':
    case 'yes_with_changes':
      if (answer.choice !== 'yes' && answer.choice !== 'no') return { ok: false, error: 'Answer yes or no (or yes_with_changes with a note).' };
      return { ok: true, answer: { choice: answer.choice, ...(note ? { note } : {}) } };
    case 'pick_one': {
      if (answer.choice !== 'pick') return { ok: false, error: 'Answer a pick_one decision with choice "pick" and the option key as text.' };
      const keys = readOptions(options).map((o) => o.key);
      const key = answer.text?.trim() ?? '';
      if (!keys.includes(key)) return { ok: false, error: `Pick one of: ${keys.join(', ')}.` };
      return { ok: true, answer: { choice: 'pick', text: key, ...(note ? { note } : {}) } };
    }
    case 'answer': {
      const reply = answer.text?.trim();
      if (answer.choice !== 'text' || !reply) return { ok: false, error: 'Answer an answer decision with choice "text" and the reply as text.' };
      return { ok: true, answer: { choice: 'text', text: reply, ...(note ? { note } : {}) } };
    }
    default:
      return { ok: false, error: 'Unknown decision type.' };
  }
}

/** Stored options, read leniently. */
export function readOptions(stored: unknown): DecisionOption[] {
  if (!Array.isArray(stored)) return [];
  return stored.flatMap((o) => {
    const parsed = optionSchema.safeParse(o);
    return parsed.success ? [parsed.data] : [];
  });
}

/** A stored answer, read leniently. */
export function readAnswer(stored: unknown): DecisionAnswer | null {
  const parsed = answerSchema.safeParse(stored);
  return parsed.success ? parsed.data : null;
}

export const completeSchema = z
  .object({
    resultUrl: httpUrl.optional(),
    error: z.string().trim().min(1).max(MAX_DECISION_TEXT_CHARS).optional(),
    note: z.string().trim().min(1).max(MAX_DECISION_TEXT_CHARS).optional(),
  })
  .refine((v) => !(v.resultUrl && v.error), 'Send result_url or error, not both.');

