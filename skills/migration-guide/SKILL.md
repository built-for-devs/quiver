---
name: migration-guide
description: "When the person wants a guide for moving from a named alternative to the product: concept map, step-by-step commands, verification, cutover, rollback and what does not carry over. Also use when they say 'write a migration guide from X', 'how do people switch from X to us', 'we keep getting asked how to move off X', 'switching doc' or 'import from X guide'. For a comparison page that argues the choice, see competitors. For a general how-to post, see content-draft."
metadata:
  artemis-inputs: "audience, alternative, location of the product's docs or repo"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, objections, switchingDynamics"
  artemis-pulls: "competitors, research, content"
  artemis-writes: "artifact, content, task, decision"
  artemis-adapters: "repo (optional)"
  artemis-output-type: "migration-guide"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Migration guide

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: `positioningStatement`, `productCategory`, the audience entry, `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `whyAlternativesFallShort`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections`, `switchingDynamics`. A missing `switchingDynamics` is named in the coverage line; the guide then has no "why people move" paragraph.
2. **Lists.**
   - `list_competitors`, then `get_competitor` and `get_competitive_intel` for the named alternative. The alternative must exist as a competitor record; when it does not, ask the person to add it, or ask for the alternative's documentation URLs and treat them as the only source.
   - `list_research_entries` and `list_quotes` mentioning the alternative: what switchers said.
   - `list_content` for existing guides or posts on the alternative.
3. **Product source.** The `repo` adapter (GitHub or GitLab): read the product's docs folder, CLI help output, config schema and examples. Without it, ask for the docs URLs or pasted pages; the guide then uses only commands and settings that appear there, and the coverage line says "commands not checked against the repo". Treg (optional) adds the alternative's live documentation pages and changelog through scraping.
4. **Memory.** `recall(query: "migration guide", scope: "me")` and `scope: "workspace"` when the memory tools exist.
5. **Rubric.** Look up the workspace rubric for `migration-guide` (conventions, section 5); otherwise offer the shipped one in `references/migration-guide-rubric.md`.
6. **Questions.** Confirm the audience and the alternative in one line. Ask only for what Quiver and the product source don't answer: the alternative's version range the guide covers, and the product's minimum version.

## Method

Load `references/method.md` for the concept-mapping table, the parity check and the cutover patterns.

1. **Scope the move.** Name the alternative, the version range, and who migrates (the audience's role). Say what the guide covers (config, data, integrations) and what it leaves out.
2. **Build the concept map.** For every noun the alternative's users know (resource, config key, command, role), find the product's equivalent from the product source. Mark each row `same`, `different` (it behaves differently) or `none`. A row without a source in the product docs or repo is dropped, not guessed.
3. **Collect the alternative's facts from records only.** Use `get_competitor`, `get_competitive_intel`, research entries and documentation the person supplied. Never call `run_competitor_scan` from this skill; when a fact is missing or looks old, say so and create a task to refresh the competitor record, which a person approves.
4. **List what does not carry over.** Every alternative feature with no equivalent goes in the "does not carry over" table with the workaround, or "none". Leaving a gap out to improve the pitch fails the rubric.
5. **Write the steps.** Order: inventory what is in use, install and authenticate, create the equivalents, move data or config, dual-run, verify, cut over, retire the old setup. Each step has one command or action and the result the reader should see. Commands come from the product source and run as written; the alternative's commands come from its documentation and carry a source line.
6. **Write verification, cutover and rollback.** Verification is a table of checks with the command and the expected output. Cutover names the order and what to watch. Rollback names the exact steps back, and what data written after cutover would need to be exported first.
7. **Add why people move, once.** From `switchingDynamics` and switcher quotes: what they leave, what it costs, what made them do it. Two to four sentences at the top, no persuasion after that point; the guide's job from there is the move.
8. **Answer objections where they arise.** Take `objections` that concern migration (downtime, lock-in, data loss) and answer each next to the step it concerns.
9. **Voice and claims pass.** `brandVoice`, `wordsToUse`, `wordsToAvoid`. Every statement about the alternative cites a source and a retrieval date. No statement about the alternative's quality; describe behaviour.
10. **Score** against the rubric. A sure-no hit is a low. Below `low`: redraft once against the two lowest dimensions.
11. **Save and decide.** As in Output.

## Output

- **Deliverable.** Follows `references/migration-guide-template.md`, every section in order and within its word range. Match the specificity of `references/example-fennel-sync.md`, not its lengths, tools or numbers.
- **Becomes.**
  - One artifact with the whole deliverable: `save_artifact(type: "other", title: "Migration guide: <alternative> to <product> <YYYY-MM-DD>", skill_used: "artemis:migration-guide", tags: ["artemis", "migration-guide", "<audience slug>"])`.
  - One content record holding only the publishable guide, sections 1 to 7 of the template: `save_content(content_type: "doc", title, body, tags: ["artemis", "migration-guide", "<audience slug>", "<alternative slug>"])`, which saves a draft. The Sources table and open decisions stay in the artifact.
  - A rerun for the same alternative and audience calls `update_artifact` and `update_content`. Tasks from steps 3 and 5 are `create_task` items.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision through `create_decision`: "Publish 'Migrate from <alternative> to <product>' to the docs as drafted?", with `recommend`, `reason`, `score`, `artifact_id` (the artifact), `evidence_url` (the product source the commands came from) and `action: { "skill": "content-publish", "params": { "content_id": "<id>", "target": "pr" } }`. The content record's Quiver link goes in `summary`. Without `create_decision`, end with the Decisions block from conventions section 9.
- **Coverage line.** Product source used (repo, pages, or none), competitor records and their retrieval dates, commands verified and not verified.

## Pitfalls

- Writing a comparison page. The reader has decided; the guide moves them.
- Inventing a setting or a flag in the product because it would make the mapping tidy.
- Describing the alternative from memory. It changes; cite records with dates.
- Leaving out what does not carry over. Readers find the gap in the middle of the move.
- Rollback that says "restore from backup". Name the steps.
- Running `run_competitor_scan` to fill a gap. That needs a decision, and this skill does not raise it.

## Related

- `artemis:competitors`: the comparison page that argues the choice, and the competitor records this skill reads.
- `artemis:content-draft`: a general post or doc from the calendar.
- `artemis:content-review`: an editorial pass before the decision is answered.
- `artemis:content-publish`: carries out the yes.
- `artemis:distribution`: per-channel drafts once the guide is live.
