---
name: context-proposal
description: "When a skill or the person has a reason to change Quiver context (positioning, audiences, messaging, competitors, voice, vocabulary, proof points, hypotheses, objections, learnings) and needs it proposed with its evidence for a person to approve in Quiver. Never applies the change. Also use when they say \"update our positioning\", \"add this quote to customer language\", \"we should stop saying X\", \"propose this to context\", \"that's wrong in our context\" or \"log this learning\". For a sweep of everything that is stale or contradictory, see context-health."
metadata:
  artemis-inputs: "the proposed change, its evidence, the originating skill (optional)"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, hypotheses, objections, switchingDynamics, learnings, aiVisibility"
  artemis-pulls: "proposals, context-history, research, quotes"
  artemis-writes: "context-proposal, research, decision"
  artemis-adapters: "none"
  artemis-output-type: "context-proposal"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# Context proposal

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

Every change to Quiver context goes through this skill, whether the person asks for it or another skill found the reason. The skill writes the smallest correct proposal, with evidence, and submits it with `propose_context_update`. A person approves or rejects it on the Context page in Quiver. This skill never calls `apply_context_update` or `action_proposal`.

## Intake

1. **Context.** `get_context`, then read only the field or fields the change touches, by their Quiver names (conventions section 1). The current value is needed to choose between adding and correcting and to copy an item's exact text.
2. **Lists.** `list_proposals(status: "pending")` to avoid a second proposal for the same field. `list_proposals(status: "rejected")` and `get_context_history` to see whether the same change was proposed and rejected before, or applied and reverted. When the evidence is a research entry or quote, `get_research_entry` or `list_quotes` to confirm it says what the proposal claims.
3. **Memory.** `recall(query: "context proposals", scope: "me")` and the same with `scope: "workspace"`, when the memory tools exist. Memory shapes how proposals are presented ("show me the diff"), never their content.
4. **Rubric.** Look up the workspace rubric for `context-proposal` (conventions section 5). When there is none, offer the shipped one in `references/context-proposal-rubric.md`.
5. **Questions.** Ask only for what is missing: usually the evidence. When the person states a change without a source, ask once: "What shows this? A call, a ticket, a metric, a release?" When the request names its evidence (a research entry id, "one prospect said", "three tickets"), that is the evidence: confirm it with `get_research_entry` when an id is given and continue without asking. In an agent or other unattended run (conventions 11a), never ask: use the evidence the calling skill passed. Confirm the field in one line when it is clear: "That goes in wordsToAvoid. Right?"

## Method

The op shapes, item shapes and field table are in `references/method.md`.

1. **Name the field.** Map the change to one Quiver field. One proposal per field per call; a change that touches two fields (vocabulary: `wordsToAvoid` and `wordsToUse`) is two proposals in one call. Fields: `positioningStatement`, `productCategory`, `businessModel`, `icpDefinition`, `coreProblem`, `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `whyAlternativesFallShort`, `customerLanguage`, `proofPoints`, `activeHypotheses`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, plus `audiences`, `objections`, `switchingDynamics`, `learnings` and `aiVisibility` when the workspace has them. When a field is absent, say so and propose into the nearest present field only when the person agrees.
2. **Check the evidence.** No evidence, no proposal. Evidence is a research entry, a verbatim quote with its source, a metric with its period, a release note, a competitor's public page, or the person's own instruction for a matter of their own judgement (vocabulary, brand voice). Not evidence: a draft's own wording, a model's summary, memory. When the evidence is missing, stop and say what would support the change. Judgment: a positioning or audience correction needs evidence from more than one source; one call is a hypothesis, so propose it to `activeHypotheses` instead and say so. A hypothesis item is always an object with `status: "untested"`, never a plain string:

   ```json
   { "field": "activeHypotheses", "op": "add", "items": [ { "hypothesis": "Buyers see us as webhook delivery infrastructure, not webhook infrastructure.", "status": "untested", "evidence": "One prospect call (research entry res_80). Validated if two more prospect calls or win notes use the same category." } ], "rationale": "One prospect said it; a category change needs two or more independent sources." }
   ```
3. **Check for duplicates and history.** When the change restates an existing item, don't propose it. When a pending proposal touches the same field, show it and ask whether this one replaces or adds to it. When the history shows the same change rejected, say when and require evidence that wasn't there at the time.
4. **Choose the op.** List fields grow one record at a time: `op: "add"` with only the new items, at most five, in the field's item shape. Fix one wrong list item with `op: "correct"`, `replaces` (its current text copied exactly) and `item`. Non-list fields: `op: "correct"` with the complete corrected `value`, keeping everything still true. `icpDefinition` takes an object with only the sub-keys being corrected. Incomplete is not wrong: add, don't correct.
5. **Write the rationale.** At most 1,000 characters. Cite the evidence by id or URL, say what it shows, and for a correction say what is wrong with the current text in `what_is_wrong`. Set `source_note` to what triggered it ("customer call with Haldane Freight 2026-11-20").
6. **Score.** Against the rubric, routed by conventions section 6, using the summary from `references/context-proposal-template.md`. Below `low`, redraft once against the lowest dimension; still low, show the score and the reason with the decision.
7. **Ask, then submit.** Show the summary and ask the decision question as the last line of the session, and nothing else after it. Anything uncertain (the exact quote wording, which entry it came from) is stated in the summary as an assumption with the recommended reading, never as a separate open question. On yes, call `propose_context_update(proposals: [...], source_note)`. Tell the person it waits on the Context page in Quiver.
8. **In the agent.** The agent's key cannot propose context. The evidence is what the agent run passed (for example "support-digest found three tickets complaining that real-time is misleading", with ticket ids when given); never stop to ask for more. Save the proposed change as a research entry with `save_research_entry` (title `Proposed context change: <field>`, `source_type` from the evidence, the exact `propose_context_update` payload as JSON in `raw_notes`), then `create_decision` of type `yes_no`: "Propose this change to <field> in Quiver context?", with `action: { "skill": "context-proposal", "params": { "research_entry_id": "<id>" } }`. A person answers it in `/artemis:decisions`, which runs this skill in their session to submit the proposal with their key.
9. **When called by another skill.** Run steps 1 to 7 with the calling skill's evidence. The calling skill names itself in `source_note`.

## Output

- **Deliverable.** The proposal summary printed in the session, following `references/context-proposal-template.md`. Match the specificity of `references/example-cinderlane.md`, not its fields or evidence.
- **Becomes.** A pending context proposal via `propose_context_update`. In the agent: a research entry via `save_research_entry` plus a `yes_no` decision via `create_decision`. No artifact.
- **Score.** Against the rubric (`output_type: context-proposal`), routed by conventions section 6.
- **Unattended runs (conventions 11a).** Never end on questions. In the agent, the run always ends with the `save_research_entry` call and the `create_decision` call in step 8, whatever is uncertain; uncertainty goes in the decision's `summary`.
- **Ends with.** One `yes_no` decision, asked in the session: "Submit this proposal to <field> for approval in Quiver?" with the score and the evidence link. The approval of the change itself happens in Quiver's UI, by a person.

## Pitfalls

- Calling `apply_context_update` or `action_proposal`. Never.
- Rewriting a whole list. There is no op for it; add new items or correct one.
- Paraphrasing a customer quote into `customerLanguage`. Verbatim, with who and where.
- A proof point with an adjective instead of a number, a named customer or a shipped capability.
- Proposing from memory, a draft's own copy, or a model summary.
- Proposing a change that was rejected before without new evidence.
- Storing the change in memory instead.
- An `activeHypotheses` item without `status: "untested"`.
- Ending on questions about wording or entry ids instead of the one submit question.

## Related

- `artemis:context-health`: finds what needs proposing across context, memory and artifacts.
- `artemis:memory`: where working preferences go instead.
- `artemis:research-ingest`: turns a call or document into the research entry a proposal cites.
- `artemis:decisions`: carries out an agent-raised context change in a person's session.
