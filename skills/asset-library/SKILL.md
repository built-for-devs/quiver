---
name: asset-library
description: "When the person wants to know which brand assets exist, where they live, who owns them and which are stale: logos, screenshots, diagrams, templates, videos, customer logos, slide masters, social images. Also use when they say 'asset audit', 'what brand assets do we have', 'find stale screenshots', 'asset inventory', 'do we have a diagram for this', or the casual 'where are all our logos and which ones are out of date'. For writing the brand rules, see brand-guidelines. For a designer's brief for one page, see page-brief."
metadata:
  artemis-inputs: "scope (all, an asset type, or a page), where assets live (design files, storage, repository folders) as lists, exports or links the person gives"
  artemis-reads: "positioning, messaging, voice, proof"
  artemis-pulls: "artifacts, content"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "asset-inventory"
  artemis-public: "false"
  artemis-decision: "none"
---

# Asset library

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

The asset library skill builds an inventory of the brand assets a company has: what each is, where it lives, who owns it, when it was last updated, where it is used and whether it is current. It reports which are stale, with the reason and the evidence, and which assets are missing. It reads only what the person gives it and what Quiver holds. It does not guess that an asset exists.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement` and `productCategory` (for old product names and positions in assets), `messagingPillars`, `brandVoice`, `wordsToAvoid`, and `proofPoints` (which carry where customer names, logos and numbers may be used). Use `get_context_history` to learn when the product name, positioning or proof points last changed.
2. **Sources.** The person's lists, exports and links are the main source. In Quiver: `list_artifacts` (every type) and `get_artifact` for artifacts that carry image or file links, including page briefs, site copy and the brand guidelines; `list_content(status: "published")` and `get_content` for published items with images; and the latest earlier inventory (`list_artifacts` titled "Asset library"). Say plainly what could not be read: "This skill reads the lists and links you give it and what Quiver holds. It cannot open a design file or a storage folder; paste an export or a list."
3. **Release dates.** `list_content(content_type: "changelog")` for dated releases, used to judge screenshots.
4. **Memory.** `recall(query: "brand assets", scope: "me")` and `recall(query: "brand assets", scope: "workspace")` when the memory tools exist.
5. **Rubric.** `get_rubric(output_type: "asset-inventory")`. When there is none, offer the shipped one in `references/asset-inventory-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer: where assets live, who owns each area, and a due date for the follow-up tasks. When the sources are already named in an earlier inventory, confirm them in one line: "The last inventory covered the Figma export, the docs images folder and the slide drive. Same sources?"

## Method

Load `references/method.md` for the row fields, the staleness rules and the gap sources.

1. **Set the scope and the sources.** All assets, one type (screenshots, logos, customer logos), or the assets one page needs. List the sources the person gave and what each listed. A source the person named but could not export is recorded as a gap, not skipped silently.
2. **Normalize every asset into one row.** Asset name, type, location (a link), owner, format and dimensions, last updated, product version shown (for screenshots and recordings), where it is used, and the permission or license where one applies. A field with no information reads `unknown`. Do not infer an owner from a file path or a date from a file name.
3. **Link usage.** An asset is "used in" a page or post only when an artifact or content record contains its link or exact file name. A visual match is not evidence.
4. **Judge each asset's status** with the rules in `references/method.md`: `current`, `stale` (a stated reason with evidence), `check` (a possible reason a person has to look at) or `undated` (no date; not counted stale). Reasons are checkable: it shows the old product name (from `get_context_history`); it is older than the release that changed the interface (from the changelog); it predates the last brand-rule change; it shows a price or figure that a proof point has since replaced; a customer logo has no recorded permission.
5. **Find the gaps.** Assets that something asks for and the inventory lacks: the "needs making" rows in page briefs, sections of site copy that name an asset, and the standard set for a developer-tools brand (logo and wordmark in light and dark, social avatar, open graph image, product screenshot set, diagrams of the core flow, slide master, press kit). A standard item is a gap only when the person's sources show none; do not list items the company has no use for.
6. **Find duplicates and naming problems.** The same asset in more than one place, versions with no date or number, and names that do not say what the asset is.
7. **Compare with the last inventory** when one exists: new assets, removed assets and assets that became stale.
8. **Create the follow-up tasks.** At most five, ranked by how many places use the asset and whether it faces the public. Each is concrete ("Replace the screenshot used on /get-started and in docs/quickstart; it shows version 1.2 output. Owner: Ravi Menon."). Ask the person once for a due date and use it for the batch.
9. **Draft to the template**, score against the rubric, route by conventions section 6.

## Output

- **Deliverable.** Follows `references/asset-inventory-template.md`, every section in order and within its word range. Match the specificity of `references/example-tern.md`, not its channel mix, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Asset library <YYYY-MM-DD>", skill_used: "artemis:asset-library", tags: ["artemis", "asset-library"])`. A same-day rerun calls `update_artifact`. A rerun on another day saves a new dated artifact so the comparison in section 7 has something to compare against.
- **Tasks.** `create_task` for each of the (at most five) follow-ups, with owner and the due date the person gave.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** No decision when the score is at or above the rubric's `high`: the artifact link, the coverage line (sources read, sources not readable), the score and the task links. Below `high`, one `answer` decision per conventions section 6: "The inventory scored <n>/10, mostly because <reason>. What can you add: <the missing sources or owners>?", with `action: { "skill": "asset-library", "params": { "artifact_id": <id> } }`, so the answer feeds the next run. The skill publishes, posts and contacts no one.

## Pitfalls

- Listing an asset because a page probably uses one. Only sources count.
- Calling an undated asset stale. It is `undated`.
- Treating a file's modified date as the date the content was last correct. Use it only as a hint and say so.
- A task list of twenty. Five, ranked.
- Marking a customer logo usable with no recorded permission.
- Reading the brand guidelines as an asset list. They state rules; the inventory states files.
- Duplicating the page brief's asset table. The inventory is the source the brief checks.

## Related

- `artemis:page-brief`: reads the inventory to mark asset status, and feeds the gaps back.
- `artemis:brand-guidelines`: the rules the assets should follow; the visual-rules section points here.
- `artemis:site-copy`: sections that name assets the inventory should hold.
- `artemis:image`: when a missing asset is an image to be made from a template.
- `artemis:context-health`: when stale assets trace back to contradictory context.
