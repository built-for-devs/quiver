---
name: office-hours
description: "When the person wants to set up developer office hours (format, cadence, hosts, run sheet, promotion) or to turn the notes from a session into follow-up: answers, feedback, research and tasks. Also use when they say 'office hours', 'open Q&A with the team', 'ask the engineers session', 'notes from office hours', 'recap the session', 'what came out of office hours', or casually 'we want to do a weekly call with users'. For webinars, see webinar. For the community itself, see community-marketing."
metadata:
  artemis-inputs: "audience, hosts (named, with hours per week), first session date and time (for a plan), notes or transcript (for a follow-up)"
  artemis-reads: "audience, voice, positioning, proof"
  artemis-pulls: "research, content, artifacts, tasks"
  artemis-writes: "artifact, research, task, decision"
  artemis-adapters: "meetings (optional)"
  artemis-output-type: "office-hours-plan"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Office hours

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

Two runs share one artifact. A **plan run** sets up the format, cadence, run sheet and promotion. A **follow-up run** takes the notes or transcript of one session and fills the session log, the recap and the routing. Both update the same `office-hours-plan` artifact.

## Intake

1. **Context.** `get_context`, then read only: the audience entry (`audiences.<slug>`, else `icpDefinition`), `positioningStatement`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints` (a recap states product facts only from here or from docs).
2. **Lists.** `list_artifacts` for an existing `office-hours-plan` (a follow-up run updates it) and the latest `community-health-report` (demand: questions that needed a live answer). `list_research_entries` for where the audience asks for help and where it meets. `list_content` for docs pages a recap can link. `list_tasks` for follow-ups already open.
3. **Adapter.** The workspace's `meetings` adapter (Granola, Fireflies or Gong) is optional. With it, a follow-up run reads the session's list, notes and transcript. Without it, the person pastes the notes or transcript, and the coverage line says what the adapter would have added: speaker labels and timestamps.
4. **Memory.** `recall(query: "office hours", scope: "me")` and `recall(query: "office hours", scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "office-hours-plan", audience: <slug>)`. When the workspace has none, offer the shipped one in `references/office-hours-plan-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer: host names and hours per week, the first session date and time with its time zone, whether sessions are recorded, and for a follow-up the notes or transcript. Confirm context where it speaks: "Context says the audience is QA and test automation engineers. Still who the sessions are for?"

## Method

Load `references/method.md` for the cadence arithmetic, the run sheet and the follow-up classification.

### Plan run

1. **Establish demand and supply.** Demand is the count of questions in the last 28 days that needed a live answer (threads with 3 or more replies or no answer), from the latest community-health report or a count the person supplies, plus research entries where people ask to talk to someone on the team. Supply is each named host's hours per week for this and a named backup. With no demand evidence, say so, and plan the smallest cadence as a trial the review test will judge.
2. **Choose the format.** Options: open Q&A, topic-led, one-to-one slots, drop-in chat. Pick one from the demand evidence: questions that repeat favor topic-led; varied questions favor open Q&A; account-specific questions favor one-to-one slots. List the others as skipped with the reason.
3. **Set length and cadence by arithmetic.** Session length 30 or 45 minutes. Hours per session is the length plus 30 minutes of preparation plus 45 minutes of follow-up. Capacity is host hours per month divided by hours per session. Need is demand divided by 10 questions per session, rounded up. Choose the least frequent cadence (monthly, every second week, weekly) whose sessions per month are at or above need and at or under capacity. When need exceeds capacity, say so and plan at capacity.
4. **Choose channel and recording.** The channel is where the audience already is (research entries, the community's home). The default is notes only. A recording needs a notice in the promotion and at the start, and an opt-out for anyone who speaks. Say who holds the notes.
5. **Write the run sheet.** Minute by minute for the chosen length: opening and the recording notice, questions from the queue, live questions, parking lot, feedback ask, close. Include how a question the host can't answer is handled: the host says so, writes it in the parking lot, and a task goes to a named owner with an answer posted in the thread within 5 working days.
6. **Draft the promotion.** An announcement for the community, one short social post and a calendar invite description. Each has the real date, time and time zone, one link, what to bring (a question, a setup), what is not covered (account billing, private data), and the recording line. `brandVoice`; nothing beyond what the person confirmed about the session.
7. **Set the review test.** After 8 sessions: keep when average attendance is at least the number the person sets and at least half of sessions produced one filed feedback item; change when one holds; stop when neither does. The person sets the numbers.

### Follow-up run

1. **Read the session.** Notes or transcript through the adapter or paste. Record how many people spoke and the session date.
2. **Extract the questions.** One line per question: the asker's role (not their name), the question, whether it was answered live, the answer in one sentence, or the open item.
3. **Classify each** as answered, needs follow-up, feature request, bug, docs gap, or comparison. Feature requests and bugs become input for `artemis:feedback-capture`; docs gaps become a task for the docs owner.
4. **Write the research entry.** `save_research_entry` with the session date, themes, a count per classification, and quotes only from attendees who agreed to be quoted (otherwise paraphrase with role). Keep names out.
5. **Create tasks.** One `create_task` per open follow-up, owner named, due within the 5 working days the run sheet promised.
6. **Draft the recap post.** Questions and answers in the audience's words, links to docs and posts from `list_content`, open items with who is looking, the date of the next session. No attendee names or quotes without consent. Answers state product facts only from docs, context or `proofPoints`.
7. **Update the session log** and the artifact.

## Output

- **Deliverable.** Follows `references/office-hours-plan-template.md`, every section in order and within its word range. Match the specificity of `references/example-cairnway.md`, not its format, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Office hours plan: <audience name> <YYYY-MM-DD>", skill_used: "artemis:office-hours", tags: ["artemis", "office-hours", "<audience slug>"])`. Every other run for the same audience, including each follow-up, uses `update_artifact` on that artifact. A research entry and tasks come from follow-up runs.
- **Score.** Against the rubric, routed by conventions section 6. Public results always become a decision.
- **Ends with.** A plan run: one `yes_no` decision, "Publish the office hours announcement and invite as drafted?" A follow-up run: one `yes_no` decision, "Post the recap of the 2026-11-19 session in the forum as drafted?"

```json
{
  "type": "yes_no",
  "question": "Publish the office hours announcement and invite as drafted?",
  "summary": "Weekly 30-minute sessions, Thursdays 16:00 UTC, hosts Femi Adeyemi and Louisa Park, notes only. First session 2026-12-03.",
  "artifact_id": "a_b3a850",
  "evidence_url": "https://app.quiver.example/artifacts/a_7d12ee",
  "recommend": "yes",
  "reason": "21 questions in 28 days needed a live answer, which needs 3 sessions a month, and the hosts' hours cover 4.",
  "score": 8,
  "action": { "skill": "office-hours", "params": { "step": "mark-published", "session": "2026-12-03" } }
}
```

A yes approves the drafts. The person publishes the post, sends the invite and posts the recap, since no adapter here posts. The carry-out step asks for the link to what was published and completes the decision with it.

When `create_decision` does not exist, end the artifact with the Decisions block from conventions section 9.

End the run with the artifact link, a coverage line (meetings adapter used or a paste, community report found, research entries read), the score and the decisions.

## Pitfalls

- A cadence the hosts can't keep. A cancelled session costs more trust than a monthly one.
- Recording with no notice, or quoting an attendee in a recap with no consent.
- A recap that answers beyond what the docs or proof points say.
- Letting hard questions vanish. Every open item gets an owner and a date.
- Promotion with no date, time zone or link.
- Using sessions as a sales call. Account and pricing questions go elsewhere; say so in the promotion.
- Judging the program on one session. Wait for the number of sessions the review test names.

## Related

- `artemis:community-health`: the report that shows what needs a live answer.
- `artemis:feedback-capture`: bugs and requests found in the session.
- `artemis:research-ingest`: for a longer transcript that deserves full analysis.
- `artemis:webinar`: a one-way session with a topic and an audience size target.
- `artemis:community-reply`: replies to the threads a session leaves open.
