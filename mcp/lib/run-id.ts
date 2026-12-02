/**
 * run_id on the save tools (mcp/lib/run-id.ts)
 *
 * `save_artifact` and `save_content` take the `run_id` `get_skill` returned
 * and store it on what they write. A run id must name a recorded run;
 * anything else is refused before the write so a typo never lands as a
 * dangling id.
 */

import { getRun } from '@/lib/db/agent-runs';

export type RunLookup = Awaited<ReturnType<typeof getRun>>;

/** `{ run }` (null when no id was given) or `{ error }` for an id that is not a run of this workspace. */
export async function resolveRunId(runId: string | undefined): Promise<{ run: RunLookup } | { error: string }> {
  if (runId === undefined) return { run: null };
  const run = await getRun(runId);
  return run ? { run } : { error: `No run '${runId}'. Use the run_id get_skill returned, or leave it out.` };
}

/** Null when absent or a run of this workspace, else the refusal. */
export async function checkRunId(runId: string | undefined): Promise<string | null> {
  const result = await resolveRunId(runId);
  return 'error' in result ? result.error : null;
}
