---
name: deal-deck
description: "When the person wants a deck for one named prospect, built from the sales kit and what is known about that account. Also use when they say 'deck for the <company> call', 'tailor the deck for this deal', 'prep slides for the follow-up', 'what do we show the evaluator at <company>', or, casually, 'need a deck for marlowe by thursday'. For the reusable kit, see sales-kit. For a scoped offer with price and terms, see proposal. For answers to a security questionnaire, see rfp-answers."
metadata:
  artemis-inputs: "prospect (company name), contact or role, deal stage, call notes (optional), the ask"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, objections, switchingDynamics"
  artemis-pulls: "research, competitors, quotes, artifacts"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "crm"
  artemis-output-type: "deal-deck"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Deal deck

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `coreProblem`, the audience entry, `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`, `switchingDynamics`.
2. **The account.** Use the workspace's `crm` adapter: find the company, then read its contacts, deal stage, owner, notes and last activity. When no `crm` adapter is connected, stop at this step: "This step needs crm (Attio, HubSpot, Airtable, Folk or a Notion database). Connect one and run again." The person may paste the account record instead; the deck then marks every prospect fact `pasted by <name>` in the sources table.
3. **The kit.** `list_artifacts` for the artifact tagged `sales-kit` and the audience slug, then `get_artifact`. When none exists, continue from context and say in the coverage line that `artemis:sales-kit` would give the deck its objection answers and demo path.
4. **Lists.** `list_research_entries` and `list_quotes` for the audience; `list_competitors` when the prospect named an alternative.
5. **Memory.** `recall(query: "deal deck <prospect>", scope: "me")` and `recall(query: "deal deck", scope: "workspace")` when the memory tools exist.
6. **Rubric.** Look up the workspace rubric for `deal-deck` (conventions, section 5). When there is none, offer the shipped one in `references/deal-deck-rubric.md`.
7. **Questions.** Ask only what the CRM, the kit and context don't answer: the date and length of the meeting, who will be in the room, and the one outcome the person wants from it. Confirm the rest: "CRM has Marlowe Freight at evaluation, owner Sam Ruiz, champion Priya Nair (platform lead). Is this deck for Priya's team?"

## Method

Load `references/method.md` for the tailoring rules and the prospect-fact standard.

1. **Check the fit first.** Match the account and the contact to an audience entry. If the account matches an anti-persona in `objections`, tell the person and stop; do not build a deck for a deal the context says to disqualify. If the audience is ambiguous, ask which entry.
2. **Gather prospect facts with sources.** Every fact about the prospect comes from the CRM, the call notes, the person, or a page the person pointed to. Never infer a prospect's stack, size, funding or pain from their industry. A fact with no source is dropped.
3. **Write the argument in one paragraph before any slide.** What the prospect told us, what that costs them in their words, what changes, the proof closest to them, the ask. If the paragraph cannot be written from sourced facts, the deck is not ready; list what is missing and raise an `answer` question.
4. **Select and reorder slides from the kit.** Eight to ten slides. Start with "What we heard" when call notes exist. Keep the kit slides that answer a question the prospect raised or the stage requires; drop the rest. Move the slide for their stated objection to where they would ask it.
5. **Choose the proof closest to them.** From `proofPoints`, pick the entry nearest in size, stack or industry, and only where the entry allows use in a prospect deck. Do not name another customer unless the entry says the name may be used.
6. **Write each slide.** Title as a statement, three or fewer lines on the slide, speaker notes in the owner's voice, the proof, and the source tag. Slides that depend on a hypothesis carry a "do not say as fact" note in the speaker notes.
7. **Name the ask.** One next step, one owner on each side, a date. "Two-week trial on the checkout service, Sam Ruiz and Priya Nair, kickoff 8 December."
8. **Tasks.** Each missing fact the deck needs becomes `create_task` for its owner. Never write around a missing fact.

## Output

- **Deliverable.** Follows `references/deal-deck-template.md`, every section in order and within its word range. Match the specificity of `references/example-kelpie.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "pitch_deck", title: "Deal deck: <prospect> <YYYY-MM-DD>", skill_used: "artemis:deal-deck", tags: ["artemis", "deal-deck", "<audience slug>"])`. A same-day rerun for the same prospect uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Approve the <prospect> deck for <owner> to send as drafted?", with the score, the biggest reason, and the evidence link (the CRM record or the call-notes entry). Nothing is sent by this skill; the owner sends it.

## Pitfalls

- Guessing what the prospect runs. A wrong guess in slide 2 ends the meeting.
- A "what we heard" slide that rewrites the call into marketing language. It uses their words.
- Reusing the kit's slides in kit order. The prospect's stage and objection decide the order.
- Naming another customer without permission recorded in `proofPoints`.
- A deck with no ask. The last slide is a next step with two owners and a date.
- Putting price on a slide. Price and terms belong in `artemis:proposal`.

## Related

- `artemis:sales-kit`: the source of the slides, objections and demo path.
- `artemis:proposal`: scope, price and terms for the same prospect.
- `artemis:rfp-answers`: when the prospect sends a questionnaire.
- `artemis:outreach`: sequences before a meeting exists.
