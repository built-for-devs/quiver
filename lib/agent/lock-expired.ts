/**
 * Lock-expired decisions (lib/agent/lock-expired.ts)
 *
 * What it does: When `startRun` fails a run whose lock expired, it raises
 *   the `answer` decision that tells a person the run died, itself, rather
 *   than relying on the agent to remember. The idempotency key is exactly
 *   `<expiredRunId>:lock-expired`, the key the agent uses for the same
 *   decision, so whichever writes first wins and the other gets the
 *   existing decision back. It is a SYSTEM decision (`raiseSystemDecision`),
 *   so a workspace at its pending-decision cap still gets it; if it cannot
 *   be created at all, the service logs it.
 *
 * What it reads from: the expired runs' ids and start times, the job slug
 *   and the actor that started the new run.
 *
 * What it produces: `lockExpiredKey`, `lockExpiredQuestion`,
 *   `raiseLockExpiredDecisions` (resolves to the decision ids; never throws:
 *   a failure is logged and the run start stands).
 */

import { raiseSystemDecision } from '@/lib/decisions/service';

export function lockExpiredKey(runId: string): string {
  return `${runId}:lock-expired`;
}

export function lockExpiredQuestion(job: string, run: { id: string; startedAt: Date }): string {
  return (
    `The ${job} run ${run.id} (started ${run.startedAt.toISOString()}) stopped without finishing: ` +
    'its lock expired and it was marked failed. What should happen next?'
  );
}

export async function raiseLockExpiredDecisions(
  job: string,
  runs: readonly { id: string; startedAt: Date }[],
  actorId: string
): Promise<string[]> {
  const ids: string[] = [];
  for (const run of runs) {
    try {
      const result = await raiseSystemDecision(
        'lock_expired',
        {
          type: 'answer',
          question: lockExpiredQuestion(job, run),
          summary: `Job ${job}, run ${run.id}: failed with "lock expired".`,
          skill: job,
          idempotencyKey: lockExpiredKey(run.id),
        },
        actorId
      );
      if (result.ok) ids.push(result.decision.id);
      else console.error('[agent-runs] lock-expired decision refused:', result.error);
    } catch (err) {
      console.error('[agent-runs] lock-expired decision failed:', err instanceof Error ? err.message : err);
    }
  }
  return ids;
}
