---
name: marketplace-listings
description: "When the person wants the product listed in the marketplaces and directories its audience uses, or wants existing listings checked and refreshed. Also use when they say 'which marketplaces should we be in', 'write our listing for X', 'our listings are out of date', 'app directory submission', or, casually, 'do we need to be on that marketplace'. For general directory and backlink submissions, see directory-submissions. For review sites, see review-sites."
metadata:
  artemis-inputs: "audience, marketplace (optional), listing requirements pasted from the form or docs"
  artemis-reads: "positioning, audience, messaging, voice, proof"
  artemis-pulls: "research, competitors, artifacts"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "marketplace-listing-set"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Marketplace listings

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

A marketplace listing is a page the audience finds when it searches inside a platform: a cloud provider's marketplace, an IDE extension gallery, a CI or hosting marketplace, a package registry page, an app directory, an MCP server directory. This skill chooses which ones are worth the effort, writes one listing each from the same facts, and keeps the set current as positioning, pricing and the product change. It never submits anything.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry, `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`.
2. **Lists.** `list_artifacts(type: "other")` filtered to the tag `marketplace-listings` for earlier sets; `list_research_entries` for where the audience says it found tools; `list_competitors` and `get_competitor` for where competitors are listed, as recorded.
3. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
4. **Rubric.** `get_rubric(output_type: "marketplace-listing-set")`; else offer `references/marketplace-listing-set-rubric.md` (conventions, section 5).
5. **Questions.** Ask only what Quiver does not answer: the marketplace's listing requirements (field names, limits, review rules, fees), pasted from the form or docs, and the owner. Never state a limit or a review rule you were not given. Confirm the audience from context in one line.

## Method

Load `references/method.md` for the scoring table and the facts sheet.

1. **Take stock.** Read earlier listing sets. Make a table of marketplaces already covered with their status (draft, submitted, live) and the date each listing was last written. If a listing exists, step 6 applies to it.
2. **Build the candidate list.** From research quotes (where did they find tools like this), competitor records (where they appear), and the person. Add only marketplaces with evidence the audience uses them. A marketplace with no evidence is listed under skipped options with that reason.
3. **Score each candidate** on four things, each 0 to 5 with the evidence written beside it: audience presence, product fit (does the platform accept this kind of product), effort (review, security questions, fees, revenue share, as given), and discovery (does the platform's own search or featured placement bring buyers, per the person or research). Rank by the sum; recommend the ones at or above the line the person sets, defaulting to the top three. Ties go to the lower effort.
4. **Write one facts sheet.** Name, one-line description, category, pricing line, supported platforms or languages, support URL, docs URL, changelog URL, and the five claims the listings may make, each tied to a `proofPoints` entry or a docs page. Every listing is built from this sheet so the set stays consistent.
5. **Write each listing** to its marketplace's fields as pasted: title, short description, long description, tags, screenshot list (what each shows and its caption), links, pricing text. Fit each field to its stated limit and show the count. If no limit was given, write to the template's default length and say the limit is unconfirmed. Write the audience's job first, then what the product does, then proof.
6. **Refresh existing listings.** For each live or submitted listing, compare every field to the current facts sheet and `positioningStatement`, `proofPoints`, pricing and docs links. Mark each field current, stale or missing, and draft replacement text for stale and missing ones. Do not rewrite fields that are current.
7. **Plan the submission.** Per listing: who submits, what the person needs ready (accounts, assets, verified domain, security or compliance forms as the marketplace requires), and the review path as described by the person. List what is unknown.
8. **Score and decide.**

## Output

- **Deliverable.** Follows `references/marketplace-listing-set-template.md`, every section in order and within its word range. Match the specificity of `references/example-kestrel-ci.md`, not its lengths, marketplaces or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Marketplace listings: <subject> <YYYY-MM-DD>", skill_used: "artemis:marketplace-listings", tags: ["artemis", "marketplace-listings", "<audience slug>"])`. A same-day rerun uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision per listing: "Submit the <marketplace> listing as drafted?", with the score, the biggest reason and the evidence link (the marketplace's requirements page or the research entry). Action: `{ "skill": "marketplace-listings", "params": { "mode": "handoff", "marketplace": "<name>", "artifact_id": "<id>" } }`.

### Handoff mode

Runs only on a decision answered yes. `create_task` for the owner with the final field text, the asset list and the submission checklist, then `complete_decision(id, result_url)` with the task URL, or `complete_decision(id, error)`. The skill does not submit; a person does.

## Pitfalls

- Choosing marketplaces by prestige instead of audience evidence.
- Writing a limit from memory. Use the pasted requirements or mark it unconfirmed.
- Letting listings drift apart: different pricing lines, different taglines, a claim in one and not in another.
- Long descriptions that open with the company instead of the developer's job.
- Rewriting current fields during a refresh and changing text that was approved.
- Claims with no `proofPoints` entry, such as install counts or ratings.

## Related

- `artemis:directory-submissions`: when the person wants general directories and link listings.
- `artemis:review-sites`: when the target is a review site and a plan to collect reviews.
- `artemis:integrations-marketing`: when the listing is for one integration with a partner.
- `artemis:product-marketing`: when positioning and proof points need updating before listings can be refreshed.
