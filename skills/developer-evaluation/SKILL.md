---
name: developer-evaluation
description: "When the person wants developers who match an audience to evaluate the product: a screener, invitations, a session protocol with tasks, and a synthesis of what they found into feedback and research. Also use when they say 'recruit developers to try it', 'run a usability test with developers', 'developer evaluation', 'get outside eyes on onboarding', 'beta testers', or the casual 'i want 6 devs to try the new quickstart'. For the team using its own product, see dogfooding. For asking many developers at once, see developer-survey."
metadata:
  artemis-inputs: "audience, what is evaluated, number of sessions, candidate list or source, incentive, mode (plan or synthesise)"
  artemis-reads: "positioning, audience, hypotheses, voice"
  artemis-pulls: "research"
  artemis-writes: "artifact, research, task, decision"
  artemis-adapters: "email (optional)"
  artemis-output-type: "developer-evaluation"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Developer evaluation

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `activeHypotheses`, `brandVoice`, `wordsToUse`, `wordsToAvoid`.
2. **Lists.** `list_research_entries` for the audience, to choose tasks that test what is unknown and to avoid re-asking what research already answers. `list_artifacts` for an earlier "Developer evaluation" on the same subject.
3. **Memory.** `recall(query: "developer evaluation", scope: "me")` and `recall(query: "developer evaluation", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `developer-evaluation` (conventions, section 5). When there is none, offer the shipped one in `references/developer-evaluation-rubric.md`.
5. **Mode.** Plan (no sessions held) or synthesise (session notes exist). Continue an existing evaluation artifact in synthesise mode.
6. **Questions.** Ask only what Quiver doesn't answer: what is evaluated (quickstart, docs, SDK, a feature), where candidates come from (a list the person supplies, a community, existing users), the incentive if any, and the number of sessions. Confirm the audience in one line.

## Method

Load `references/method.md` for the screener, the task design and the session protocol.

**Plan mode**

1. **Define what is evaluated and the question.** One subject and one question ("can a developer reach a working request in 15 minutes from the quickstart?"). Tie it to a stage in the journey: Discovery, First Impression, Onboarding Setup, First Value, Adoption, Expansion or Advocacy.
2. **Write the screener.** Six questions from the audience profile: role, stack, recent experience with the problem, tools used, company size, and one disqualifier (works for a competitor, or on the product). Developers who already use the product are separate from newcomers; decide which the evaluation needs.
3. **Choose the sample.** Five to eight sessions find most usability problems; fewer than five leaves single-person findings unchecked. Split by newcomer and existing user when both matter.
4. **Design tasks.** Three to five tasks, each a goal in the developer's words with a success condition and a time limit, none naming the feature or the path. Order them to follow the journey stage.
5. **Write the protocol.** Consent and recording, think-aloud instruction, no coaching rule, how long to wait before offering a hint, the hint ladder, and the observer note sheet.
6. **Draft the invitation.** In the workspace voice, plain words: what it is, how long, what they do, what they receive, what happens with the recording. No promises about the product. The invitation goes to named candidates only.
7. **Raise the decision.** Sending an invitation contacts people and an incentive spends money, so the run ends in a decision (below). Nothing is sent before a yes.

**Synthesise mode**

8. **Transcribe the notes.** One row per observation: session, task, what happened, time, quote, hint used.
9. **Score each task per session.** Completed without a hint, with a hint, or failed, and the time.
10. **Cluster friction.** Group observations by cause, not by session. A finding needs at least two sessions (or one session with a failure on the success condition) to be reported as a finding; one-session observations are `watch` items.
11. **Rank findings.** By how many sessions hit it, how severe (blocked, slowed, annoyed) and which journey stage. Keep the three columns; do not blend.
12. **File.** `save_research_entry` with findings and quotes, `source_type: "interview"`, titled `Developer evaluation: <product area> <YYYY-MM-DD>`. Research entries have no tags; the title prefix finds it. Each finding the product team can act on becomes a feedback item: `create_task` with the finding, the evidence and the quote, ready for `feedback-route`. Propose context changes only through `research-ingest`'s threshold.

## Output

- **Deliverable.** Follows `references/developer-evaluation-template.md`, every section in order and within its word range. Match the specificity of `references/example-owlbank.md`, not its lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Developer evaluation: <subject> <YYYY-MM-DD>", skill_used: "artemis:developer-evaluation", tags: ["artemis", "developer-evaluation", "<audience slug>"])`, updated with `update_artifact` in synthesise mode. Synthesise mode also writes a research entry and tasks.
- **Score.** Against the rubric, routed by conventions section 6. Plan mode scores sections 1 to 6; synthesise mode scores the whole.
- **Ends with.** Plan mode: one `yes_no` decision, "Send these <n> invitations for the <subject> evaluation, with a <amount> incentive each?", with the score, the biggest reason and the evidence link. A yes is carried out through the workspace's `email` adapter, one message per candidate, and completes with `complete_decision(id, result_url | error)`. Without the `email` adapter the run names what unlocks it (Resend, Loops or Customer.io) and gives the person the invitation text to send. Synthesise mode ends with no decision.

## Pitfalls

- Recruiting people who already like the product and calling it an evaluation.
- Tasks that name the button ("click Deploy") rather than the goal.
- Coaching during the session, which hides the problem.
- Treating one developer's trouble as a finding.
- Sending any invitation or incentive before a yes.
- Storing recordings or names outside the research store.

## Related

- `artemis:dogfooding`: the team's own use of the product.
- `artemis:developer-survey`: the same question across many developers.
- `artemis:interview-guide`: talk with developers without a task.
- `artemis:research-ingest`: file raw session transcripts.
- `artemis:feedback-route`: carry a finding into the tracker on a yes.
