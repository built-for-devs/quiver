---
name: daily-review
description: "When the person wants the day's numbers checked: every connected metric against its own usual range (the last eight weeks of that number), the plan's measures and the open tasks; reads whichever sources are connected, names the missing ones in the coverage line, and with no source connected reviews Quiver's own metric snapshot history; says what moved and what didn't, with a headline that is the count of unusual moves, proposes at most two tasks, and writes every number it reads to Quiver's metric snapshots. Also use when they say 'daily review', 'what moved since yesterday', 'anything unusual in the numbers', 'morning numbers', or the casual 'anything weird in the numbers'. For the weekly scorecard, see weekly-report. For a scored audit of every channel, see marketing-audit."
metadata:
  artemis-inputs: "date (optional, defaults to the run date)"
  artemis-reads: "voice, hypotheses"
  artemis-pulls: "metrics, artifacts, tasks, decisions, visibility-history"
  artemis-writes: "metrics, artifact, decision, task"
  artemis-adapters: "analytics (optional), search-console (optional), ai-visibility (optional), crm (optional), social (optional), email (optional), magister (optional)"
  artemis-output-type: "daily-review"
  artemis-public: "false"
  artemis-decision: "per-item yes_no"
---

# Daily review

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `wordsToAvoid` (for the rubric's sure-no line) and `activeHypotheses` (a move that bears on a hypothesis is noted against it).
2. **Lists.** First decide which sources are connected: a source is connected when the workspace's integrations config names a tool for it and that adapter is available in this session. Then fetch: `get_metrics(since: <70 days before the date>)` for every metric's history, which holds eight weekly values before the date even when the closest snapshot in a week falls a few days early. With no source connected (Method step 4), call `get_metrics()` with no `since`, so the eight weeks before each metric's own latest snapshot are covered however old that snapshot is. The latest Strategy artifact (`list_artifacts` filtered to the tag `strategy`) for the plan's measures, targets and dates. `list_tasks` for open tasks. `list_decisions(status: "pending")` so a task already proposed is not proposed again. `get_visibility_history(set, runs: 1)` per set in `aiVisibility` for the latest visibility score.
3. **Run state.** Keep the `run_id` `get_skill` returned, if any. Never call `run_started` (conventions section 11b). When `get_skill` refused the run because the review already ran for this date, stop.
4. **Memory.** `recall(query: "daily review", scope: "me")` and `recall(query: "daily review", scope: "workspace")` when the memory tools exist. Apply working preferences (metrics to ignore, owners per source), never facts about the market.
5. **Rubric.** Look up the workspace rubric for `daily-review` (conventions, section 5). When there is none, offer the shipped one in `references/daily-review-rubric.md`.
6. **Questions.** None. When no Strategy artifact exists, review the numbers without plan measures, write "no plan measures in Quiver; run `artemis:strategy`" in the plan measures section and the coverage line, and continue.

## Method

Load `references/method.md` for the metric slugs, the usual-range computation, the on-track formula and the finding schema.

1. **Read every connected number, one source per step.** Every source is optional; the review reads whichever are connected: `analytics` (sessions, signups, activation events), `search-console` (clicks, impressions, average position, 28 days), `ai-visibility` (the latest set score from Quiver; the review never runs prompts), `crm` (open pipeline, new contacts, deals won), `social` (followers and posts per brand account), `email` (subscribers, sends, open and click rates). A source is connected when the workspace's integrations config maps a tool for it (for `ai-visibility`, when `aiVisibility` has a set with a recorded run). With the `magister` adapter connected, visibility and keyword numbers come from Magister.
2. **Record on the way through.** After each source is read, `record_metrics` with every number from it, before any analysis, so a failure in a following step still keeps them. One row per metric: `source`, `metric`, `value`, `unit`, `period`, `captured_at`, `run_id`. A same-day rerun overwrites the day's row.
3. **Missing sources.** A source that is not connected stops its own step and nothing else: no numbers for it, and the coverage line says "<source> not read: connect <tools>." (the tools per source are in `references/method.md`, "Coverage"). A connected source whose call fails (an auth error, a rate limit) also stops only its own step; the coverage line says "<source> not read: <error>", and `failed_step` names it ("read crm: 401"). Never fill a missing number from an older report.
4. **No source connected.** When not one source is connected, review Quiver's own metric snapshot history instead: the latest snapshot of each metric from `get_metrics()` (no `since`) is its value, shown with its own "as of <date>" in its noted line so a stale number is never read as today's, judged against the usual range from the eight weeks before that snapshot's own date, not before the review date. Nothing new is read, so `record_metrics` is not called. The coverage line says "No source connected: reviewed Quiver's metric snapshots, latest <YYYY-MM-DD>." and names each source with the tools that would connect it. Each unusual move's cause is "cause not found: no source connected". With no snapshots either, the headline is "0 unusual moves" and the coverage line says Quiver has no metric snapshots.
5. **Usual range.** For each metric, take one value per week for the eight weeks before the date being judged (the review date, or in snapshot mode that metric's latest snapshot date), on that date's weekday (the snapshot closest to it within each week). With fewer than eight weekly values the range is "not established". Otherwise drop the single highest and single lowest value; the usual range runs from the lowest to the highest of the middle six. A value outside it is an unusual move.
6. **Delta.** Each value minus the same metric's previous snapshot.
7. **Likely cause.** For each unusual move, look one level down in the same source for what changed: the referrer or UTM for a signup spike, the page and query for a position drop, the post for a follower jump. Write the cause only when a number shows it; otherwise "cause not found in <source>". Never guess.
8. **Plan measures.** For each measure in the Strategy artifact, compute the pro-rata target for the date (start plus the share of the period elapsed times the distance to target). On track when the current value is at or past it.
9. **Open tasks.** List open tasks that touch a moved metric or an off-track measure, and overdue tasks. Name the owner.
10. **Headline.** "<n> unusual moves" ("1 unusual move" for one), where n counts metrics outside their usual range. Zero is a normal answer. Then one factual line naming the biggest move or, at zero, one number that held. The headline is always this count, in the artifact, the finding and the first line of the session output, with the coverage line saying which sources were read; never a prose verdict such as "I can't tell you yet" or "a quiet day", and never "0 measures read". A missing or failed source changes the coverage line, not the headline.
11. **Propose at most two tasks.** Candidates, in order: unusual moves with a found cause and a concrete action, ranked by distance outside the range relative to the range's width; then off-track measures with no open task and no pending decision. Each task is imperative, dated and owned. Zero is fine; never pad to two.
12. **Silent rule.** Zero unusual moves, no off-track measure without a task, and no task proposed: no artifact and no decision. The numbers are still recorded and the finding is still written. The session output is the line `daily-review: nothing new (threshold 1 unusual move).`, then the coverage line.
13. **Finding.** Build the finding record (spec "The finding"): `headline`, `line`, `noted` (each metric with value, delta and range: usual, unusual or not established), `produced`, `delivered`, `cost_usd`, `failed_step`. Print the finding as the last block. When there is a `run_id`, `run_finished(run_id, status, summary)` with the finding as the summary, whatever the host. `delivered` lists the channels the host confirms (the runner's notify step posts to the notification webhook, so there it is `["webhook"]`); otherwise it is `[]`.

## Output

- **Deliverable.** Follows `references/daily-review-template.md`: headline, unusual moves, everything else, plan measures, open tasks, proposed tasks, coverage. Match the specificity of `references/example-gatewren.md`, not its metrics or numbers.
- **Becomes.** One artifact when the silent rule does not apply: `save_artifact(type: "other", title: "Daily review: <YYYY-MM-DD>", skill_used: "artemis:daily-review", tags: ["artemis", "daily-review"])`. Same-day rerun: `update_artifact`. Every number read goes to `record_metrics`; the Analytics page draws from those rows. The finding goes to `run_finished` when there is a `run_id`.
- **Session output order.** First line: `daily-review: <headline>` (for example `daily-review: 2 unusual moves`). At zero unusual moves under the silent rule, that line is replaced by the one silent line `daily-review: nothing new (threshold 1 unusual move).` and nothing else follows except the coverage line and the finding block. Then the artifact link, the coverage line, the score, the decisions, and the finding.
- **Score.** Against the rubric, routed by conventions section 6. When the workspace has no `daily-review` rubric, score against the shipped `references/daily-review-rubric.md` and say so in the score line.
- **Unattended runs (conventions 11a).** Never end on a question. A missing Strategy artifact or a missing source is a coverage line, not a question.
- **Ends with.** One `yes_no` decision per proposed task, at most two: "Create the task '<task>' for <owner>, due <date>?", with the move or measure as the reason and the metric as evidence, and the action `{ "skill": "daily-review", "params": { "carry": "create-task", "title": "<task>", "owner": "<owner>", "due": "<YYYY-MM-DD>" } }`. A yes is carried out with `create_task`, then `complete_decision(id, result_url)` with the task link, or `complete_decision(id, error)`.

## Pitfalls

- Stopping the whole review because one source is missing. Only that source's step stops; the coverage line names it.
- Showing no numbers when no source is connected. The review reads Quiver's metric snapshots and says so in the coverage line.
- Calling a move unusual because it looks big. Only a value outside its own usual range counts.
- Building the range from consecutive days, which mixes weekdays. One value per week, same weekday.
- Showing a range for a metric with fewer than eight weekly values. It is "not established".
- Writing a prose verdict as the headline ("a strong day", "I can't tell you yet"). The headline is a count, and it is the first line of the session output.
- Calling `run_started`. `get_skill` opens the run; the skill only finishes it, and only when it has a `run_id`.
- Proposing a third task, or a task that duplicates an open task or a pending decision.
- Guessing a cause. "Cause not found" is a valid line.
- Running the AI visibility prompts from the review. It reads the latest recorded score.
- Skipping `record_metrics` for numbers that held. Every number read is recorded.

## Related

- `artemis:weekly-report`: the week's scorecard from the same snapshots.
- `artemis:strategy`: sets the measures this review compares against.
- `artemis:ai-visibility`: produces the visibility score this review reads.
- `artemis:marketing-audit`: the scored audit across channels.
- `artemis:brief`: reads the last finding at session start.
