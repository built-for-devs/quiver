---
output_type: competitor-brief
audience: any
shipped: true
high: 8
low: 5
---

# Competitor brief rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence
**What's scored:** whether each change has a source URL, an observed date, a capture date and an evidence grade, and whether the grade is applied correctly.

**Score guide:**
- 0 = changes with no source, or sources that are not the competitor's own or a named secondary source
- 2 = sources present, but dates or grades missing on several rows
- 4 = every row has URL, both dates and a grade; one grade is arguable
- 5 = every row is checkable in under a minute and grade C items are reported as unconfirmed

**Maps to:** Cross-cutting.

### 2. Anchored significance
**What's scored:** whether each score is tied to a named entry in `messagingPillars`, `keyDifferentiators`, `objections`, `switchingDynamics` or `proofPoints`, and the audience it reaches.

**Score guide:**
- 0 = scores with no stated reason
- 2 = reasons given, but the anchor is paraphrased or missing on some rows
- 4 = each row at 3 or more names its anchor and audience; caps for grade B and C are applied
- 5 = anchors are quoted exactly, multiple anchors are listed when they apply, and a reader could recompute each score

**Maps to:** Discovery.

### 3. Selectivity
**What's scored:** whether the brief reports only what crosses the threshold and holds back the rest with reasons.

**Score guide:**
- 0 = every observed change is in the main table, or changes are dropped with no trace
- 2 = most low changes are held back, but the main table has two or more rows below 3
- 4 = the main table is at or above the threshold; the held-back table gives a reason per row
- 5 = nothing padded; a brief with no qualifying change is the single silent line

**Maps to:** Cross-cutting.

### 4. Response specificity
**What's scored:** whether each response names a skill, an owner, an output and a date, and could be answered yes or no without opening anything else.

**Score guide:**
- 0 = no responses, or responses that read "monitor" or "consider"
- 2 = responses name an action but no owner or no date
- 4 = owner, skill, output and date present; one response is broader than a single decision
- 5 = each response is one yes-or-no question with its work already scoped

**Maps to:** First Impression.

### 5. Positioning contrast
**What's scored:** whether the "reading against our positioning" section quotes both the competitor's wording and our claim, and states what differs for which audience.

**Score guide:**
- 0 = no comparison
- 2 = our claim paraphrased, theirs not quoted
- 4 = both sides quoted; the audience and stage are named
- 5 = both quoted with page URLs, the live pages that carry our claim are listed, and non-overlap is stated where it applies

**Maps to:** Adoption.

### 6. Dedupe and coverage honesty
**What's scored:** whether nothing already reported is repeated, and whether the coverage table states stale scans, pending scan decisions and surfaces not read.

**Score guide:**
- 0 = repeats earlier briefs, or claims full coverage without scan dates
- 2 = coverage table present, with stale scans unmarked
- 4 = no repeats; stale scans and pending decisions listed
- 5 = also names what a connected tool (Treg) would have added and states the window per competitor

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- A brief with no change at or above the threshold is the single line `competitor-watch: nothing new (threshold 3).` and saved no artifact.
- Every response row names an owner, an Artemis skill, an output and a date, and its change row cites a grade A source.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Calls `run_competitor_scan` with no answered decision, or says it did.
- Reports a grade C change as confirmed or raises a decision on it.
- Repeats a change that the seen set already holds.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on evidence, weak on the response owner"), and which one dimension to fix first.
