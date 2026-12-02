---
name: docs-architecture
description: "When the person wants the information architecture of a docs site designed or fixed: sections, page types, navigation, URLs, what is missing and what to merge, move or delete. Also use when they say 'plan the docs structure', 'reorganize our docs', 'what pages are we missing', 'design the docs nav', 'our docs are a maze', or casually 'how should the docs be laid out'. For scoring the docs that exist, see docs-audit. For the marketing site's structure, see site-architecture."
metadata:
  artemis-inputs: "audience, docs repo or site, product surface"
  artemis-reads: "positioning, audience, voice, messaging"
  artemis-pulls: "research, tasks"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "repo"
  artemis-output-type: "docs-architecture"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# Docs architecture

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`) with its `customerLanguage`, `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse` and `wordsToAvoid`.
2. **Lists.** `list_research_entries` filtered to the audience, for the jobs the audience says they are doing and the questions they ask. `list_tasks` for open docs tasks, so a gap already queued is cited.
3. **Memory.** `recall(query: "docs structure", scope: "me")` and `recall(query: "docs structure", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `docs-architecture` (conventions, section 5). When there is none, offer the shipped one in `references/docs-architecture-rubric.md`.
5. **Adapter.** The inventory is read through the workspace's `repo` adapter. When it is missing, stop here and say: "This step needs repo (GitHub or GitLab). Connect one and run again."
6. **Questions.** Ask only what Quiver didn't answer: the repo and the docs directory, the navigation config file if the site generator keeps one, and the parts of the product the docs must cover (API, CLI, SDKs, hosted dashboard). Confirm the audience in one line.

## Method

Load `references/method.md` for the page-type model, the section rules and the priority rule.

1. **Inventory what exists.** Through the `repo` adapter list every docs page with its path, title, word count, last commit date, page type (judged from content, not from folder) and whether the navigation config reaches it. Pages not in navigation are findings. Do not read page bodies in full: title, headings and the first 200 words are enough to type a page.
2. **List the audience's jobs.** From research and `customerLanguage`, write eight to twenty jobs in the audience's words ("get a webhook to my laptop", not "configure forwarding"). Tag each with the journey stage it belongs to: Discovery, First Impression, Onboarding Setup, First Value, Adoption, Expansion, Advocacy. A job that has no source in research is labelled `assumed` and listed under Open decisions.
3. **Map jobs to pages.** Each job is served, partly served or unserved, naming the page. Partly served means the page exists but the job is buried, split across pages or described in the product's terms.
4. **Pick the page types the product needs.** Use the model in `references/method.md`. A product with fewer than thirty pages usually needs quickstart, guides, reference and changelog; do not create a concepts section with fewer than three pages, fold them into guides. State each type you left out and why.
5. **Design sections.** At most seven top-level sections, ordered by journey stage, not by team or by product module. Names use the audience's words. Navigation is at most three levels deep, and no group has more than ten siblings before it is split. Each section states who it is for and which jobs it holds.
6. **Fix the URL scheme.** `/<section>/<page>`, lowercase, stable, one canonical URL per page, no dates, and version numbers only for versioned reference.
7. **Write the gaps and changes.** One row per page: Keep, Create, Rewrite, Move, Merge, Split or Delete, with the job it serves, the stage, a priority, an owner area (docs, product, API, SDK) and effort. Priority follows the rule in the method file. Never recommend a Create without the job it serves.
8. **Write the redirects.** Every Move, Merge and Delete has a row from the old path to the new one. A Delete without a destination is not allowed; pick the nearest page for the job.
9. **Set the page standards.** One line per page type: title formula, required parts, and the Artemis skill that checks it (`docs-review`, `api-docs`, `readme-writer`).
10. **Score and draft.** Fill `references/docs-architecture-template.md` and score it.

## Output

- **Deliverable.** Follows `references/docs-architecture-template.md`, every section in order and within its word range. Match the specificity of `references/example-ferrule.md`, not its lengths, product or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Docs architecture: <product> <YYYY-MM-DD>", skill_used: "artemis:docs-architecture", tags: ["artemis", "docs-architecture", "<audience slug>"])`. A same-day rerun for the same audience updates the saved artifact.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Adopt this docs structure and create one task per Create, Rewrite, Move, Merge, Split or Delete row?", with the score, the biggest reason, and the evidence link (the navigation config or the research entry the jobs came from). Recommend yes when the score is at or above the high line.

### The closing block

End the run with the artifact link, a coverage line, the score and the Decisions block, as in conventions section 12. For this skill:

```text
Coverage: read 38 pages and sidebar.json from ferrule/docs, 6 research entries and 2 open tasks; missing: no analytics adapter, so page traffic is not used.
Score: 34/40

## Decisions
- D1 | yes_no | docs-architecture | Adopt this docs structure and create one task per Create, Rewrite, Move, Merge, Split or Delete row? | recommend: yes | reason: 12 rows, 3 of them P1 for Onboarding Setup | score: 34/40 | evidence: res-204 | artifact: arc-0027
```

### Carrying out a yes

This mode runs only on a decision answered yes. Call `create_task` once per row with an action other than Keep, with the row as an imperative title, the job, stage and owner in the description, and the artifact link. Add one task for the redirects. Then `complete_decision(id, result_url)` with the URL of the first task, or `complete_decision(id, error)` when a task could not be created. The skill does not move files or open PRs.

## Pitfalls

- Mirroring the code's module layout. Readers arrive with a job, not with knowledge of the modules.
- Creating pages for jobs nobody has. Every Create names its job and its source.
- Proposing a rewrite of every page. Keep is a valid action and usually the most common one.
- Navigation labels in internal terms.
- Deleting a page with inbound links from other docs, the changelog or search results and no redirect.
- Designing the site for the full product surface when the audience uses one part of it.

## Related

- `artemis:docs-audit`: when the docs that exist need scoring before any restructuring.
- `artemis:docs-review`: when one page needs a style and code check.
- `artemis:api-docs`: when the reference section needs generating.
- `artemis:site-architecture`: when the question is the marketing site, not the docs.
