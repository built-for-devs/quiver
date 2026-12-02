---
output_type: docs-audit
audience: any
shipped: true
high: 8
low: 5
---

# Docs audit rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Scope and version
**What's scored:** that the audit states the docs path, the source commit and the product version it measured against.

**Score guide:**
- 0 = none stated
- 2 = docs path only
- 4 = path and commit; version missing
- 5 = path, commit and version, and every measure uses them

**Maps to:** Cross-cutting.

### 2. Coverage by stage
**What's scored:** that the seven stages are scored from jobs in the audience's words, with assumed jobs labelled.

**Score guide:**
- 0 = no stage view
- 2 = stages listed with no jobs
- 4 = jobs and scores for all seven stages; assumptions unlabelled
- 5 = all seven stages with sourced jobs, status counts, score and largest gap

**Maps to:** Discovery.

### 3. Accuracy evidence
**What's scored:** that claims were sampled by the stated rule and checked against source, with wrong claims located.

**Score guide:**
- 0 = accuracy asserted, not sampled
- 2 = a few claims checked, no sample size
- 4 = sample size and rule stated; one wrong claim lacks a source line
- 5 = sample size, rule, verified rate and every wrong claim with page line, source line and replacement text

**Maps to:** First Value.

### 4. Time to first result honesty
**What's scored:** that time is measured by running the quickstart as written, or reported as not measured with counts.

**Score guide:**
- 0 = a minute figure with no run
- 2 = a run with conditions unstated
- 4 = a run with conditions stated; the step where it stopped is not shown
- 5 = a run table with commands, outputs and clock, or counts and `not measured`

**Maps to:** Onboarding Setup.

### 5. Freshness and findability
**What's scored:** that stale pages and two-click reach are computed from the repo and the navigation config.

**Score guide:**
- 0 = not checked
- 2 = a general statement about age
- 4 = stale pages listed; findability not checked against audience phrases
- 5 = stale pages with source commit and symbol, and five audience phrases checked with click distance

**Maps to:** Adoption.

### 6. Gap ranking
**What's scored:** that gaps are ranked by the priority rule and each names a fix, owner and effort.

**Score guide:**
- 0 = gaps in prose
- 2 = a list without priority
- 4 = ranked rows; one missing owner or effort
- 5 = at most eight rows, all complete, priority follows the stated rule

**Maps to:** Expansion.

### 7. Trend
**What's scored:** that the audit compares to the last one, or says there is none.

**Score guide:**
- 0 = not addressed
- 2 = a comparison with no numbers
- 4 = numbers per measure; no cause
- 5 = numbers per measure with a cause for each change, or an explicit line that no earlier audit exists

**Maps to:** Advocacy.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every wrong claim has a page line, a source line and replacement text.
- Time to first working result is either a run table or counts with `not measured`.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A time in minutes is given for a quickstart that was not run.
- The quickstart was run with a production key.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on accuracy evidence, weak on late-stage coverage"), and which one dimension to fix first.
