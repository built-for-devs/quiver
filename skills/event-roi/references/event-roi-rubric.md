---
output_type: event-roi
audience: any
shipped: true
high: 8
low: 5
---

# Event ROI rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Cost completeness
**What's scored:** whether every cost line is itemized, marked actual or estimate, sourced, and whether missing costs are named.

**Score guide:**
- 0 = a single total, or no costs
- 2 = line items, but estimates unmarked or staff days missing without a note
- 4 = line items marked actual or estimate with sources; one line thin
- 5 = all lines marked and sourced, staff days shown, missing lines named with their effect on the ratios

**Maps to:** Acquisition.

### 2. Attribution honesty
**What's scored:** whether sourced and influenced contacts are separate, the collection window is stated, and the CRM fields used are named.

**Score guide:**
- 0 = one pooled contact count
- 2 = two groups, no window or field named
- 4 = groups separate, window and fields named
- 5 = groups separate, window and fields named, and the "as of" date stated

**Maps to:** Acquisition.

### 3. Matching, not total
**What's scored:** whether the audience definition is applied to contacts and the matching count drives the ratios.

**Score guide:**
- 0 = no matching count
- 2 = matching count present, criteria not stated
- 4 = criteria stated and matching count used in one ratio
- 5 = criteria stated, matching count used for the verdict and the plan comparison

**Maps to:** Activation.

### 4. Ratios with denominators
**What's scored:** whether each ratio shows its calculation and flags samples too small to rank.

**Score guide:**
- 0 = no ratios
- 2 = ratios without calculations
- 4 = calculations shown; small-sample flag missing once
- 5 = calculations shown, small samples flagged, open pipeline labeled open

**Maps to:** Revenue.

### 5. Plan comparison
**What's scored:** whether the result is set against the brief (mode, cost, goal, owner) and against earlier reports on the same event.

**Score guide:**
- 0 = none
- 2 = goal compared, nothing else
- 4 = goal and cost compared, gaps stated as numbers
- 5 = every planned item compared and an earlier report quoted where one exists

**Maps to:** Cross-cutting.

### 6. Verdict and follow-up
**What's scored:** whether the verdict is one of the three allowed, names the deciding figure and the figure that could change it, and follow-up tasks cover unworked contacts.

**Score guide:**
- 0 = no verdict
- 2 = verdict with no figure
- 4 = verdict with the deciding figure; follow-up tasks present
- 5 = verdict with deciding and changing figures, dated follow-up tasks with counts, and a context proposal when the result contradicts a belief

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every cost line is sourced, both contact groups are shown with the window, and the verdict names the figure that decided it.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Adds sourced and influenced contacts into one number.
- Presents open pipeline as revenue or return.
- Lists contact names or emails inside the artifact.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on cost, weak on attribution"), and which one dimension to fix first.
