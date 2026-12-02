---
name: exec-update
description: "When the person wants an update or one-pager for executives in business terms, built from the week's and month's reports. Also use when they say 'exec update', 'update for the leadership team', 'one-pager for the CEO', 'board update from marketing', 'summarise the month for the execs', or, casually, 'write something short for my boss'. For the full monthly or quarterly business report, see leadership-report. For the weekly scorecard, see weekly-report."
metadata:
  artemis-inputs: "period (week or month), recipient name and role, format (update or one-pager)"
  artemis-reads: "positioning, voice, proof"
  artemis-pulls: "reports, strategy, metrics, decisions, budget, tasks"
  artemis-writes: "artifact, decision"
  artemis-adapters: "none"
  artemis-output-type: "exec-update"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Exec update

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

An exec update turns the reports already in Quiver into a short note in business terms: what changed, what it means for revenue, cost or risk, what the team did, and what the reader needs to decide. It adds no data of its own. Every number comes from a saved report, a metric snapshot or the budget report, and carries a link.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`.
2. **Lists.** `list_artifacts` filtered to the tags `weekly-report`, `leadership-report`, `strategy` and `budget` for the period; `get_metrics(source, metric, since)` for the Strategy measures; `list_decisions(since)` for the period; `list_tasks` for open overdue items; `list_content` and `list_campaigns` for what shipped.
3. **Adapters.** None. If no report exists for the period, stop with: "No weekly or leadership report is saved for this period. Run `artemis:weekly-report` or `artemis:leadership-report` first." This skill does not read analytics itself.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist. Apply stored preferences about the reader's format (length, plain text, no tables).
5. **Rubric.** `get_rubric(output_type: "exec-update")`; else offer `references/exec-update-rubric.md` (conventions, section 5).
6. **Questions.** The recipient and the period if not given. Confirm the format in one line: "A half-page update for Sam Whitlock, month of November. Right?" The decision the reader must make (an ask) only if the reports hold an open decision for them; otherwise do not invent one.

## Method

Load `references/method.md` for the translation table from marketing terms to business terms and the one-pager layout.

1. **Collect.** The saved reports for the period, the Strategy measures, spend, open decisions that need the reader. Nothing else.
2. **Pick the three numbers.** The three that matter to this reader's role: for a CEO, pipeline, signups and cost; for a CFO, spend against plan and cost per result where both numbers exist; for a product lead, activation and feedback volume. Each number: the value, the change, the usual range, the link. If a measure moved inside its usual range, say it did not move.
3. **Say what it means.** One sentence per number in business terms, using the table in `references/method.md`, and stating a cause only when a recorded event supports it.
4. **Say what was done.** Up to four lines: what shipped, what was learned, what was decided. Each cites the artifact, decision or content.
5. **Say what is at risk.** One to three lines: a measure behind plan, a renewal past notice, a failing job. From the reports, not from judgment.
6. **State the ask.** Zero or one. A decision or approval the reader must give, with the recommended answer and the date it is needed by if the reports give one. If none, write nothing.
7. **Check the language.** No marketing jargon the reader would have to look up (CAC, MQL, AARRR) unless the reader used it in the workspace's earlier notes. Names of people and companies only where the reports name them. Remove any claim not in a linked report.
8. **Fit the format.** An update is 150 to 300 words. A one-pager is 350 to 550 words and adds the measures table and the spend line. Hold to the length.
9. **Write, score, save.** Fill `references/exec-update-template.md`, score against the rubric, save.
10. **Raise the decision.** One `yes_no`.

## Output

- **Deliverable.** Follows `references/exec-update-template.md`, every section in order and within its word range. Match the specificity of `references/example-stonewick.md`, not its lengths, measures or numbers.
- **Becomes.** One artifact: `save_artifact(type: "one_pager", title: "Exec one-pager: <period>", skill_used: "artemis:exec-update", tags: ["artemis", "exec-update", "<recipient role>"])` for a one-pager; `type: "other"` and title "Exec update: <period>" for an update. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6. Public results always become a decision, whatever the score.
- **Ends with.** One `yes_no` decision created with `create_decision`: "Send the <period> update to <recipient> as drafted?", with `recommend`, the score, the biggest reason, `evidence_url` set to the report the numbers come from, and `action: { "skill": "exec-update", "params": { "artifact_id": "<id>", "mark": "approved" } }`. A yes sets the artifact's status to approved with `update_artifact_status`. Artemis does not send it; the person does.

## Pitfalls

- Writing in marketing terms the reader has to translate.
- Putting five numbers where three are enough.
- A cause with no recorded event behind it.
- Calling a move in the usual range progress.
- Adding an ask the reports do not support.
- A paragraph of context before the first number.
- Copying the weekly report's table into the note.

## Related

- `artemis:weekly-report`: the weekly numbers this reads.
- `artemis:leadership-report`: the monthly and quarterly business view.
- `artemis:budget`: the spend line.
- `artemis:strategy`: the measures and bets named in the note.
- `artemis:journey-metrics`: stage conversion, when the reader wants it.
