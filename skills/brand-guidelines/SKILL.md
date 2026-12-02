---
name: brand-guidelines
description: "When the person wants one document that holds the brand: voice, vocabulary, writing rules, visual rules and real examples, built from context and kept current when context changes. Also use when they say 'brand guidelines', 'style guide', 'voice guide', 'update the brand doc', 'is our brand doc out of date', or the casual 'we need a doc so everyone writes the same way'. For editing one piece against the guidelines, see copy-editing. For where brand assets live and which are stale, see asset-library."
metadata:
  artemis-inputs: "mode (build or sync), scope (full or one section), visual rules the person supplies (colors, type, logo usage, imagery)"
  artemis-reads: "positioning, audience, messaging, voice, proof, learnings"
  artemis-pulls: "content, artifacts, research"
  artemis-writes: "artifact, context-proposal, decision"
  artemis-adapters: "none"
  artemis-output-type: "brand-guidelines"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Brand guidelines

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

The guidelines document holds the voice, the vocabulary, the writing rules, the visual rules and examples taken from the company's own published work. Context is the source for voice and vocabulary; the document restates it with examples and never contradicts it. Visual rules come only from the person or from existing brand artifacts, because Quiver context holds none.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `positioningStatement`, `productCategory`, the audience entries (`audiences`, else `icpDefinition`), `messagingPillars`, `proofPoints`, `learnings`.
2. **Mode.** `list_artifacts(type: "other")` and match the title "Brand guidelines" or the tag `brand-guidelines`. None found: build. One found: sync. Several found: ask which one is current and propose archiving the others with `archive_artifact` after the decision.
3. **History for sync.** `get_context_history` to find which fields changed after the date the saved guidelines record as their context version.
4. **Examples.** `list_content` for published items, then `get_content` for the ones the examples come from (blog posts, docs pages, changelog entries, newsletters, social threads). `list_artifacts(type: "copywriting")` and `list_artifacts(type: "messaging")` for approved copy and the messaging doc.
5. **Memory.** `recall(query: "brand voice", scope: "me")` and `recall(query: "brand voice", scope: "workspace")` when the memory tools exist.
6. **Rubric.** `get_rubric(output_type: "brand-guidelines")`. When there is none, offer the shipped one in `references/brand-guidelines-rubric.md`.
7. **Questions.** Ask only what Quiver didn't answer. Usually that is the visual rules (colors, type, logo usage, imagery, code-block style) and who owns them. Confirm what context settles: "Context has a five-line `brandVoice`, 14 words to use and 9 to avoid. Starting from those?"

## Method

Load `references/method.md` for the attribute format, the change-detection table and the example rules.

1. **Pick the mode.** Build when no guidelines artifact exists. Sync when one does.
2. **Sync: detect changes.** Compare the watched fields against the context version the saved document records. Watched fields: `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `positioningStatement`, `messagingPillars` and the audience entries. When none changed and the person passed no new visual rules, the whole output is one line: `brand-guidelines: nothing new (threshold 1 changed field).` No artifact, no decision. When fields changed, edit only the sections they feed, add a changelog row, and `update_artifact` on the saved artifact. Never create a second one.
3. **Write who we are.** The positioning statement and one line on the audience, quoted from context, so the voice section has its anchor.
4. **Break the voice into attributes.** Three to five. Each has what it means in one sentence, what to do, what not to do, and a real example. Take attributes from `brandVoice` first. When `brandVoice` is a single sentence, derive attributes from published content and mark each "derived from content, confirm". Never add an attribute no content or context supports.
5. **Add tone by situation.** Docs, changelog, social, support, incident updates, sales email. For each, the dial settings that change (formality, length, humor allowed) and what never changes. Take the settings from published examples in each channel; where none exist, write "no published example".
6. **Write the vocabulary.** Words to use, words to avoid with the reason for each, product and feature names with exact casing, terms of art with one-line definitions, and the pairs "their words to our words" from `customerLanguage`. Take casing from published content; where two spellings are in use, list both and ask which wins.
7. **Write the writing rules.** Punctuation, headings, numbers, code formatting, links, person and tense. Each rule has a source: context, published content (observed), or the person. A rule from none of those is not written.
8. **Pick the examples.** At least six "this, not that" pairs. "This" is a real sentence from published content with its link. "Not that" is the same sentence rewritten to break the rule, labelled as a counter-example. When the published corpus has fewer than six usable items, write fewer and say so; drafted examples are labelled "drafted example".
9. **Write the visual rules.** Logo clear space and misuse, colors, type, imagery, diagrams, code-block and screenshot style. Each rule has a value, a source (the person, a named asset, an earlier artifact) and a status: `provided`, `from asset` or `not provided`. Never invent values: no hex codes, font names or sizes the person did not give. If the person gave none, the section lists the areas as `not provided` and names the owner to ask.
10. **Write the channel summary.** One row per channel pointing back to the voice dial and the vocabulary notes that matter there.
11. **Find the context gaps.** Words used in approved content but missing from `wordsToUse`, terms in `wordsToAvoid` that appear in published content (a finding, with links), casing conflicts, and attributes derived from content that `brandVoice` lacks. List them with proposed additions.
12. **Check the document against itself.** No word from `wordsToAvoid` appears in the prose; those words appear only in the avoid table. Every example has a link. Every visual rule has a source.
13. **Draft to the template**, score against the rubric, route by conventions section 6.

## Output

- **Deliverable.** Follows `references/brand-guidelines-template.md`, every section in order and within its word range. Match the specificity of `references/example-mossback.md`, not its channel mix, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Brand guidelines <YYYY-MM-DD>", skill_used: "artemis:brand-guidelines", tags: ["artemis", "brand-guidelines"])`. In sync mode, `update_artifact` on the existing one, with a changelog row. The title keeps its date current.
- **Context proposal.** Prepared in section 8 and filed only after the decision is answered yes: `get_context`, then `propose_context_update` with complete values for `wordsToUse`, `wordsToAvoid` and `brandVoice` where the gaps call for additions, each with a rationale citing the content links. Never `apply_context_update`. Never repeat existing items.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Publish these brand guidelines as the workspace's brand reference?", with the score, the biggest reason and the evidence link. `action: { "skill": "brand-guidelines", "params": { "step": "approve", "artifact_id": <id> } }`. On a yes, the `decisions` skill or the agent calls `update_artifact_status` to move the artifact to the workspace's approved status, runs the context proposal if section 8 has rows, and calls `complete_decision(id, result_url)`. Sync runs with nothing changed produce no decision.

## Pitfalls

- Inventing visual rules. A hex code the person did not give is a fabrication that spreads.
- Attributes that read well and appear nowhere in the published work.
- Examples written by the skill and presented as the company's own.
- Letting the document drift from context. Context is the source; the document follows it and proposes changes through the proposal path.
- Listing a word from `wordsToAvoid` in running prose. It appears only in the avoid table.
- Re-creating the document on every run instead of updating the saved one.
- Treating a one-line `brandVoice` as five attributes.

## Related

- `artemis:copy-editing`: edits one piece against these guidelines.
- `artemis:messaging-doc`: the vocabulary proposals it makes feed section 3.
- `artemis:asset-library`: inventories the logos, templates and screenshots the visual rules point to.
- `artemis:page-brief`: reads the guidelines for design constraints.
- `artemis:site-copy`: applies voice and vocabulary page by page.
- `artemis:context-health`: finds contradictions between context fields that the guidelines would copy.
