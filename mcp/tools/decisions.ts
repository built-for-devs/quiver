/**
 * MCP decision tools (mcp/tools/decisions.ts)
 *
 * Decisions are questions a skill or the agent puts to a person: publish
 * this (yes_no), which of these (pick_one), what should I do (answer), or
 * approve with changes (yes_with_changes). The agent creates and completes
 * them; a person answers them with answer_decision. All rules live in
 * lib/decisions/*; this file maps tool arguments onto lib/decisions/service.ts.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { getDecision, listDecisions, PENDING_DECISION_CAP } from '@/lib/db/decisions';
import { answerExistingDecision, completeExistingDecision, raiseDecision } from '@/lib/decisions/service';
import { DECISION_STATUSES, DECISION_TYPES, readAnswer, readOptions } from '@/lib/decisions/rules';
import { text, error } from '../lib/response.js';

/** Who MCP writes are recorded as. */
const MCP_ACTOR = 'mcp';

type DecisionRow = NonNullable<Awaited<ReturnType<typeof getDecision>>>;

function summarize(d: DecisionRow) {
  return {
    id: d.id,
    type: d.type,
    status: d.status,
    question: d.question,
    summary: d.summary,
    skill: d.skill,
    created_by: d.createdBy,
    artifact_id: d.artifactId,
    content_id: d.contentId,
    evidence_url: d.evidenceUrl,
    recommend: d.recommend,
    reason: d.reason,
    score: d.score,
    options: readOptions(d.options),
    action: d.action,
    answer: readAnswer(d.answer),
    answered_by: d.answeredBy,
    answered_at: d.answeredAt,
    result_url: d.resultUrl,
    error: d.error,
    completed_at: d.completedAt,
    completion_note: d.completionNote,
    created_at: d.createdAt,
  };
}

export const createDecisionArgs = {
  type: z.enum(DECISION_TYPES).optional().describe('yes_no (default), pick_one, answer, or yes_with_changes'),
  question: z.string().describe('The question, one line'),
  summary: z.string().optional().describe('What the person needs to know to answer'),
  skill: z.string().optional().describe('The skill raising it'),
  artifact_id: z.string().optional().describe('The artifact this decision is about'),
  content_id: z.string().optional().describe('The content piece this decision is about'),
  evidence_url: z.string().optional().describe('A link to the evidence'),
  recommend: z.string().optional().describe('Your recommendation, e.g. "yes" or an option key'),
  reason: z.string().optional().describe('Why you recommend it'),
  score: z.number().optional().describe('The rubric score of the output out of 10 (rubric total / max * 10)'),
  options: z
    .array(z.object({ key: z.string(), label: z.string(), detail: z.string().optional() }))
    .optional()
    .describe('pick_one: the candidates (at least two), each with a slug key'),
  action: z
    .object({ skill: z.string(), params: z.record(z.string(), z.unknown()).optional() })
    .optional()
    .describe('What carrying out a yes runs: { skill, params }'),
  idempotency_key: z
    .string()
    .optional()
    .describe('A key per run and artifact; a repeat create with the same key returns the existing decision. Keys starting "auto:" or "score:" or containing "#" are reserved for keys Quiver builds; "<run id>:lock-expired" is the shared key for the decision about a dead run.'),
};

export function registerDecisionTools(server: McpServer) {
  server.tool(
    'create_decision',
    `Ask a person for a decision. Public actions (publish, send, post, file) always become a decision. The person answers with answer_decision; answered decisions are carried out and closed with complete_decision. The same decision asked twice while the first is still open returns the first one: Quiver keys it on its type, question, artifact, content, action and options. Open means pending, or also answered when the decision is about an artifact, content or action; a recurring question about none of those is asked again once the last one was answered. Pass your own idempotency_key to dedupe across every status instead. The workspace holds at most ${PENDING_DECISION_CAP} pending decisions; past that the call is refused with pending_decision_cap.`,
    createDecisionArgs,
    async (args) => {
      try {
        const result = await raiseDecision(
          {
            type: args.type,
            question: args.question,
            summary: args.summary,
            skill: args.skill,
            artifactId: args.artifact_id,
            contentId: args.content_id,
            evidenceUrl: args.evidence_url,
            recommend: args.recommend,
            reason: args.reason,
            score: args.score,
            options: args.options,
            action: args.action,
            idempotencyKey: args.idempotency_key,
          },
          MCP_ACTOR,
          { deriveKey: true }
        );
        if (!result.ok) return error(result.error);
        return text(JSON.stringify({ ...summarize(result.decision), created: result.created }, null, 2));
      } catch (err) {
        console.error('[quiver-mcp] create_decision error:', err);
        return error(err instanceof Error ? err.message : 'Failed to create the decision');
      }
    }
  );

  server.tool(
    'list_decisions',
    'List decisions, newest first. status: pending (waiting for a person), answered (waiting to be carried out), done, failed. since: only decisions created at or after this ISO date-time.',
    {
      status: z.enum(DECISION_STATUSES).optional(),
      since: z.string().datetime({ offset: true }).optional().describe('ISO 8601 date-time'),
      limit: z.number().int().min(1).max(200).optional().describe('Default 50'),
    },
    async ({ status, since, limit }) => {
      try {
        const rows = await listDecisions({ status, since: since ? new Date(since) : undefined, limit });
        return text(JSON.stringify(rows.map(summarize), null, 2));
      } catch (err) {
        console.error('[quiver-mcp] list_decisions error:', err);
        return error(err instanceof Error ? err.message : 'Failed to list decisions');
      }
    }
  );

  server.tool(
    'get_decision',
    'Get one decision.',
    { id: z.string().describe('Decision ID') },
    async ({ id }) => {
      try {
        const d = await getDecision(id);
        if (!d) return error(`Decision '${id}' not found.`);
        return text(JSON.stringify(summarize(d), null, 2));
      } catch (err) {
        console.error('[quiver-mcp] get_decision error:', err);
        return error(err instanceof Error ? err.message : 'Failed to read the decision');
      }
    }
  );

  server.tool(
    'answer_decision',
    'Answer a pending decision for the person in this session. answer: { choice: "yes" | "no" } for yes_no; { choice: "pick", text: <option key> } for pick_one; { choice: "text", text: <reply> } for answer; { choice: "yes_with_changes", note: <what to change> } on any type.',
    {
      id: z.string().describe('Decision ID'),
      answer: z
        .object({ choice: z.string(), text: z.string().optional(), note: z.string().optional() })
        .describe('The answer'),
    },
    async ({ id, answer }) => {
      try {
        const result = await answerExistingDecision(id, answer, MCP_ACTOR);
        if (!result.ok) return error(result.error);
        return text(JSON.stringify(summarize(result.decision), null, 2));
      } catch (err) {
        console.error('[quiver-mcp] answer_decision error:', err);
        return error(err instanceof Error ? err.message : 'Failed to answer the decision');
      }
    }
  );

  server.tool(
    'complete_decision',
    'Close an answered decision once it has been carried out: result_url for what it produced (a PR, a post, a sent email), or error when carrying it out failed. A "no" is completed with neither. note is shown on the decision (say why when it was carried out more than 24 hours after the answer).',
    {
      id: z.string().describe('Decision ID'),
      result_url: z.string().optional().describe('http(s) link to the result'),
      error: z.string().optional().describe('What went wrong, when it failed'),
      note: z.string().optional().describe('A note shown on the decision'),
    },
    async ({ id, result_url, error: failure, note }) => {
      try {
        const result = await completeExistingDecision(id, { resultUrl: result_url, error: failure, note });
        if (!result.ok) return error(result.error);
        return text(JSON.stringify(summarize(result.decision), null, 2));
      } catch (err) {
        console.error('[quiver-mcp] complete_decision error:', err);
        return error(err instanceof Error ? err.message : 'Failed to complete the decision');
      }
    }
  );
}
