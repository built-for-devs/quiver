---
name: win-loss
description: "When the person wants to capture and make sense of why deals were won, lost or churned: post-deal and churn conversations, call transcripts, deal notes. Also use when they say 'why did we lose', 'why did they pick [competitor]', 'win loss analysis', 'churn interviews', 'what do lost deals say', 'debrief on the deal with [name]', or 'what should we ask someone who churned'. For raw interview or doc ingestion with no deal outcome, see research-ingest. For sales cards from the findings, see battlecards."
metadata:
  artemis-inputs: "audience, source (transcript, notes, deal list or meeting range), outcome (won, lost or churned)"
  artemis-reads: "positioning, audience, competitors, voice, objections, switchingDynamics, hypotheses"
  artemis-pulls: "research, competitors"
  artemis-writes: "artifact, research, context-proposal, task"
  artemis-adapters: "meetings (optional)"
  artemis-output-type: "win-loss-synthesis"
  artemis-public: "false"
  artemis-decision: "none"
---

# Win-loss

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `competitiveLandscape`, `whyAlternativesFallShort`, `customerLanguage`, `objections`, `switchingDynamics`, `activeHypotheses`.
2. **Lists.** `list_research_entries(segment: <audience slug>, limit: 100)` filtered to titles starting `Win-loss:`, so each new conversation is compared with the ones already filed. `list_competitors` to normalise competitor names to slugs. `list_quotes` for quotes already stored.
3. **Source.** A transcript or notes the person provides; a meeting range read through the workspace's `meetings` adapter (list, then transcript) when it is connected; or a list of deals with outcomes. Without `meetings`, work from what the person pastes and name what the adapter would have added: transcripts without copy and paste.
4. **Memory.** `recall(query: "win-loss", scope: "me")` and `recall(query: "win-loss", scope: "workspace")` when the memory tools exist.
5. **Rubric.** Look up the workspace rubric for `win-loss-synthesis` (conventions, section 5). When there is none, offer the shipped one in `references/win-loss-synthesis-rubric.md`.
6. **Questions.** Ask only what Quiver and the source didn't answer: the outcome and the deal's segment when the source doesn't say, and whether the source allows quoting. Confirm the rest in one line: "Three lost deals to Hookmill from the sales calls on 10 to 24 Nov, audience platform-engineers. Right?"

## Method

Load `references/method.md` for the reason taxonomy, the forces model and the question guide for capturing a new conversation.

1. **Choose the mode.** Capture mode: the person is about to hold or has just held a conversation and has no transcript. Produce the question set in `references/method.md` and stop; the conversation happens outside the skill and the skill never contacts the other party. Synthesis mode: there is a transcript, notes or a set of them. Run steps 2 to 9.
2. **Record each conversation.** One record per conversation, with: outcome (won, lost, churned); date; segment (company size band, stack, use case, audience slug); who decided and who influenced; the trigger that started the search; the alternatives considered, normalised to competitor slugs; the stated reasons; the deciding factor in their words; what nearly changed the outcome; and a quoting permission flag taken from the source (`quote: ok`, `quote: anonymous`, or `quote: no`; default `anonymous`).
3. **Separate stated from revealed.** A reason a buyer gives ("too expensive") often differs from what their behaviour shows (they never asked for a discount, they asked about migration three times). Record both. When they conflict, the revealed one is listed first and the stated one beside it.
4. **Code the reasons.** Tag each deciding factor with one primary reason from the taxonomy (price, capability gap, integration, proof and trust, timing and priority, champion change, time to value, support, security or compliance, switching cost, other) and up to two secondary ones. Apply the forces model: push (what made them leave the old way), pull (what drew them to the choice), anxiety (what worried them), habit (what held them in place). Compare these with `switchingDynamics`.
5. **File each conversation.** `save_research_entry` once per conversation, titled `Win-loss: <outcome>: <company band> <YYYY-MM-DD>`, `source_type: "interview"` (or `"call"`), `contact_segment` set to the audience slug, `contact_stage` (`customer` for a win, `never_converted` for a loss, `churned` for a churn), and the outcome and each alternative's competitor slug as `Outcome:` and `Competitors:` lines in the notes. Research entries have no tags. If a research entry for the same source already exists, skip it and cite it; never send `raw_notes` to `update_research_entry`, which replaces the notes wholesale.
6. **Check the sample.** A pattern needs at least three conversations with the same outcome in the same segment. Fewer is a signal, written as "one conversation" or "two conversations", never as a trend. Keep wins, losses and churn in separate counts: do not average across them.
7. **Synthesise.** Count primary reasons by outcome and segment. For each reason with a pattern: the count out of the conversations, the stated-versus-revealed gap, one quote per conversation at most (only where permission allows), the competitor involved, and what it means for a named claim, objection or switching dynamic in context. For each signal below three: list it, with the conversation count.
8. **Check against context.** For each `objections`, `switchingDynamics` and `activeHypotheses` entry the conversations touch, say supported, contradicted or untested, with the count. Findings that point at a missing or wrong entry become a context proposal: `get_context`, then `propose_context_update` with the complete proposed value and a rationale naming the conversations. A proposal needs a pattern of three or more, not a signal.
9. **Write the follow-ups.** For each pattern: who owns the response, which skill does the work (`battlecards`, `messaging-doc`, `competitor-teardown`, `pricing`, `docs-audit`), and a date. `create_task` for each. For signals below three, one task: "capture N more conversations in this segment", owner named.
10. **Save the synthesis.** One artifact per run.

## Output

- **Deliverable.** Follows `references/win-loss-synthesis-template.md`, every section in order and within its word range. Match the specificity of `references/example-cairnworks.md`, not its lengths, competitors or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Win-loss synthesis: <audience> <YYYY-MM-DD>", skill_used: "artemis:win-loss", tags: ["artemis", "win-loss", "<audience slug>"])`. A same-day rerun updates it with `update_artifact`. One research entry per conversation (step 5). Context proposals through `propose_context_update`. Tasks through `create_task`.
- **Score.** Against the rubric, routed by conventions section 6. A synthesis that scores low is redrafted once; if it is still low, say which dimension limits it and what source would fix it.
- **Ends with.** No decision. The run ends with the artifact link, a coverage line (conversations read, conversations not readable, meetings adapter present or absent), the score, and the list of context proposals raised so a person can approve them in Quiver.

## Pitfalls

- Reading "price" as the reason because the buyer said so. Check what they asked for and did.
- Calling two conversations a trend.
- Averaging wins, losses and churn into one list of reasons.
- Quoting someone who gave notes under a no-attribution condition. Default to anonymous.
- Naming individuals in the artifact. Role, company band and segment are enough; a company name only when the source allows and the workspace's own CRM already holds it.
- Contacting a buyer to fill a gap. The skill never sends or schedules anything.
- Treating a competitor's name in a transcript as proof they were shortlisted. Record whether they were evaluated or only mentioned.

## Related

- `artemis:research-ingest`: when the material is not tied to a deal outcome.
- `artemis:battlecards`: when patterns about a named competitor should become sales lines.
- `artemis:competitor-teardown`: when lost deals point at a competitor's product claim worth testing.
- `artemis:messaging-doc`: when proof-and-trust reasons call for changed messaging.
- `artemis:audiences`: when the segments in the conversations don't match the audience entries.
- `artemis:developer-survey`: when more conversations are needed than the team can hold.
