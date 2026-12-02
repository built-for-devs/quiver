---
output_type: seo-audit
audience: any
shipped: true
high: 8
low: 5
---

# SEO audit rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Dimensions come from the priority order, the finding format and the output structure in `SKILL.md`.

Score each dimension 0 to 5 from the report alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence behind each finding
**What's scored:** whether every finding carries issue, impact, evidence, fix and priority, and the evidence names its source and range.

**Score guide:**
- 0 = findings stated without evidence
- 2 = evidence is a general statement ("slow pages") with no source
- 4 = evidence names the source for most findings; a few lack a range or URL
- 5 = every finding names the source, range and URL, and a reader can reproduce it

**Maps to:** Discovery.

### 2. Priority order
**What's scored:** whether crawlability and indexation come first, then technical foundations, on-page, content quality and authority, and whether blocking issues are separated from polish.

**Score guide:**
- 0 = findings unordered
- 2 = ordered by category, with blocking issues mixed among minor ones
- 4 = blocking issues first; remaining categories ordered by impact
- 5 = order follows the method, the blockers explain why nothing below them can work, and rankings at positions 8 to 20 are handled as the fastest win

**Maps to:** Discovery.

### 3. Honest coverage
**What's scored:** whether checks that could not run are labelled "not measured", schema is read from a rendered page, and missing data sources are named with what they would add.

**Score guide:**
- 0 = unrun checks reported as passes, or schema reported missing from a static fetch
- 2 = some gaps named, others silent
- 4 = every gap named; one lacks what it would have added
- 5 = a coverage section lists every source read and every gap with its effect on the findings

**Maps to:** Cross-cutting.

### 4. Fix specificity
**What's scored:** whether each fix says what to change, on which URL or template, and what the result should be.

**Score guide:**
- 0 = fixes are advice ("improve speed")
- 2 = fixes name the area but not the page or the change
- 4 = fixes name the URL or template and the change; the expected result is missing for some
- 5 = every fix names URL or template, the change and the expected result, with proposed titles or redirects written out

**Maps to:** Adoption.

### 5. Fit to site type and goal
**What's scored:** whether the audit applies the site-type issues (SaaS, e-commerce, content, multilingual, local) and ties findings to the business goal and the topics from context.

**Score guide:**
- 0 = generic checklist
- 2 = site type named; findings are the same for every site
- 4 = site-type issues applied; topics from context used for keyword findings
- 5 = every priority ties to the stated goal and the topics, and irrelevant checks are left out

**Maps to:** Acquisition (AARRR).

### 6. Action plan ownership
**What's scored:** whether the plan groups work into critical fixes, high-impact improvements, quick wins and long-term items, with an owner, a date and a measure.

**Score guide:**
- 0 = no plan
- 2 = a list of actions with no owners
- 4 = four groups with owners; dates or measures missing for some
- 5 = four groups, each action with a named owner, a date and, for long-term items, the measure that shows it worked

**Maps to:** Adoption.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the report is good enough to move on whatever the total:

- Every finding has a source, a range and a URL, and the coverage section lists the gaps.
- The first three findings are blockers to crawling or indexing, each with an owner and a date.

## Sure no

Any one of these present means the report is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Reports schema as missing based on a static fetch or curl.
- Reports a check that was not run as a pass.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong evidence, weak ownership in the plan"), and which one dimension to fix first.
