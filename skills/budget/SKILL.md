---
name: budget
description: "When the person wants spend by vendor and channel against the plan, with renewals due. Also use when they say 'budget check', 'how much have we spent', 'are we on budget', 'what renews this quarter', 'spend against plan', or, casually, 'where's the money going'. For the case for next period's budget, see budget-proposal. For the list of vendors and contracts, see vendor-tracker."
metadata:
  artemis-inputs: "period (default the current quarter), spend lines (pasted, when not already in the vendor register)"
  artemis-reads: "voice"
  artemis-pulls: "strategy, vendors, budget plan, tasks"
  artemis-writes: "artifact, metric-snapshot, task"
  artemis-adapters: "none"
  artemis-output-type: "budget-report"
  artemis-public: "false"
  artemis-decision: "none"
---

# Budget

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill compares what was spent, by vendor and by channel, with the plan for the period, and lists the renewals that fall due. It spends nothing and approves nothing. Actuals come from the vendor register and from lines the person gives it; no adapter supplies them.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `brandVoice`, `wordsToAvoid`.
2. **Lists.** `list_artifacts` filtered to the tag `budget-plan` for the plan (the approved budget proposal, or a plan the person saved), the tag `vendor-tracker` for the register, and the tag `strategy` for the measures; `list_tasks` for open renewal tasks; `get_metrics(source: "custom", metric, since)` for earlier spend readings. When the `spend` tool exists, `spend(period)` gives the workspace's model spend for the period.
3. **Adapters.** None. Amounts come from the register and from pasted invoice or ledger lines. Every amount is labelled with where it came from: "register", "pasted" or "model spend".
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "budget-report")`; else offer `references/budget-report-rubric.md` (conventions, section 5).
6. **Questions.** If no `budget-plan` artifact exists, ask for the plan lines (category, planned amount, period) once and record them in the report as the plan baseline, labelled "pasted". If the register is missing, say that `artemis:vendor-tracker` fills it, and continue with pasted lines only. Confirm the period in one line.

## Method

Load `references/method.md` for the variance rules and the renewal window.

1. **Fix the period and the currency.** One currency for the report. A line in another currency is shown in its own currency and left out of totals, with the line saying so; never convert with a rate you did not get from the person.
2. **Build the plan table.** One row per planned category, from the plan artifact, with the planned amount for the period.
3. **Build the actuals.** One row per vendor: the recurring amount from the register prorated to the period (monthly amount times months in the period), plus pasted one-off lines. A vendor in the register with no amount is listed under "no amount recorded", not counted as zero.
4. **Map vendors to categories and channels.** Each vendor line carries a category (tools, agency, contractor, events, media, other) and the channel it serves when it serves one. A line with no category is listed as "unassigned" and asked about once.
5. **Compute variance.** Per category: actual, plan, difference, and percent of plan. Apply the pacing rule in `references/method.md` so a category 40% through the period and 40% spent is on pace, not under.
6. **List renewals.** Every register row whose renewal date is within 90 days, with the notice-by date (renewal date minus notice days), amount, owner and status. Flag a notice-by date within 30 days, or already past.
7. **Open tasks.** For each flagged renewal with no open task, `create_task` titled "Decide on <vendor> renewal before <notice-by date>", priority high, due 14 days before the notice-by date. Do not duplicate an open task.
8. **Record.** `record_metrics(rows)` with one row per category: `source: "custom"`, `metric: "spend_<category>"`, `unit: "USD"` (or the report currency), `period: "point"`.
9. **Write, score, save.** Fill `references/budget-report-template.md`, score against the rubric, save.

## Output

- **Deliverable.** Follows `references/budget-report-template.md`, every section in order and within its word range. Match the specificity of `references/example-fennec-labs.md`, not its lengths, categories or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Budget report: <period>", skill_used: "artemis:budget", tags: ["artemis", "budget"])`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6. This skill raises no decision of its own. Only when the redraft still scores below the low line does it raise one `answer` decision with the score and the biggest reason.
- **Ends with.** The artifact link, a coverage line (register rows read, lines pasted, vendors with no amount), the score.

## Pitfalls

- Counting a vendor with no recorded amount as zero spend.
- Converting currencies with a rate nobody supplied.
- Judging a category by percent spent without comparing it with the share of the period gone.
- Mixing planned and committed amounts. Committed spend (signed contracts) is a separate column.
- Raising a renewal after its notice date has passed. Flag it as past notice.
- Recommending cuts. This skill reports; `budget-proposal` argues.

## Related

- `artemis:vendor-tracker`: the register the actuals come from.
- `artemis:budget-proposal`: the case for next period's budget.
- `artemis:weekly-report`: carries the week's spend line.
- `artemis:leadership-report`: the monthly business view.
