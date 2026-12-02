---
name: developer-survey
description: "When the person wants to survey the developer audience: design the questions, choose the sample, write the invitation, and then synthesise the responses into research and a report. Also use when they say 'run a developer survey', 'survey our users', 'state of <our category> survey', 'send a questionnaire', 'analyse these survey results', or the casual 'can we ask 500 devs what they use for x'. For one-to-one conversations, see interview-guide. For watching developers use the product, see developer-evaluation."
metadata:
  artemis-inputs: "audience, goal, mode (design or synthesise), recipient list or channel, response data (synthesise mode)"
  artemis-reads: "positioning, audience, hypotheses, objections, voice"
  artemis-pulls: "research"
  artemis-writes: "artifact, research, task, decision"
  artemis-adapters: "email (optional)"
  artemis-output-type: "developer-survey"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Developer survey

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `activeHypotheses`, `objections`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`.
2. **Lists.** `list_research_entries` for the audience, so the survey tests what interviews found and does not ask what is known. `list_artifacts` for an earlier "Developer survey" to compare against.
3. **Memory.** `recall(query: "developer survey", scope: "me")` and `recall(query: "developer survey", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `developer-survey` (conventions, section 5). When there is none, offer the shipped one in `references/developer-survey-rubric.md`.
5. **Mode.** Design (no responses yet) or synthesise (response data supplied). An existing survey artifact means synthesise.
6. **Questions.** Ask only what Quiver doesn't answer: the decision the survey informs, the recipient list or channel, and the tool the form lives in. Confirm the audience in one line.

## Method

Load `references/method.md` for question rules, sample size and the analysis rules.

**Design mode**

1. **Name the decision.** "What will we do differently depending on the answer?" If nothing, do not survey. List the three to five questions the survey answers, each tied to a hypothesis or a gap in research.
2. **Take what is known from research.** Use `customerLanguage` and prior themes to write answer options in the audience's words. Closed questions test what interviews found; open questions find what they missed.
3. **Write the instrument.** Ten questions or fewer, five minutes. One screener question that confirms the respondent is in the audience. Each question: one idea, neutral wording, answer options that are mutually exclusive and complete with `Other (please say)`, a "none of these" where it applies. Order from easy and factual to opinion; sensitive items last. Maximum two open questions.
4. **Choose the sample.** State the population, how recipients are chosen, and the number needed for the margin of error the decision tolerates (method gives the formula). Recipients are the person's own list or channel; the skill never buys or scrapes a list.
5. **Plan distribution.** Channel, send date, one reminder, close date, the response-rate guess and what happens if the rate is below it. State the bias of the channel (newsletter readers are more engaged than users in general).
6. **Draft the invitation and reminder.** In `brandVoice`, plain words: who is asking, why, length, what happens to the answers, anonymity, any incentive, the link. No words from `wordsToAvoid`.
7. **Pilot.** Two colleagues or friendly developers take it and time it; fix anything that confuses them. Record the pilot in the artifact.
8. **Raise the decision.** Sending contacts people, so the run ends in a decision (below).

**Synthesise mode**

9. **Clean.** Remove incompletes and respondents who fail the screener; report the counts. Never remove an answer because it is inconvenient.
10. **Report counts with the base.** For each question: n answering, the share per option, and the margin of error for the total. Subgroups under 30 are marked `thin` and not compared.
11. **Code the open answers.** Read all, cluster by theme, count authors per theme, keep verbatim quotes with the respondent's stated role.
12. **Check hypotheses.** Supported, contradicted or silent, with the figure. Contradictions first.
13. **Compare.** With the previous survey when one exists, only on questions asked the same way.
14. **File.** `save_research_entry` with the themes, figures and quotes, `source_type: "survey"`, titled `Developer survey: <survey name> <YYYY-MM-DD>`. Research entries have no tags; the title prefix finds it. `create_task` for follow-ups. Context changes follow `research-ingest`'s threshold; propose via `propose_context_update` only when two independent sources support it, and the survey counts as one.

## Output

- **Deliverable.** Follows `references/developer-survey-template.md`, every section in order and within its word range. Match the specificity of `references/example-marlin-sdk.md`, not its lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Developer survey: <goal> <YYYY-MM-DD>", skill_used: "artemis:developer-survey", tags: ["artemis", "developer-survey", "<audience slug>"])`, updated with `update_artifact` in synthesise mode, plus a research entry.
- **Score.** Against the rubric, routed by conventions section 6. Design mode scores sections 1 to 6; synthesise mode scores the whole.
- **Ends with.** Design mode: one `yes_no` decision, "Send the <goal> survey to <n> recipients on <send date> as drafted?", with the score, the biggest reason and the evidence link. A yes is carried out through the workspace's `email` adapter, with the reminder sent on its date only if the yes covers it, and completes with `complete_decision(id, result_url | error)`. Without the `email` adapter the run names what unlocks it (Resend, Loops or Customer.io) and hands over the invitation text and recipient instructions for the person to send. Synthesise mode ends with no decision, and a results post, if wanted, goes through `content-draft`.

## Pitfalls

- Surveying without a decision to inform.
- Leading wording or answer options that overlap.
- A twenty-question form that only the most patient finish.
- Reporting percentages without the n.
- Comparing subgroups of five.
- Treating a newsletter's respondents as all developers.
- Sending without the person's yes, or buying a list.

## Related

- `artemis:interview-guide`: find the questions worth asking at scale.
- `artemis:research-ingest`: file raw responses or free text.
- `artemis:developer-evaluation`: observe behaviour, not stated opinion.
- `artemis:content-draft`: publish the results.
