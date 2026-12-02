---
name: talk-and-workshop
description: "When the person wants an abstract, outline and slide content for a conference talk, meetup talk or workshop, or answers to a call for proposals (CFP). Also use when they say 'write a CFP submission', 'abstract for the conference', 'outline a talk on', 'plan a workshop for', 'help me pitch a talk', or 'what should I speak about'. For choosing which events to speak at, see event-brief. For the live product walkthrough inside a talk, see demo-script."
metadata:
  artemis-inputs: "audience, topic, format, event, length_minutes, speaker"
  artemis-reads: "positioning, audience, messaging, voice, proof, learnings"
  artemis-pulls: "research, quotes, content, artifacts"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "talk-kit"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Talk and workshop

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill drafts. It never submits a proposal. No adapter writes to a CFP form, so a yes on the decision means the speaker submits it.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `coreProblem`, the audience entry, `messagingPillars`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `learnings` when present.
2. **Lists.**
   - `list_research_entries` and `list_quotes` filtered to the audience, for the problems they name and the evidence available.
   - `list_content` for posts, docs and reports on the topic: material the speaker can build on and cite.
   - `list_artifacts` for an `event-brief` result on this event, which holds the event's audience and the role to play (speak).
3. **Memory.** `recall(query: "talks and CFPs", scope: "me")` and `recall(query: "talks and CFPs", scope: "workspace")` when the memory tools exist. The speaker's bio, prior talk links and speaking preferences are working preferences, so they come back here.
4. **Rubric.** Look up the workspace rubric for `talk-kit` (conventions, section 5). When there is none, offer the shipped one in `references/talk-kit-rubric.md`.
5. **Questions.** Ask only what Quiver didn't answer:
   - The CFP or event text, pasted: fields, character or word limits, theme, rules on vendor talks, deadline. No declared tool reads a link.
   - The format (talk or workshop) and the slot length in minutes.
   - The speaker's name, role and one first-hand thing they did on the topic. Take the bio from memory when it is stored; confirm it in one line.
   - Confirm the audience in one line rather than asking again.

## Method

Load `references/method.md` for the abstract limits, pacing table and workshop design rules.

1. **Record the call.** Put every field the CFP asks for in the constraints table with its limit. Note whether vendor or product talks are allowed. If the pasted text lacks a limit, use the defaults in `references/method.md` and mark them "default".
2. **Find the first-hand evidence.** A talk needs something the speaker or the team did, measured or built. Look in `proofPoints`, research entries, published content and what the person tells you. If the speaker has no first-hand evidence on the topic, say so and propose the nearest topic that does have some. Do not write a talk from the category's common knowledge.
3. **State the thesis and the takeaway.** The thesis is one sentence a listener could repeat. The takeaway is what a listener does differently afterward. If the takeaway cannot be written as an action, the topic is not ready; reshape it.
4. **Match the room.** Who attends, at what level, and what they came for, from the event's theme and the audience entry. A topic for platform engineers submitted to a frontend conference is rewritten around the frontend problem or dropped.
5. **Handle the vendor rule.** When the event bans vendor pitches, the abstract names the technique and the evidence, not the product. The bio carries the affiliation. When it allows product talks, the product appears as the setting for the evidence. In either case the product takes at most one tenth of the time.
6. **Write the submission at the limits.** Title, short abstract, long abstract, takeaways, level, prerequisites, bio, notes to organizers. The first sentence of each abstract states the problem the audience has, in `customerLanguage`. Every field is inside its limit.
7. **Build the outline.** Use the pacing table in `references/method.md`: opening, three sections, close, questions. Minutes sum to the slot length. Each section states its point, its evidence and the source of the evidence.
8. **Write slide content or the workshop plan.**
   - Talk: one row per slide: its time, a title written as the claim, what is on the slide, the speaker notes in spoken English, the source. Claims on slides trace to evidence; no stock statistics.
   - Workshop: learning objectives that can be observed, prerequisites, a setup check sent before the day, exercises each with task, expected result, minutes, a common failure and a hint, at least half the time hands-on, and a fallback if setup fails.
9. **Answer CFP questions.** "Why you", "why this audience", "what has been presented before": from context and what the speaker supplied. No invented credentials, previous talks or audience figures.
10. **Record what was skipped.** Topics and angles considered and dropped, with reasons.
11. **Score and route** by conventions section 6.

## Output

- **Deliverable.** Follows `references/talk-kit-template.md`, every section in order and within its word range. Match the specificity of `references/example-hatchling.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Talk kit: <talk title> <YYYY-MM-DD>", skill_used: "artemis:talk-and-workshop", tags: ["artemis", "talk-and-workshop", "<audience slug>"])`. A same-day rerun for the same event and speaker calls `update_artifact`. A `create_task` for the submission deadline, dated, with the speaker as owner, and one for each piece of evidence still to collect.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Submit the abstract '<title>' to <event> as drafted?" with the score, the biggest reason and the CFP or event-brief as evidence. Its action:

```json
{
  "skill": "decisions",
  "params": {
    "mode": "handoff",
    "artifact_id": "art_2d6f90",
    "event": "Droidstack Summit 2027",
    "cfp_url": "https://droidstack.example/cfp",
    "deadline": "2027-01-15"
  }
}
```

  A yes hands the submission text to the speaker. The speaker gives the confirmation link after submitting, and the `decisions` skill completes the decision with it.

## Pitfalls

- Writing from common knowledge when the speaker has no first-hand evidence.
- An abstract that describes the product to an audience that came for a technique.
- A title that names the product or an adjective instead of the problem.
- Exceeding a field limit by a few words, which gets a submission rejected unread.
- Minutes in the outline that do not sum to the slot.
- A workshop with a lecture-heavy first hour and a setup that has no fallback.
- A statistic on a slide with no source.

## Related

- `artemis:event-brief`: scores events attend, speak or sponsor.
- `artemis:demo-script`: the live walkthrough inside a talk.
- `artemis:content-draft`: the post that comes from the talk after it is given.
- `artemis:webinar`: a hosted session instead of an event slot.
- `artemis:decisions`: answers the submit decision and records the confirmation link.
