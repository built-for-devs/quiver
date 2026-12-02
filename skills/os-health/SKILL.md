---
name: os-health
description: "When the person wants to know whether the Artemis jobs and skills are working: jobs that failed or produced nothing, decision sources that are noisy, and skills nobody uses. Also use when they say 'os health', 'health check on the agent', 'which jobs failed', 'why are there so many decisions', 'which skills do we not use', 'audit the automation', or, casually, 'is the agent doing anything useful'. For contradictions and stale facts in context, see context-health. For the weekly numbers, see weekly-report."
metadata:
  artemis-inputs: "window in days (default 28)"
  artemis-reads: "none"
  artemis-pulls: "decisions, performance, artifacts, tasks, memories"
  artemis-writes: "artifact, decision, task"
  artemis-adapters: "none"
  artemis-output-type: "os-health-report"
  artemis-public: "false"
  artemis-decision: "per-item yes_no"
---

# OS health

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill audits the way Artemis runs in the workspace, using Quiver's run state and the records skills leave behind. It reports three things: jobs that failed or produced nothing, sources of decisions that people mostly reject or leave unanswered, and skills with no use in the window. It proposes one fix per finding, as a decision, and changes nothing itself.

## Intake

1. **Context.** `get_context` is called first to confirm the workspace is connected. `artemis-reads` is "none"; no context field is used.
2. **Lists.** `list_decisions(since)` for the window and the 90 days before it; `list_jobs()` and `list_runs(limit: 200)` for the agent's jobs, failures, paused jobs and each run's finding; `get_performance_log` for runs recorded by skills; `list_artifacts` with each artifact's `skill_used` and tags for the window and the 90 days before; `list_tasks`; `list_memories` when the tool exists, to count memories per scope. Run state comes through these records: the agent opens one `answer` decision on each failed run and each paused job, and `run_finished` writes the finding the performance log shows.
3. **Adapters.** None. When no decisions and no performance entries exist for the window, say so and stop: "No runs or decisions are recorded in this window. Check that the agent is running."
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "os-health-report")`; else offer `references/os-health-report-rubric.md` (conventions, section 5).
6. **Questions.** Confirm the window in one line. Ask for the list of jobs the workspace has scheduled and the skills it expects to use only if the performance log and the session's skill list do not give them.

## Method

Load `references/method.md` for the thresholds and the checks.

1. **The run.** Keep the `run_id` `get_skill` returned, if any (conventions section 11b). Never call `run_started`.
2. **Failed and paused jobs.** From the performance log and the `answer` decisions the agent raised, list each job with: failures in the window, the failed step and error as recorded, the last successful run, and whether the job is paused (an open decision naming "auth <service>"). A job that failed and then succeeded is listed as recovered.
3. **Jobs that produced nothing.** A recurring job that ran with a "nothing new" line is correct behaviour, not a failure. A job is flagged only when it produced nothing on every scheduled run across at least four runs and the workspace's own measures it serves moved outside their usual range in that time. Quiet jobs with quiet measures are not flagged.
4. **Noisy decision sources.** For each source skill, count decisions in the window by outcome: yes, no, yes with changes, unanswered. Apply the noise rule in `references/method.md`. For each noisy source, name the likely cause by reading its last five decisions: a threshold too low, an ill-fitting rubric, a decision that should be a task.
5. **Unused skills.** From the session's skill list or the person's list of skills in use, find each skill with no artifact, decision, task or run in the last 90 days. Platform skills (`brief`, `decisions`, `memory`, `rubric`, `context-health`, `conventions`) are excluded. List them with the 90-day count of zero. Do not recommend removal; recommend one of: use it, switch it off in the workspace's settings, or leave it.
6. **Propose fixes.** One per finding, phrased as an action a person can approve without opening anything else. A yes creates a task; the skill never changes a threshold, job setting or rubric.
7. **Write, score, save.** Fill `references/os-health-report-template.md`, score against the rubric, save the artifact.
8. **Raise decisions.** One `yes_no` per proposed fix, created with `create_decision`. No decision for findings without a proposed fix.
9. **Finish.** Print the finding record. When there is a `run_id`, `run_finished(run_id, status, summary)` with it as the summary.

### Carrying out a yes

This skill runs only on a decision answered yes. It then calls `create_task` with the fix as the title, the owner from the finding and the evidence link in the description, and ends with `complete_decision(id, result_url)` where the URL is the task, or `complete_decision(id, error)` if the task could not be created.

## Output

- **Deliverable.** Follows `references/os-health-report-template.md`, every section in order and within its word range. Match the specificity of `references/example-lumenfield.md`, not its lengths, jobs or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "OS health: <window start> to <window end>", skill_used: "artemis:os-health", tags: ["artemis", "os-health"])`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** Per-item `yes_no` decisions. Each: "<Create the task to> <the fix>?", with `recommend`, a one-line reason, the score, an evidence link to the failing run, the decision list or the artifact count, and `action: { "skill": "os-health", "params": { "fix": "<fix>", "owner": "<name>" } }`. With no proposed fix the run's whole output is `os-health: nothing new (threshold 1 finding).`

## Pitfalls

- Reading a "nothing new" run as a failure.
- Calling a source noisy from fewer than five decisions.
- Counting an unanswered decision as a no. It is reported separately.
- Recommending that a skill be removed because it was not used in a quiet month.
- Changing a threshold or a job setting directly. The skill proposes; a person decides.
- Treating a paused job as broken without reading the decision that explains the pause.

## Related

- `artemis:decisions`: where the per-item decisions are answered.
- `artemis:context-health`: the same audit for context and memory.
- `artemis:weekly-report`: counts failed and silent runs by week.
- `artemis:rubric`: where a noisy source's rubric is edited.
- `artemis:brief`: shows pending decisions and last runs at session start.
