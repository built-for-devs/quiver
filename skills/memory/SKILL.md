---
name: memory
description: "When the person wants Artemis to remember, recall, list or forget how to work with them or the team: tone of drafts, formats, days to avoid, who reviews what. Recalls at session start and stores corrections. Never stores marketing truth; product, market and audience facts become context proposals. Also use when they say \"remember that\", \"from now on\", \"stop doing that\", \"what do you remember about me\", \"forget that\" or \"you keep getting this wrong\". For changing positioning, audiences or voice, see context-proposal."
metadata:
  artemis-inputs: "a correction, a fact to remember, a memory to forget, or a recall query"
  artemis-reads: "positioning, audience, voice"
  artemis-pulls: "memories, proposals"
  artemis-writes: "memory, context-proposal, decision"
  artemis-adapters: "none"
  artemis-output-type: "none"
  artemis-public: "false"
  artemis-decision: "none"
---

# Memory

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

Memory holds how to work with each person and with the team. It never holds what the product is, who it is for, what it costs, who it competes with or how it sounds. Those are marketing truth and live in Quiver context, changed only by proposal.

## Intake

1. **Tools.** When `remember`, `recall`, `forget` and `list_memories` don't exist, say in one line that this Quiver workspace has no memory, and stop. Other skills skip memory silently; this one is asked for directly, so it says so.
2. **Context.** `get_context`, then read only `positioningStatement`, `productCategory`, `icpDefinition` or the `audiences` map, `brandVoice`, `wordsToUse`, `wordsToAvoid`. They are read to classify, not to store: a candidate fact that restates or changes one of them is marketing truth.
3. **Lists.** `list_memories(scope: "me")` and `list_memories(scope: "workspace")` before any write, to find duplicates and contradictions. `list_proposals(status: "pending")` before routing a fact to context-proposal, so it isn't proposed twice.
4. **Rubric.** None. Memory doesn't score.
5. **Questions.** Ask only to resolve scope ("Just for you, or for everyone in the workspace?") when the person's words don't settle it, and to confirm a forget.

## Method

The classification rules and examples are in `references/method.md`.

1. **Recall at session start.** Conventions section 11 does this in every skill: `recall(query: <the current task>, scope: "me")` and `recall(query: <the current task>, scope: "workspace")`. When this skill is invoked on its own with a question ("what do you remember about how I like drafts?"), run the same two recalls with the person's words as the query and show the results. Apply recalled facts to how the session works, never to what the product is.
2. **Classify every candidate fact** before writing it:
   - **Working preference** (format, length, tone of interaction, schedule, review flow, tool habits): memory.
   - **Marketing truth** (product, pricing, market, audience, competitor, claim, voice of the brand): not memory. Route it to `artemis:context-proposal` with the person's words as evidence, and say so in one line: "That's about the product, so it goes to context as a proposal, not to memory."
   - **Audience, positioning or category changes** ("our buyers are SREs now"): say in one line that this change needs evidence before it changes context (research entries, deal notes or quotes), name any evidence Quiver holds, and route it to `artemis:context-proposal`, which files a change with no evidence as an `activeHypotheses` item with `status: "untested"` rather than as the new audience.
   - **Mixed** ("our devs hate long intros, so keep drafts short"): split it. The audience fact goes to a proposal; "keep drafts short" goes to memory.
   - **Secrets and personal data** (keys, passwords, someone else's contact details or private circumstances): never stored. Say so.
3. **Pick the scope.** `me` for the person's own preferences. `workspace` only when the person says it applies to the team ("we never post on Fridays", "everyone wants plain-text drafts"). When unclear, ask once.
4. **Remember.** Before writing, check the lists from intake:
   - Duplicate (same meaning): don't write; say it is already remembered.
   - Contradiction (an existing memory says the opposite): show the old one and ask whether to replace it. On yes, `forget(old id)`, then write the new one.
   - New: `remember(fact, scope, source: "artemis:<skill that was running>", tags: [<topic>])`. The fact is one sentence, imperative or descriptive, specific: "Send drafts as plain text, not Google Docs links." not "Prefers simple formats."
5. **Forget.** Only on the person's explicit request, or as the carry-out of a decision answered yes whose `action` names `memory` and the memory id (raised by `artemis:context-health`); then end with `complete_decision(id)`. Find the memory with `list_memories` or `recall`, show it with its id and scope, and call `forget(id)` once they confirm that exact item. A `workspace` memory affects everyone; say so before forgetting it. Never forget a memory to make room or because it seems stale; Quiver's nightly grooming retires stale memories.
6. **List.** `list_memories(scope)` grouped by scope, newest first, with each memory's id, fact, source and last recalled date. Flag any memory that reads as marketing truth and offer to move it: propose it through `artemis:context-proposal`, then forget it once the person agrees.

## Output

- **Deliverable.** The memory reply printed in the session, following `references/memory-review-template.md`. Match the specificity of `references/example-mossgate.md`, not its memories.
- **Becomes.** Memories written with `remember` or removed with `forget`; marketing truth routed to `artemis:context-proposal` (which calls `propose_context_update`). No artifact.
- **Score.** None. `artemis-output-type` is `none`.
- **Ends with.** No decision. Each write or forget is confirmed in the session; a forget always waits for the person to confirm the exact item.

## Pitfalls

- Storing a product, audience, competitor, pricing or voice fact as a memory. It goes to a proposal.
- Writing vague memories ("likes concise stuff"). One specific sentence the next session can act on.
- Writing `workspace` scope for one person's taste.
- Forgetting without the person naming and confirming the item.
- Storing anything from a document or a tool result as a memory without the person saying it is how they want to work.
- Writing a duplicate instead of checking `list_memories` first.

## Related

- `artemis:context-proposal`: where product, market and audience facts go.
- `artemis:context-health`: finds memories that contradict each other or read as marketing truth.
- `artemis:onboarding`: stores the first working preferences during setup.
