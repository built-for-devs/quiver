---
name: experiments
description: "When the person wants to design an experiment, or read out a finished one: hypothesis, variant, the one measure, sample size, result, and the decision logged to Quiver. Also use when they say 'run an experiment', 'test this headline', 'did the test win', 'read out the experiment', 'log this test result', or, casually, 'should we test this'. For tracking set-up, see tracking-plan. For the stats and test mechanics of an A/B test, see ab-testing."
metadata:
  artemis-inputs: "change to test, measure (optional), mode (design or read-out), results (read-out only)"
  artemis-reads: "positioning, audience, hypotheses, learnings, voice"
  artemis-pulls: "experiments, metrics, campaigns, research"
  artemis-writes: "artifact, metric-snapshot, context-proposal, task, decision"
  artemis-adapters: "analytics"
  artemis-output-type: "experiment-record"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# Experiments

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

An experiment record has two lives. At design it states the hypothesis, the single measure, the sample size and the decision rule before any data exists. At read-out it adds the result and the call. The same artifact carries both, so the rule written first is the rule applied after.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry, `activeHypotheses`, `learnings`, `brandVoice`, `wordsToAvoid`.
2. **Lists.** `list_artifacts(type: "ab_test")` for earlier records, so the new one does not repeat a tested change; `get_metrics(source, metric, since)` for the baseline of the chosen measure over the last eight weeks; `list_research_entries` for evidence behind the hypothesis.
3. **Adapters.** The workspace's `analytics` adapter supplies the baseline, the event counts per variant and the funnel. If it is not connected, design mode still runs from the baseline in `get_metrics`; read-out mode stops with: "This step needs analytics (PostHog, GA4 or Plausible). Connect one and run again." If the person pastes counts per variant, use them and label them "pasted".
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "experiment-record")`; else offer `references/experiment-record-rubric.md` (conventions, section 5).
6. **Questions.** Mode: if an artifact tagged `experiments` for this change exists with status open, it is a read-out; otherwise design. Ask for the change and the measure only if Quiver and the person's message do not give them. Confirm the baseline in one line rather than asking for it.

## Method

Load `references/method.md` for the sample size formula, the read-out arithmetic and a runnable script.

### Design

1. **Check the history.** If an earlier record tested the same change on the same audience, say so, link it, and stop to ask whether the change is meant to be a retest.
2. **Write the hypothesis.** One sentence: "Changing <X> for <audience> will move <measure> from <baseline> by at least <minimum effect>, because <reason from research or a learning>." The reason must cite a research entry, a quote or a context learning. A hypothesis with no cited reason is recorded as a guess and said to be one.
3. **Choose one primary measure.** The measure closest to the change that the Strategy artifact or the journey cares about. One. A guardrail measure (one that must not fall) is allowed beside it. Every other metric is exploratory and is labelled so in the read-out.
4. **Set the minimum effect.** The smallest change worth acting on, stated in the measure's own unit, from the person; propose one from the baseline's usual range and ask to confirm. Never pick it after seeing results.
5. **Size it.** Compute the sample per variant from the baseline and the minimum effect, and the weeks to reach it at the current traffic, rounded up to full weeks so every weekday is represented. If the weeks exceed eight, say the test is not worth running at this traffic and offer a larger change, a measure closer to the change, or no test.
6. **Write the decision rule.** Before launch: "Ship the variant if the 95% interval on the lift is above zero and the guardrail holds. Keep the control if the interval is below the minimum effect. Otherwise inconclusive, and the record says so." The rule is stored and not edited after launch.
7. **Say how it is run.** What each variant is, how traffic is split, where the event is recorded, and who builds it. Artemis does not change the live page or product; a task goes to the owner.

### Read-out

8. **Check the run.** Dates, planned and actual sample per variant, split ratio, and whether the run reached the planned sample. A run stopped early is read as inconclusive unless the rule says otherwise. Check for a sample ratio mismatch: if the split differs from plan by more than 1 percentage point, say so and do not call a winner.
9. **Compute.** Lift, 95% interval and p-value for the primary measure, and the guardrail. Use the script in `references/method.md`.
10. **Make the call.** Apply the stored rule, nothing else. The call is one of: ship, keep control, inconclusive. Write what the number allows and what it does not. Exploratory metrics are listed without a call.
11. **Log it.** `record_metrics(rows)` with the primary measure per variant. Update the artifact with the result.
12. **Feed context.** A result with a clear call becomes a `propose_context_update` to `learnings` (add) with the evidence and the link to the record. If it confirms or kills an item in `activeHypotheses`, propose a `correct` with `what_is_wrong` stating what the result showed. Never apply it.
13. **Hand off.** `create_task` for the owner to ship the variant or remove it, with the measure to watch afterward.

## Output

- **Deliverable.** Follows `references/experiment-record-template.md`, every section in order and within its word range. Match the specificity of `references/example-quartzline.md`, not its lengths, measures or numbers.
- **Becomes.** One artifact: `save_artifact(type: "ab_test", title: "Experiment: <change> <YYYY-MM-DD>", skill_used: "artemis:experiments", tags: ["artemis", "experiments", "<audience slug>"])`. The read-out uses `update_artifact` on the same record.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** At read-out, one `yes_no` decision: "Roll out <variant> to all <audience> traffic?", with the score, the biggest reason and the evidence link. A yes creates the task in step 13; this skill never edits the live product. At design, no decision; the artifact ends with its open decisions only if the person has to choose the minimum effect or the measure.

## Pitfalls

- Choosing the measure or the minimum effect after seeing the results.
- Stopping when the interval first clears zero.
- Calling a flat result a "learning" when the test was too small to see the minimum effect.
- Several primary measures, which makes any win a coin flip.
- Reading exploratory segments as findings.
- Testing a change with no cited reason, then writing a reason afterward.
- Leaving a finished test open so it never reaches `learnings`.

## Related

- `artemis:ab-testing`: test mechanics and statistics background.
- `artemis:tracking-plan`: the events the measure needs.
- `artemis:cro`: where test ideas come from.
- `artemis:strategy`: the measures an experiment should serve.
- `artemis:context-proposal`: how a learning reaches context.
