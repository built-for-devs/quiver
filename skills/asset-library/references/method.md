# Method detail

Framework detail `asset-library` loads when a step needs it.

## What this skill can and cannot read

| Reads | Cannot read |
|---|---|
| Lists, exports and links the person pastes | A design file or a storage folder it was not given as a list |
| Links in Quiver artifacts (`get_artifact`) and content (`get_content`) | The pixels of an image |
| Dated releases in changelog content | A file's modified date unless the export includes it |
| Context history for name and positioning changes | A customer's permission unless a proof point or the person records it |

State the limit at the start of the run. If the person wants the skill to open a design file or a repository folder, no adapter in this skill does that; the person pastes an export.

## Row fields

| Field | Rule |
|---|---|
| Asset | The name as it appears in the source |
| Type | logo, wordmark, icon, screenshot, diagram, illustration, photo, video, template, slide master, customer logo, social image |
| Location | A link or path from the source |
| Owner | A named person or role from the source. `unknown` otherwise |
| Format and size | From the source |
| Last updated | A date from the source. File names and folder names are not dates |
| Product version shown | For screenshots, recordings and diagrams; from the person, the file name's stated version or the artifact that embeds it |
| Used in | Pages or posts whose artifact or content contains the asset's link or exact file name |
| Permission | For customer logos, quotes and licensed fonts or images: where permission is recorded, or `none recorded` |
| Status | current, stale, check or undated |

## Staleness rules

An asset gets the first rule that applies.

| Rule | Condition | Status |
|---|---|---|
| Old name | The asset's name or text shows a product name, plan name or positioning that `get_context_history` or the person says changed after the asset's last updated date | stale |
| Interface changed | A screenshot, recording or diagram shows a product version, and a dated release in the changelog after the asset's last update changed the interface or output it shows | stale |
| Brand rule changed | The asset predates a dated change in the brand guidelines that it must follow (logo lockup, color, type) | stale |
| Number replaced | The asset shows a price, count or benchmark and a `proofPoints` entry newer than the asset has a different value | stale |
| Permission missing | A customer logo or quote has no recorded permission | current with a permission flag, and a task |
| Possible change | A person's judgement is needed: a label, a flow or a term may have changed, with a source suggesting it | check |
| No date | The asset has no last-updated date and no version shown | undated |
| None of the above | The asset's last updated date is after every relevant change | current |

"Stale" always carries a reason from this table and the evidence. A file's modified date alone never makes an asset stale; it only helps when a release date falls after it.

## Gap sources

| Source | What to look for |
|---|---|
| Page briefs (`Page brief: <path>`) | Rows in the assets table with status `needs making` or `needs update` |
| Site copy artifacts | Sections that name an image, diagram, recording or logo |
| Brand guidelines | Visual rules pointing to assets that the inventory does not hold (a logo with clear-space rules but no file) |
| The standard set | Wordmark and logo in light and dark, social avatar, open graph image per page type, product screenshot set, a diagram of the core flow, a slide master, a press kit |

A standard item is a gap only when no source shows it and the company would use it. A company without a presentation habit does not need a slide master.

## Task ranking

Rank candidate tasks by:

1. Number of places that use the asset.
2. Whether it faces the public (site, docs, social, decks sent to buyers) or is internal.
3. Whether it states something false now (an old name, an old interface, a missing permission), which comes before cosmetic staleness.

Take the top five. List the rest in section 4 without tasks.

## Same-day reruns and reruns on another day

| Situation | Action |
|---|---|
| Same day, same scope | `update_artifact` on the saved inventory |
| Another day | New artifact, so section 7 can compare |
| Different scope the same day | New artifact titled with the scope |

## Score routing without a decision

This skill's decision type is `none`. Above the rubric's `high`, the run ends with the link, the coverage line, the score and the task links. Below `high`, conventions section 6 requires a decision; here it is one `answer` decision that asks for the missing sources or owners, and whose answer feeds the next run.
