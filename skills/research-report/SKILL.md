---
name: research-report
description: "When the person wants an original report built from their own data: survey responses, product usage data or mined signals (interviews, support threads, community posts). Produces findings with the numbers behind them, chart specs, a landing page and a launch plan. Also use when they say 'write up the survey results', 'make a state-of report', 'turn our usage data into a report', 'original research for the blog', 'what does the data say we can publish' or 'we ran a survey, now what'. For analysing research to inform strategy rather than to publish, see customer-research. For an ungated asset built on a report, see lead-magnets."
metadata:
  artemis-inputs: "audience, data source (survey file, product data or signals), question"
  artemis-reads: "positioning, audience, messaging, voice, proof, hypotheses, learnings"
  artemis-pulls: "research, quotes, competitors"
  artemis-writes: "artifact, content, research, task, context-proposal, decision"
  artemis-adapters: "analytics (optional)"
  artemis-output-type: "research-report"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Research report

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: `positioningStatement`, `coreProblem`, the audience entry, `messagingPillars`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `activeHypotheses`, `learnings`. Missing `activeHypotheses` or `learnings` is named in the coverage line.
2. **The data.** One of three sources, and the skill names which in the title block:
   - **Survey.** A file the person supplies (CSV or spreadsheet export) with the questionnaire. Read the questionnaire first: question wording, answer options, who was asked.
   - **Product data.** Aggregates through the `analytics` adapter (PostHog, GA4 or Plausible). Without the adapter, ask for an export; the report then says the figures come from a supplied export. Only aggregate counts of at least 20 users leave the workspace.
   - **Signals.** `list_research_entries`, `list_quotes` and, with Treg (optional), scraped threads or posts. Signals show what people say, not how many; the report states counts of mentions as mentions and never as prevalence.
3. **Lists.** `list_research_entries` and `list_quotes` for the audience: earlier findings to compare and quotes marked publishable. `list_competitors`: published numbers from competitors the report should not contradict without a source.
4. **Memory.** `recall(query: "research report", scope: "me")` and `scope: "workspace"` when the memory tools exist: chart style, what the person never publishes, the survey's known sampling issues.
5. **Rubric.** Look up the workspace rubric for `research-report` (conventions, section 5); otherwise offer the shipped one in `references/research-report-rubric.md`.
6. **Questions.** Ask only what the data and Quiver don't answer: how respondents were recruited, the field dates, and whether respondents were told their answers would be published. Confirm the audience and the question in one line.

## Method

Load `references/method.md` for the sample checks, the interval formula (runnable), the chart rules and the landing page and launch plan structure.

1. **State the question.** One sentence the report answers for the audience, in `customerLanguage`. Findings that do not help answer it are left out, however interesting.
2. **Check the data.** Record n, how respondents were recruited, field dates, rows dropped and why (test rows, duplicates, incomplete). Name who is not in the sample. A sample recruited from the company's own newsletter is a sample of its readers; the report says so in its limits.
3. **Compute from rows.** Every figure comes from running code on the data, never from memory or estimation. Report counts with n, percentages with a 95 percent interval (`references/method.md`). A subgroup under 30 respondents is not reported as a finding. Two groups differ only when their intervals do not overlap; otherwise the report says there is no clear difference.
4. **Pick findings.** Three to seven. Rank by usefulness to the audience's question, then by how far they depart from what the audience believes. A finding is a claim with a number, an n and a chart.
5. **Report what cuts against the company.** For each active hypothesis in context, check the data against it. A result that contradicts `positioningStatement` or a `proofPoints` entry goes in the report's "where the data cuts against us" section, and raises a `propose_context_update` with the evidence. Hiding it fails the rubric.
6. **Spec the charts.** One chart per finding, specified as a table: chart type, axes, the data, title (the finding as a sentence), source line with n. Rules in `references/method.md`.
7. **Use quotes with care.** Quote only entries marked publishable. A quote without that mark is described, not quoted; never rewrite a quote.
8. **Write.** Summary in 80 to 150 words; findings in 80 to 150 words each, each opening with the number. `brandVoice`, `wordsToUse`, no `wordsToAvoid`. Limits and method in plain statements.
9. **Landing page.** Headline from the top finding; copy and form per `references/method.md`. Ungated summary and data; a gate on the full PDF only if the workspace's `learnings` or memory favour gating.
10. **Launch plan.** Ordered steps with owner, asset and the Artemis skill that produces it (`distribution`, `newsletter`, `pr`, `launch`). Dates are the person's; propose an order, not dates, unless the calendar has a slot.
11. **Score** against the rubric. A sure-no hit is a low. Below `low`: redraft once against the two lowest dimensions and rescore.
12. **Save and decide.** As in Output.

## Output

- **Deliverable.** Follows `references/research-report-template.md`, every section in order and within its word range. Match the specificity of `references/example-tallowmark.md`, not its channel mix, lengths or numbers.
- **Becomes.**
  - One artifact with the whole deliverable: `save_artifact(type: "other", title: "Research report: <title> <YYYY-MM-DD>", skill_used: "artemis:research-report", tags: ["artemis", "research-report", "<audience slug>"])`. Same-day rerun: `update_artifact`.
  - One content record with the publishable body (the summary, findings, the "cuts against us" section, method and limits): `save_content(content_type: "doc", title, body, tags: ["artemis", "research-report"])`, which saves a draft.
  - One research entry for the underlying findings: `save_research_entry` with the source type, n, field dates and the findings as claims, so other skills can cite it.
  - Context proposals from step 5: `propose_context_update` with the complete proposed value and the evidence.
  - Tasks: render each chart from its spec; build the landing page from section 6; get written consent for any quote not marked publishable.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision through `create_decision`: "Publish the report '<title>' as drafted?", with `recommend`, `reason`, `score`, `artifact_id` (the artifact), `evidence_url` (the research entry) and `action: { "skill": "content-publish", "params": { "content_id": "<id>", "target": "pr" } }`. Without `create_decision`, end with the Decisions block from conventions section 9.
- **Coverage line.** Source type, n, rows excluded, adapter or export used, hypotheses checked, proposals raised.

## Pitfalls

- A percentage with no n.
- Reading mention counts as prevalence.
- Findings that flatter the product while one contradicts it sits unreported.
- Reporting a subgroup of 12.
- Quoting a respondent who did not agree to publication.
- Computing figures by hand or from memory.
- Gating the whole report by default. Gate only what the workspace's learnings support.
- Claiming causation from a survey cross-tab.

## Related

- `artemis:customer-research`: research for strategy rather than publication.
- `artemis:content-publish`: carries out the yes on the report.
- `artemis:distribution`: per-channel drafts once the report is live.
- `artemis:lead-magnets`: an ungated or gated asset built on the report.
- `artemis:public-relations`: press angles from the report's strongest finding.
- `artemis:newsletter`: a block for the next issue.
