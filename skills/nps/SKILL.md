---
name: nps
description: "When the person wants an NPS or satisfaction survey designed and sent, or survey responses turned into a score, themes and follow-ups, with the score tracked over time. Also use when they say 'send an NPS survey', 'what is our NPS', 'make sense of these survey responses', 'who are our detractors', 'quarterly customer survey', 'track NPS over time', or, casually, 'how happy are customers, we have a spreadsheet of answers'. For interviews, see customer-research. For accounts going quiet, see churn-watch. For turning promoters into stories, see case-study."
metadata:
  artemis-inputs: "audience or segment, mode (design and send, or synthesize), responses (file or paste, for synthesize), survey period (optional)"
  artemis-reads: "audience, voice, positioning, learnings"
  artemis-pulls: "research, metrics"
  artemis-writes: "artifact, research, context-proposal, task, decision, metrics"
  artemis-adapters: "email"
  artemis-output-type: "nps-report"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# NPS

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, and `learnings` when present.
2. **Mode.** Two modes. Design and send: the survey, the segment and the send. Synthesize: responses already collected, turned into the score, themes and follow-ups. Ask which when the person's message does not say.
3. **The email adapter.** Sending needs the workspace's `email` adapter (Resend, Loops or Customer.io). When none is connected, the design-and-send mode stops at the send step: "This step needs email (Resend, Loops or Customer.io). Connect one and run again." The survey draft is still saved. Synthesis does not need the adapter. The adapter sends; it does not read responses. Responses reach this skill as an export or pasted text from the survey form or email tool the workspace uses.
4. **History.** `get_metrics(source: "custom", metric: "nps_score")` for the earlier scores, and `list_research_entries` for earlier NPS syntheses of the same audience. `list_artifacts` for the earlier survey, to reuse its wording so scores stay comparable.
5. **Run state.** `last_seen("nps")` returns recipients surveyed in the last 90 days, when the run-state tools exist.
6. **Memory.** `recall(query: "nps survey", scope: "me")` and `recall(query: "nps survey", scope: "workspace")` when the memory tools exist.
7. **Rubric.** Look up the workspace rubric for `nps-report` (conventions, section 5). When there is none, offer the shipped one in `references/nps-report-rubric.md`.
8. **Questions.** Ask only what Quiver doesn't answer: which recipients (a list the person supplies or a segment the email tool holds), the sender name, and the response file for synthesis. Confirm the rest: "The last survey asked the standard 0 to 10 question and one open question, in July, with a score of 34. Keep the wording so the scores compare?"

## Method

Load `references/method.md` for the score formula, the survey wording and the synthesis rules.

1. **Keep the question stable.** The score question is the standard one: "How likely are you to recommend <product> to a colleague?" on a 0 to 10 scale. Reuse the previous wording exactly when it exists; changing it breaks the trend and is called out. Add one open question: "What is the main reason for your score?" A second open question is optional.
2. **Define the segment and exclusions.** Recipients are one audience entry or one customer segment. Exclude people surveyed in the last 90 days (from `last_seen`), accounts in their first 30 days, and anyone on the do-not-contact list the person provides. State the recipient count and the segment.
3. **Write the email.** Short, in voice, from a named person, one sentence on why they are being asked, the score links or the form link, the opt-out line. No incentive. Never mention a score target.
4. **Design-and-send ends with a decision.** The artifact holds the survey, the email, the segment and the recipient count. The send happens only after the decision is answered yes, through the `email` adapter, by the `decisions` skill.
5. **Compute the score.** In synthesis: promoters (9 or 10) minus detractors (0 to 6), as a share of valid responses, rounded to a whole number. Report responses, response rate (when the recipient count is known), and the counts in each group. Under 30 responses, report the score labelled `small sample`.
6. **Cut by segment.** Plan, tenure, role, or any field in the export. Show a segment only with 10 or more responses; smaller ones are merged or left out and said so.
7. **Find themes in the open answers.** Read every comment. Tag each with a theme the comments themselves suggest (not a fixed list). Count comments per theme by group. Pull one verbatim quote per theme with the respondent's group, never their name unless the survey allowed it. A theme from fewer than 3 comments is listed as a single mention, not a theme.
8. **Close the loop.** List detractors who left contact details with the theme of their comment, and passives with a specific complaint. Write a short reply draft per detractor in voice that thanks, names what they said and asks one question. These are drafts for the account owners; none is sent by this skill.
9. **Record and compare.** `record_metrics` with `nps_score` (source `custom`, unit `score`, period `point`) and `nps_responses`. Compare to `get_metrics` history: the change, the earlier score and the dates. Say when the change is within what a sample of this size can move by (see method).
10. **Write the research entry.** `save_research_entry` with the themes, the quotes and the hypothesis signals. A theme that contradicts a messaging claim goes to `propose_context_update` as a `learnings` entry with the entry cited.

## Output

- **Deliverable.** Follows `references/nps-report-template.md`, every section in order and within its word range. Match the specificity of `references/example-mosaic-cli.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "NPS: <audience> <YYYY-MM-DD>", skill_used: "artemis:nps", tags: ["artemis", "nps", "<audience slug>"])`, plus in synthesis mode one `save_research_entry` and the metric rows. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision. Design-and-send: "Send the <audience> NPS survey to <n> recipients from <sender> as drafted?" Synthesize: "Send the <n> detractor follow-ups as drafted?" Each carries the score, the biggest reason and the evidence link (the survey artifact or the response export). Nothing is sent before the decision is answered yes.

## Pitfalls

- Changing the question wording and comparing the score with the last one.
- Reporting a score from a handful of responses without saying so.
- Reading a change as movement when the sample cannot show it.
- Naming respondents in a quote the survey did not promise to attribute.
- Surveying the same person every month.
- Treating a promoter as a story without asking. `artemis:case-study` starts with their permission.

## Related

- `artemis:customer-research`: interviews that explain the themes.
- `artemis:churn-watch`: accounts going quiet, often the same detractors.
- `artemis:expansion-plays`: promoter scores feed its advocacy signal.
- `artemis:case-study`: for promoters willing to be a story.
- `artemis:emails`: lifecycle email that is not a survey.
