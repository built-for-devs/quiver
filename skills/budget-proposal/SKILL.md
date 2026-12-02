---
name: budget-proposal
description: "When the person wants the case for next period's marketing budget, built from results, the plan and benchmarks they supply. Also use when they say 'budget proposal', 'make the case for budget', 'next quarter's budget', 'what should we ask for', 'budget request for finance', or, casually, 'help me ask for more money'. For spend against the current plan, see budget. For the business view of results, see leadership-report."
metadata:
  artemis-inputs: "period to fund, approver, total ask or cap (optional), benchmarks (optional)"
  artemis-reads: "positioning, hypotheses, learnings, voice"
  artemis-pulls: "strategy, metrics, performance, experiments, budget, vendors, research"
  artemis-writes: "artifact, decision"
  artemis-adapters: "none"
  artemis-output-type: "budget-proposal"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Budget proposal

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

A budget proposal asks for a number and shows what the last number bought. Every line says what it funds, which measure it serves, what the results so far show, and what drops if it is not funded. Benchmarks come from the person or from cited research; none are invented.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `activeHypotheses`, `learnings`, `brandVoice`, `wordsToUse`, `wordsToAvoid`.
2. **Lists.** `list_artifacts` filtered to the tags `strategy` (measures and bets), `budget` (the latest budget report), `budget-plan` (this period's plan), `vendor-tracker` (register) and `experiments`; `get_metrics(source, metric, since)` for each strategy measure over the last eight weeks; `get_performance_log`; `list_research_entries` for any benchmark entries the person saved.
3. **Adapters.** None.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "budget-proposal")`; else offer `references/budget-proposal-rubric.md` (conventions, section 5).
6. **Questions.** Ask for the approver and whether there is a cap only if neither is in Quiver or the message. Confirm the period and the plan baseline in one line. Ask for benchmarks only to offer them: "No benchmarks are saved. Paste any you want cited, with the source, or I will leave them out." Never supply one.

## Method

Load `references/method.md` for the line format, the funding tiers and the scenario rule.

1. **Read what the period bought.** From the budget report and the register: spend per category and per vendor, and for each, the measure it served and that measure's reading at the start and the end of the period. Where the register cannot connect a vendor to a measure, say "no measure linked".
2. **Judge each line on evidence.** For each current line, one of: **grow** (the measure moved outside its usual range in the right direction, or an experiment supports it), **hold** (steady, no evidence either way), **cut** (the measure did not move across two periods, or the vendor duplicates another). "Moved" uses the usual-range rule from `weekly-report`; a move inside range is not evidence.
3. **List new asks.** Each new line carries the strategy bet it serves, what it costs, what is expected to change, and why the expectation is reasonable (a learning, an experiment, a benchmark the person supplied). An ask with no such reason is listed as "untested" and priced as a trial with an exit point, in measure terms.
4. **Build tiers.** Tier 1 is the lines that keep the plan's measures where they are (holds and the contracts that cannot be cut). Tier 2 adds the grow lines. Tier 3 adds the new asks. Show the cumulative total at each tier. If the approver gave a cap, mark where it falls.
5. **Write the cost of not funding.** For each tier above 1, name the measure that stays flat or the bet that stops, and what the strategy says about it. No forecast numbers unless an experiment or benchmark in Quiver supports them; otherwise "effect not estimated".
6. **Add renewals.** Contracts renewing in the period, from the register, with notice-by dates. A renewal that is not proposed for renewal says so.
7. **Write, score, save.** Fill `references/budget-proposal-template.md`, score against the rubric, save as an artifact.
8. **Raise the decision.** One `yes_no`.

## Output

- **Deliverable.** Follows `references/budget-proposal-template.md`, every section in order and within its word range. Match the specificity of `references/example-orrery.md`, not its lengths, lines or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Budget proposal: <period>", skill_used: "artemis:budget-proposal", tags: ["artemis", "budget-proposal"])`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6. Public results always become a decision, whatever the score.
- **Ends with.** One `yes_no` decision created with `create_decision`: "Send the <period> budget proposal to <approver> as drafted?", with the score, the biggest reason and the evidence link (the budget report). `action: { "skill": "budget-proposal", "params": { "artifact_id": "<id>", "mark": "approved" } }`. A yes sets the artifact's status to approved with `update_artifact_status`; Artemis does not send it, and the person delivers it.

## Pitfalls

- Asking for a number before showing what the last number bought.
- Forecasting results with no experiment, benchmark or learning behind them.
- Using a benchmark the person did not supply or that is not in a saved research entry.
- Calling a measure's move evidence when it sits inside its usual range.
- Putting a contract that cannot be cut in a growth tier.
- Leaving out the cost of not funding. The approver needs it to compare tiers.

## Related

- `artemis:budget`: the actuals and renewals this proposal reads.
- `artemis:vendor-tracker`: the register behind the lines.
- `artemis:leadership-report`: the results the case rests on.
- `artemis:strategy`: the bets and measures each line serves.
- `artemis:exec-update`: a short version for a busy reader.
