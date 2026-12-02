---
name: audiences
description: "When the person wants to define a new audience or revise one from evidence: who they are, what they are measured on, what they fear, the words they use, how they evaluate, and who only looks like them. Also use when they say 'define our ICP', 'write a persona', 'update the audience', 'who are we actually selling to', 'split this audience in two', or the casual 'i think we have two audiences mixed together'. For the quarterly check of audiences against product and follower data, see audience-review. For choosing positioning, see positioning-memo."
metadata:
  artemis-inputs: "audience (slug or name, new or existing), focus (what to define or what changed)"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections, switchingDynamics, learnings"
  artemis-pulls: "research, quotes, competitors, artifacts"
  artemis-writes: "artifact, context-proposal, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "audience-profile"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Audiences

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill writes or revises one audience block from research and quotes. Every statement in the block carries an evidence grade. Only graded statements go into the context proposal, and the proposal is filed after a person answers yes.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: the `audiences` map (every entry, so the new block can be compared and kept consistent), `icpDefinition` when there is no map, `positioningStatement`, `productCategory`, `coreProblem`, `messagingPillars`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`, `switchingDynamics`, `learnings`.
2. **Which job.** Decide from the input and the map: create (the slug is not in the map), revise (it is), split (one entry holds two groups), or merge (two entries are one group). If the person's wording is ambiguous, ask one question: "Is this a new audience or a revision of `<slug>`?"
3. **Lists.** `list_research_entries(segment: <audience slug>)` (research entries carry the audience as `contact_segment`; they have no tags), then `get_research_entry` for each entry cited. For a new audience with no segment yet, list all entries and select those whose participants match the description. `list_quotes` for the same people. `list_competitors` only when competitor reviews name this group's complaints. `list_artifacts(type: "other")` titled "Audience" for an earlier profile.
4. **Memory.** `recall(query: "audience definition", scope: "me")` and the same for `"workspace"` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "audience-profile", audience)`. When none exists, offer the shipped one in `references/audience-profile-rubric.md`.
6. **Questions.** Ask only what research and context can't settle: which job (above), and a role or company description when there is no research yet. Confirm what context already holds: "Context has one audience, `platform-engineers`, defined as platform engineers at Series A to C companies. Revising that one?"

## Method

Load `references/method.md` for the evidence grades, the split and merge tests and the proposal format.

1. **Settle the job: create, revise, split or merge.** Two groups are one audience when they use the same words for the problem, hire the product for the same job and are decided by the same people. They are two audiences when any of those differ. A different job title alone is not a split. Splitting multiplies every messaging and copy task, so split only when the evidence shows different words and a different job.
2. **Collect evidence and grade it.** For each statement the profile will make, count independent sources, meaning different people, not two notes from one call. Grade A: two or more independent sources. Grade B: one source. Grade C: no source, a hypothesis. Grade C statements are not proposed to context; they go to the "to validate" table with a task.
3. **Write who they are.** Role, seniority, stack, company size, team shape, how they find tools. Use observed details and name the source of each. "Senior engineers who care about quality" has no source and no detail; replace it or drop it.
4. **Write what they are measured on and what they fear.** Measured on: what their manager, their customers or their on-call rota hold them to. Fears: what goes wrong for them personally if the tool fails or the choice is wrong. Link each fear to an existing `objections` entry or mark it new.
5. **Write the jobs, triggers and switching.** The trigger is the event that makes them look (an outage, a hire, an audit). The job is what they try to get done. Switching comes from `switchingDynamics` and research: what they leave, what it costs, what makes them do it anyway.
6. **Collect their words.** Verbatim phrases for the problem, the alternatives and the outcome, each with the quote link. Prefer phrases that appear in two or more sources. Do not paraphrase into company language.
7. **Write how they evaluate and buy.** Who evaluates, who decides, who can block, and what each does (reads docs, runs the quickstart, asks peers, files a security review). Keep to what research shows; mark the rest to validate.
8. **Write the anti-personas.** People who look like the audience in role or company but get little value, with the signal that tells them apart. Each anti-persona that raises a repeat objection links to that `objections` entry.
9. **Diff against the current entry.** For a revision, list each field as current value, proposed value, evidence. An unchanged field is not re-proposed. For a split, show both new entries and what moved from the old one. For a merge, show which entry survives.
10. **Draft the context block** exactly as it will be proposed, and list what is not proposed (grade C) with a validation task for each.
11. **Score** against the rubric and route by conventions section 6.

## Output

- **Deliverable.** Follows `references/audience-profile-template.md`, every section in order and within its word range. Match the specificity of `references/example-plumbline.md`, not its channel mix, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Audience: <name> <YYYY-MM-DD>", skill_used: "artemis:audiences", tags: ["artemis", "audiences", "<audience slug>"])`. A same-day rerun for the same audience calls `update_artifact`.
- **Tasks.** One `create_task` per grade C statement worth validating, filed after the decision is answered yes: a dated, concrete request (for example, "Interview three security engineers about who signs off on rotation tooling").
- **Context proposal.** After a yes: `get_context`, then `propose_context_update` on `audiences` with the complete map (the new or revised entry plus every other entry unchanged), or on `icpDefinition` when the workspace has no map, with a rationale citing the research entry ids and the artifact link. Never `apply_context_update`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Propose the `<slug>` audience block to context as drafted?", with the score, the biggest reason and the strongest research link. `action: { "skill": "audiences", "params": { "step": "propose", "artifact_id": <id> } }`. On a yes, run the proposal and the tasks, then `complete_decision(id, result_url)` with the proposal link.

## Pitfalls

- Writing a persona with a name and a stock photo description. The block holds evidence, not a character.
- Counting two notes from one call as two sources.
- Splitting on job title. Test words, job and decider first.
- Putting hypotheses into the proposal because they sound right. Grade C goes to tasks.
- Paraphrasing quotes into company words, which removes the reason the block exists.
- Proposing only the changed entry. The proposed value for `audiences` is the complete map.
- Anti-personas defined by who the company dislikes rather than who gets little value.

## Related

- `artemis:audience-review`: the quarterly check against user data; calls this skill when a revision is warranted.
- `artemis:positioning-memo`: when the audience is clear and the position is not.
- `artemis:messaging-doc`: builds on the audience block's words and fears.
- `artemis:research-ingest`: when the evidence is not filed as research entries.
- `artemis:customer-research`: when the evidence base is too thin to grade A anything.
