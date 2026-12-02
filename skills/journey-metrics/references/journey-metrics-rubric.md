---
output_type: journey-metrics
audience: any
shipped: true
high: 8
low: 5
---

# Journey metrics rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Stages map to events
**What's scored:** each of the seven stages has a milestone event from the tracking plan, with its count in the period.

**Score guide:**
- 0 = stages named, no events
- 2 = events for some stages, none counted
- 4 = events for all stages that have one, counts shown, a missing stage interpolated
- 5 = events and counts for every stage; stages with no event shown as "no event" and not interpolated

**Maps to:** Cross-cutting.

### 2. Cohorts are sound
**What's scored:** cohorts are signup weeks, and only those that had the full window are included.

**Score guide:**
- 0 = all users counted together
- 2 = cohorts used, younger cohorts counted as non-converters
- 4 = cohorts and window right; excluded cohorts not listed
- 5 = cohorts and window right, excluded cohorts listed, unit stated

**Maps to:** Activation.

### 3. Conversion and change
**What's scored:** stage conversion with entered counts, prior period and change in points, using the same definitions.

**Score guide:**
- 0 = no conversion numbers
- 2 = conversion without entered counts or prior period
- 4 = conversion, counts and prior period; change in the wrong unit
- 5 = conversion, entered and reached counts, prior period, change in percentage points

**Maps to:** Activation.

### 4. Timing
**What's scored:** median and 75th percentile time in each stage and time to value, with n.

**Score guide:**
- 0 = none
- 2 = a single average
- 4 = median and 75th percentile without n
- 5 = median, 75th percentile, n and prior period for every stage with enough data

**Maps to:** First Value.

### 5. Small samples handled
**What's scored:** rows under the threshold are shown, labelled and not compared.

**Score guide:**
- 0 = small samples compared as if firm
- 2 = labelled in some rows
- 4 = labelled everywhere, threshold unstated
- 5 = labelled everywhere, threshold stated in the title block

**Maps to:** Cross-cutting.

### 6. Leak found without a cause
**What's scored:** the largest drop is identified from rows with enough data, split by source or audience with shares, and no cause is asserted.

**Score guide:**
- 0 = no leak identified, or a cause asserted from the data
- 2 = leak named without a split
- 4 = leak and split; cohort mix not compared
- 5 = leak, split with counts, mix compared to the prior period, linked hypotheses, no cause stated

**Maps to:** Onboarding Setup.

### 7. Gaps named with fixes
**What's scored:** the gaps list names each limitation and the skill or tool that would close it.

**Score guide:**
- 0 = none listed
- 2 = gaps listed without fixes
- 4 = most gaps with fixes
- 5 = every gap with the skill or tool that closes it

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every stage has an event or "no event", every conversion shows entered and reached counts, and every row under the threshold is labelled.
- The leak section shows entered counts and cohort shares for each split group.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A conversion or time reading that did not come from analytics.
- A stage with no event given a number.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on conversion, weak on timing"), and which one dimension to fix first.
