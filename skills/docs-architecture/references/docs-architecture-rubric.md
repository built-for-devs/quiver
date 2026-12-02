---
output_type: docs-architecture
audience: any
shipped: true
high: 8
low: 5
---

# Docs architecture rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Jobs grounded in research
**What's scored:** that the job list comes from research and customer language, with sources, and unsourced jobs are labelled.

**Score guide:**
- 0 = no job list
- 2 = jobs listed in product terms with no sources
- 4 = jobs in audience words with sources; one or two unlabelled assumptions
- 5 = every job in the audience's words with a research source or an `assumed` label listed under Open decisions

**Maps to:** Discovery.

### 2. Stage coverage
**What's scored:** that each of the seven journey stages has jobs and a page that serves each job, or a named gap.

**Score guide:**
- 0 = stages not used
- 2 = three or fewer stages have jobs
- 4 = all seven have jobs; one stage's gaps are not named
- 5 = all seven have jobs with a status and a page or a named gap

**Maps to:** Cross-cutting.

### 3. Inventory accuracy
**What's scored:** that the current-state table comes from the repo and flags pages outside navigation.

**Score guide:**
- 0 = no inventory
- 2 = a list of titles with no types or dates
- 4 = paths, types, words, dates; navigation reach missing for some
- 5 = every page with path, type judged from content, words, last change and navigation status

**Maps to:** Onboarding Setup.

### 4. Navigation rules
**What's scored:** that the structure meets the section limit, depth limit and sibling limit, in the audience's words.

**Score guide:**
- 0 = no tree
- 2 = a tree that breaks two or more rules
- 4 = rules met; one label in internal terms
- 5 = rules met, each section names who it is for, labels in audience words, page types left out are explained

**Maps to:** First Value.

### 5. Actionable gap list
**What's scored:** that each row has an action, a job, a stage, a priority, an owner and an effort.

**Score guide:**
- 0 = gaps described in prose
- 2 = pages listed without priority or owner
- 4 = full rows; priority not following the rule for one row
- 5 = every row complete, priority follows the stated rule, every Create names its job

**Maps to:** Adoption.

### 6. Redirect completeness
**What's scored:** that every Move, Merge and Delete has an old path, a new path and a reason.

**Score guide:**
- 0 = no redirects
- 2 = some moves covered
- 4 = every move covered; a Delete lacks a destination
- 5 = every Move, Merge and Delete covered, each Delete pointing at the nearest page for its job

**Maps to:** Cross-cutting.

### 7. Page standards
**What's scored:** that each page type used has a title formula, required parts and a checker.

**Score guide:**
- 0 = none
- 2 = types named only
- 4 = formulas and parts for most types
- 5 = every type used has formula, parts and the skill that checks it

**Maps to:** Expansion.

### 8. Restraint
**What's scored:** that the plan keeps what works and records the options it skipped.

**Score guide:**
- 0 = every page rewritten or moved
- 2 = most pages changed with no reason given
- 4 = Keep used where it applies; skipped options not listed
- 5 = Keep used where it applies and each skipped option or page type has a stated reason

**Maps to:** Advocacy.

## Total

8 dimensions, 40 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every row in Gaps and changes is complete and every Create names a sourced job.
- Every Move, Merge and Delete has a redirect row with a destination.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A page with inbound links is deleted with no redirect.
- The structure has more than seven top-level sections or more than three levels.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on inventory, weak on sourcing the jobs"), and which one dimension to fix first.
