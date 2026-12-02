---
name: feedback-trends
description: "When the person wants the feedback the workspace has collected grouped by theme and volume so product owners can see what developers raise most and what is moving. Also use when they say 'what are developers asking for', 'feedback themes', 'top feedback this month', 'feedback report for product', 'what are the biggest pain points', or 'summarise the feedback'. For capturing feedback, see feedback-capture. For reading support tickets as feedback, see support-insights."
metadata:
  artemis-inputs: "audience (optional), period (optional, default 28 days), owners (optional)"
  artemis-reads: "audience, hypotheses"
  artemis-pulls: "research"
  artemis-writes: "artifact, research"
  artemis-adapters: "none"
  artemis-output-type: "feedback-trends-report"
  artemis-public: "false"
  artemis-decision: "none"
---

# Feedback trends

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: the audience entries (`audiences.<slug>`, else `icpDefinition`) and `activeHypotheses`.
2. **Lists.** `list_research_entries(product_signal: true, limit: 200)` (paged as conventions section 13 says: repeat with `limit` doubled while a call returns exactly `limit` rows), keeping the entries whose `productNote` starts with `feedback;` (the line is defined in `feedback-capture`, `references/method.md`), over the period and the period before it, so every theme has a comparison. `list_artifacts` for the previous `feedback-trends-report`, so the theme list, its slugs and its mapping to problem slugs carry forward. `list_artifacts` tagged `feedback-close` for the shipped and declined outcomes behind `status: closed` records. `list_tasks` for open docs and pricing tasks that came from feedback records, to include them in the status mix.
3. **Memory.** `recall(query: "feedback trends", scope: "me")` and `recall(query: "feedback trends", scope: "workspace")` when the memory tools exist, for how the product owners want themes cut.
4. **Rubric.** Look up the workspace rubric for `feedback-trends-report` (conventions, section 5). When there is none, offer the shipped one in `references/feedback-trends-report-rubric.md`.
5. **Questions.** Ask only what Quiver didn't answer: who owns each theme when no earlier report names owners. Confirm the rest in one line: "28 days to 27 Nov against the 28 days before, all audiences. Right?"

## Method

Load `references/method.md` for the theme rules, the weight formula and the movement labels.

1. **Collect.** All feedback records created or updated in the period, plus the previous period for comparison. A record's voices count in the period when the voice was first seen or last seen in it.
2. **Carry forward the themes.** Read the previous report's theme list, with slugs and owners. Reuse a theme when a record fits it. A theme that no record fits any more is "resolved" or "quiet", with the reason.
3. **Assign themes.** Group records by cause, not by wording, using the matching rule in `feedback-capture` (`references/method.md`). A theme is a problem area an owner can act on ("Retries and rate limits"), not a type ("bugs") or a product area ("SDK"). Create a new theme only when three or more records share a cause and no existing theme fits. Merge two themes when their records share one fix. Record the theme to problem slug mapping in the report. Research entries have no tags; the only write to a record is moving it to another problem slug when two slugs are one cause, with `update_research_entry(id, product_note: "<the whole line>")`, never `raw_notes`.
4. **Count.** Per theme: records, distinct voices, distinct companies by band, severity mix, status mix (new, routed, closed, from each row's `productNote`; shipped and declined from the `feedback-close` artifacts), and voices new in the period. Voices are never summed across records without removing duplicates: a developer appearing in two records of a theme counts once in the theme.
5. **Weigh.** Compute the weight per `references/method.md`: distinct voices times the mean severity score. State the formula under the table. The weight orders the list; it does not choose what to build.
6. **Label movement.** Each theme is rising, steady, falling, new, quiet or resolved, by comparing voices in the period with voices in the previous period, with the thresholds in `references/method.md`. Report the numbers, not only the label.
7. **Cut by audience and stage.** For each audience entry, the top three themes by voices. Place each theme at the journey stage where developers hit it (Discovery, First Impression, Onboarding Setup, First Value, Adoption, Expansion, Advocacy), from the records' Problem field.
8. **Check loop health.** Of the records meeting the routing test, how many have a ticket; of the routed, how many have shipped; how many shipped fixes have a reply posted. Name the oldest unrouted record that meets the test, with its date.
9. **Tie to hypotheses.** For each `activeHypotheses` entry, the themes that support it, contradict it or say nothing, with voice counts. Do not propose context changes: that is `win-loss` and `research-ingest` territory. A finding that bears on a hypothesis is listed for the owner.
10. **Write the questions.** For each of the top five themes, one question the product owner can answer: "Is the Retry-After problem one fix or two?" Questions are about the evidence, not instructions to build.
11. **Save.** One artifact. Scheduled runs with fewer than five new records in the period and no theme moving between labels print the one-line silent output and save nothing (conventions, section 7).

## Output

- **Deliverable.** Follows `references/feedback-trends-report-template.md`, every section in order and within its word range. Match the specificity of `references/example-gridmoth.md`, not its lengths, themes or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Feedback trends: <audience or 'all'> <period end YYYY-MM-DD>", skill_used: "artemis:feedback-trends", tags: ["artemis", "feedback-trends", "<audience slug>"])`. A same-day rerun updates it with `update_artifact`. The theme to problem slug mapping is in the artifact; records change only when two problem slugs merge.
- **Score.** Against the rubric, routed by conventions section 6. A report that scores low is redrafted once; if it is still low, say which dimension limits it.
- **Ends with.** No decision. The run ends with the artifact link, a coverage line (records read, records without enough detail to theme, periods compared), and the score. A scheduled run with nothing above threshold prints `feedback-trends: nothing new (threshold 5 new records).`

## Pitfalls

- Ranking themes by number of mentions. Count distinct developers.
- Summing voices across records and double counting one developer.
- Inventing a theme for every record. A theme needs three records with one cause.
- Themes named after the product's modules instead of the developer's problem.
- Calling a theme rising from a change of one voice. Use the thresholds.
- Telling product owners what to build. The report states evidence and asks questions.
- Quoting a voice that is not `credit: ok` or anonymous by default.

## Related

- `artemis:feedback-capture`: creates the records this report reads.
- `artemis:feedback-route`: files tickets for records that meet the routing test.
- `artemis:feedback-close`: tells developers when fixes ship.
- `artemis:support-insights`: adds support tickets as a feedback source and finds deflection candidates.
- `artemis:weekly-report`: when the themes belong in the week's scorecard.
- `artemis:win-loss`: when themes point at why deals are lost.
