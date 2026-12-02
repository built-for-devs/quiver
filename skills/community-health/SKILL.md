---
name: community-health
description: "When the person wants to know what is happening in their developer community: what's being asked, what goes unanswered, who is active, what is rising, and replies drafted for the threads nobody answered. Also use when they say 'community health', 'unanswered threads', 'what is the community asking', 'who are our most active members', 'weekly community report', 'draft replies for the forum', or casually 'what's going on in discord'. For one reply to one thread, see community-reply. For designing a community, see community-marketing."
metadata:
  artemis-inputs: "audience, community (name and where it lives), period (default: the last 7 days), reply target in hours (default 24)"
  artemis-reads: "audience, voice, proof, objections, learnings"
  artemis-pulls: "research, content, artifacts, tasks"
  artemis-writes: "artifact, research, task, context-proposal, decision"
  artemis-adapters: "community (optional)"
  artemis-output-type: "community-health-report"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Community health

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: the audience entry (`audiences.<slug>`, else `icpDefinition`), `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections` and `learnings` when present. Proof points and context are the only source for what the product does when a reply draft says so.
2. **Lists.** `list_artifacts` for the previous `community-health-report` for this community (the comparison period and the threads already drafted). `list_content` for docs pages, posts and changelog entries a reply can link; a reply link comes from this list or from a URL the person supplied. `list_research_entries` for earlier entries about this community. `list_tasks` for open follow-ups on threads.
3. **Adapter.** The workspace's `community` adapter (Discord, Discourse or a Slack community): read channels, unanswered threads, members active. When it is not connected, the person pastes an export of the period's threads (title, link, author, opened time, each reply with author and time). The counts then come from the paste and the coverage line says so. With no adapter and no paste, stop at method step 1 and say: "This step needs community (Discord, Discourse or Slack community). Connect one, or paste the period's threads, and run again."
4. **Memory.** `recall(query: "community replies", scope: "me")` and `recall(query: "community replies", scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "community-health-report", audience: <slug>)`. When the workspace has none, offer the shipped one in `references/community-health-report-rubric.md`.
6. **Questions.** Ask only what neither Quiver nor the adapter answers: which team members can answer engineering questions (the owners for follow-ups), and the reply target when the person wants something other than 24 hours. Confirm context where it speaks: "Context says the audience is platform engineers. Still the people in this community?"

## Method

Load `references/method.md` for the definitions, the rising-topic rule and the reply-draft rules.

1. **Read the period's threads.** Through the adapter or the paste. Record how many threads, channels and members were read; a channel the adapter couldn't read goes in the coverage line.
2. **Classify each thread.** Topic (setup and install, errors, how-to, feature request, bug, comparison with another tool, off-topic), status (answered by the team, answered by a member, unanswered, closed as resolved), time to first reply, and whether the asker confirmed the answer. Classify from the thread text. A thread whose topic is unclear is "other" and listed in the coverage line if there are more than five.
3. **Compute the measures** with their denominators, for this period and the previous report's: threads opened, threads eligible (opened at least the reply target before the period ended), threads unanswered, median time to first reply, share answered first by a member, active members, new members who posted, helpers who went quiet. Compare with the previous report; with none, say there is no comparison.
4. **Apply the silent rule.** For a recurring run, when no thread is unanswered past the reply target and no topic is rising, the whole output is one line: `community-health: nothing new (threshold 1 unanswered thread or 1 rising topic).` No artifact, no decision.
5. **Find rising topics.** A topic is rising when it has at least 5 threads and at least twice the previous period's count (a previous count of 0 counts as 1). Name the topic, the counts and 2 to 3 example threads. A rising topic may mean a docs gap, a bug or a comparison the audience is making; say which it looks like and what in the threads shows it.
6. **List who is active.** The most helpful members by answers given to others (not by messages), new members who got an answer, and members who answered often in the previous period and not in this one. Use handles as they appear publicly. Never rank members on private data or guess employer or role.
7. **Draft replies for the unanswered threads.** One draft per thread, under 90 words, in `brandVoice`, one link. The draft answers from docs, context or proof only. When the answer isn't there, the draft says what is known, asks the one question needed to diagnose it, and says the team will look; it promises no fix and no date, and it claims no capability absent from context. Create a task for the right owner (`create_task`, imperative, dated) for each thread that needs an engineer.
8. **Route what the threads teach.** Each rising topic becomes one `save_research_entry` (source: the community, the period, the thread links, quotes with handles). Three or more threads raising the same objection or switching reason can become a `propose_context_update` on `objections` or `switchingDynamics`, with the complete proposed list and the thread links as evidence; call `get_context` first and never repeat an existing item. Members who answer often are noted for `artemis:ambassador-program`; the skill contacts no one.
9. **Save and raise decisions.** One artifact for the report and one `yes_no` decision per reply draft.

## Output

- **Deliverable.** Follows `references/community-health-report-template.md`, every section in order and within its word range. Match the specificity of `references/example-mossgate.md`, not its measures, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Community health: <community> <period end YYYY-MM-DD>", skill_used: "artemis:community-health", tags: ["artemis", "community-health", "<audience slug>"])`; research entries and tasks as above. A same-day rerun for the same community uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6. Public replies are always decisions.
- **Ends with.** One `yes_no` decision per reply: "Post this reply in thread 'Rate limit per consumer returns 429 for all' as drafted?"

```json
{
  "type": "yes_no",
  "question": "Post this reply in thread 'Rate limit per consumer returns 429 for all' as drafted?",
  "summary": "Unanswered for 31 hours. The reply links the rate-limiting guide and asks for the plugin config.",
  "artifact_id": "a_e61b08",
  "evidence_url": "https://forum.mossgate.example/t/3381",
  "recommend": "yes",
  "reason": "The asker's problem matches the guide's third section and the draft asks for the one missing detail.",
  "score": 8,
  "action": { "skill": "community-health", "params": { "step": "mark-posted", "thread": "https://forum.mossgate.example/t/3381" } }
}
```

A yes approves the reply. The person posts it, since the community adapter reads and does not post. The carry-out step asks for the link to the posted reply and completes the decision with it.

When `create_decision` does not exist, end the artifact with the Decisions block from conventions section 9.

End the run with the artifact link, a coverage line (channels read, channels not readable, threads classified as other, previous report found or not), the score and the decisions.

## Pitfalls

- Counting messages as activity. Count answers given to other people.
- A reply target that nobody agreed to. State it in the report and let the person change it.
- Drafts that promise a fix or a date, or describe features not in context.
- Ranking people. Name who helps; leave out scores for individuals.
- Treating every comparison thread as a threat. A rising comparison topic is research.
- Contacting a helper from this skill. Ambassador outreach is a separate decision.
- Quoting a private channel. Use public threads only.

## Related

- `artemis:community-reply`: one reply to one thread, in voice.
- `artemis:community-marketing`: the design of the community itself.
- `artemis:ambassador-program`: what to do with the members who help most.
- `artemis:feedback-capture`: bugs and requests found in threads.
- `artemis:office-hours`: a live format for the questions that keep coming up.
