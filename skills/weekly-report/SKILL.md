---
name: weekly-report
description: "When the person wants the weekly marketing scorecard: the plan's measures this week against last week and their usual range, the latest AI visibility score and trend, and signals from the week's runs. Also use when they say 'weekly report', 'weekly numbers', 'scorecard', 'how did last week go', 'what moved this week', or, casually, 'give me the numbers for last week'. For a single day's check, see daily-review. For the monthly or quarterly business view, see leadership-report."
metadata:
  artemis-inputs: "week range (default the last full Monday to Sunday week)"
  artemis-reads: "voice, aiVisibility"
  artemis-pulls: "metrics, performance, calendar, campaigns, decisions, tasks, strategy"
  artemis-writes: "artifact, performance-log, metric-snapshot, run-finding"
  artemis-adapters: "analytics, search-console (optional), ai-visibility (optional), crm (optional)"
  artemis-output-type: "weekly-report"
  artemis-public: "false"
  artemis-decision: "none"
---

# Weekly report

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

The weekly report is a scorecard, not a story. It shows each measure from the current strategy for the week, last week's value, the change, and whether that change is inside the measure's usual range. It adds the latest AI visibility score and trend, and counts from the week's runs. It ends with the finding record the Runs page and the notification show.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `brandVoice`, `wordsToAvoid`, and `aiVisibility` (the set names under `aiVisibility.sets`). If `aiVisibility` is absent or has no sets, section 3 reads "no run recorded; run `artemis:ai-visibility`" and the report continues.
2. **Lists.** `list_artifacts` filtered to the tag `strategy` for the latest Strategy artifact and its measures table; `get_metrics(source, metric, since)` for the last nine weeks of each measure; `get_performance_log`; `get_content_calendar` and `list_content` for the week; `list_campaigns`; `list_decisions(since)` for the week; `list_tasks`.
3. **Adapters.** The workspace's `analytics` adapter fills any reading `get_metrics` lacks for the week. The `search-console`, `ai-visibility` and `crm` adapters are optional and fill gaps for their own measures; the visibility history itself comes from `get_visibility_history`. If a reading is in neither Quiver nor a connected adapter, the scorecard row reads "not available" with the source that would supply it. A missing optional adapter (`search-console`, `ai-visibility`, `crm`) never stops the report: its rows read "not available" with the adapter named, and every other section is still written. If `analytics` is not connected and `get_metrics` holds nothing for the week, stop with: "This step needs analytics (PostHog, GA4 or Plausible). Connect one and run again."
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "weekly-report")`; else offer `references/weekly-report-rubric.md` (conventions, section 5).
6. **Questions.** None when Quiver and the adapters answer. If the week range was not given, use the last full Monday to Sunday week in the workspace's timezone and say so in one line.

## Method

Load `references/method.md` for the usual-range rule, the delta rules and the finding record fields.

1. **Run state.** Keep the `run_id` `get_skill` returned, if any. Never call `run_started` (conventions section 11b).
2. **Fix the week.** Monday to Sunday, in the workspace's timezone, against the week before. State both ranges in the title block.
3. **Get the measures.** From the latest Strategy artifact's table: each key result's metric slug and source. With no Strategy artifact, use every metric `get_metrics` holds for the last nine weeks and say "no strategy measures" in the coverage line.
4. **Read the values.** For each measure: the reading at the end of this week, at the end of last week, and the weekly readings for the eight weeks before this one. Fill a missing reading from the connected adapter, and write what was read: `record_metrics(rows)`, one row per reading with `source`, `metric`, `value`, `unit`, `period` and `captured_at`. Never overwrite a reading `get_metrics` already holds.
5. **Check the range.** Apply the usual-range rule in `references/method.md` to each measure: "usual", "outside usual" or "not established" when fewer than eight earlier readings exist. The change is the absolute difference in the measure's own unit, from last week's reading.
6. **Read AI visibility.** For each set in `aiVisibility.sets`: `get_visibility_history(set, runs: 5)`. Report the latest run's date, score, named-in count, engines run, the change in score from the previous run and from the run closest to four weeks earlier, and the top gap. If the latest run's engine list differs from the previous run's, say the scores are not like for like and show the engines each time. If no run exists, write "no run recorded for <set>; run `artemis:ai-visibility`" and go on to step 7. Missing visibility runs never stop the report. If the latest run predates the week, give its date and say none ran in the week.
7. **Count the week's signals.** From the sources in intake step 2: decisions created, answered and completed; content published against the calendar; tasks completed and overdue; spend for the week from `spend(period)` when the tool exists; runs that failed or produced nothing, if the performance log or decisions record them. Counts with links, no prose about them.
8. **Say what moved.** Only measures whose range is "outside usual", plus any measure with a recorded event in the week that explains it (a publish, a launch, a send). A cause appears only when a recorded event supports it; otherwise write "cause not established".
9. **List open work.** Open decisions and the three oldest overdue tasks, with links.
10. **Write the artifact and log it.** Read `get_performance_log` first to see its shape, then `log_performance` with the scorecard rows in that shape.
11. **Score and finish.** Score against the rubric. Build the finding record. Print it as the last thing in the run, and when there is a `run_id`, call `run_finished(run_id, status, summary)` with it as `summary`, whatever the host.

## Output

- **Deliverable.** Follows `references/weekly-report-template.md`, every section in order and within its word range. Match the specificity of `references/example-quillmark.md`, not its lengths, measures or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Weekly report: <week start> to <week end>", skill_used: "artemis:weekly-report", tags: ["artemis", "weekly-report"])`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6. This skill raises no decision of its own. Only when the redraft still scores below the low line does it raise one `answer` decision with the score and the biggest reason.
- **Ends with.** The finding record, as JSON, printed last and passed to `run_finished` when there is a `run_id`:

```json
{
  "headline": "1 unusual move",
  "line": "Search clicks rose to 612 over 28 days, above their usual range of 430 to 500.",
  "noted": [
    { "metric": "search_clicks_28d", "value": 612, "delta": 92, "range": "outside usual" },
    { "metric": "sessions_28d", "value": 3140, "delta": -45, "range": "usual" },
    { "metric": "ai_visibility_score_backend-docs", "value": 34, "delta": 4, "range": "not established" }
  ],
  "produced": [ { "kind": "artifact", "url": "https://quillmark.quivergtm.dev/artifacts/weekly-2026-11-16" } ],
  "delivered": [ "webhook" ],
  "cost_usd": 0.31,
  "failed_step": null
}
```

`headline` is a count, never a verdict: "<n> unusual moves" where n is the number of `noted` rows with `range` "outside usual". `line` is one sentence with one number from `noted`. `delivered` lists the channels the runner confirms; in a session it is `[]`. With no `run_id` the record is printed only. On failure the record still ends the run: `failed_step` names the step and `produced` lists what was written before it.

## Pitfalls

- Calling `run_started`. `get_skill` opens the run; the skill only finishes it, and only when it has a `run_id`.
- Presenting a stored snapshot as this week's number. When a source isn't connected or returned nothing for the week, its measures read "not available this week (<source> not connected)"; a value from `get_metrics` captured before the week may appear only as "last recorded <value> on <date>".
- Stopping the whole report because AI visibility or the CRM has nothing. Those sections say so and the report goes on.
- Calling a change good or bad. The report states the number, the change and whether it is inside the usual range.
- Comparing AI visibility scores from runs with different engine lists as if they matched.
- Filling a missing reading from memory or an older report.
- Explaining a move with a cause nobody recorded.
- Overwriting a reading `daily-review` already recorded.
- A headline count that does not equal the number of "outside usual" rows.

## Related

- `artemis:strategy`: sets the measures this report reads.
- `artemis:daily-review`: checks every number against its usual range each day and records the readings.
- `artemis:ai-visibility`: produces the runs this report reads.
- `artemis:leadership-report`: the monthly and quarterly view.
- `artemis:journey-metrics`: stage conversion and time to value.
