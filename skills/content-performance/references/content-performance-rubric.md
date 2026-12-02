---
output_type: content-performance
audience: any
shipped: true
high: 8
low: 5
---

# Content performance rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Every published piece is covered
**What's scored:** each piece published in the window appears with its channels, days measured and a numbers source.

**Score guide:**
- 0 = no per-piece rows
- 2 = most pieces listed, channels or days measured missing
- 4 = all pieces listed, one without a numbers source
- 5 = all pieces, channels, days measured and source on every row; partial windows marked

**Maps to:** Cross-cutting.

### 2. Attribution is honest
**What's scored:** numbers are tied to channels only through UTM or a stated source; untagged traffic is not assigned.

**Score guide:**
- 0 = channel totals with no stated attribution
- 2 = UTM used, but direct or unknown traffic assigned to a channel
- 4 = attribution rule followed, pasted and measured numbers mixed once
- 5 = attribution rule followed on every row; pasted numbers labelled; unattributed pieces listed

**Maps to:** Discovery.

### 3. Same-type baseline
**What's scored:** each piece is compared with the median of its own type over 180 days, with "not established" where fewer than five exist.

**Score guide:**
- 0 = no comparison
- 2 = comparison against all content
- 4 = same-type baseline, one row missing the "not established" label
- 5 = same-type baseline with spread on every row and "not established" wherever it applies

**Maps to:** Adoption.

### 4. Recycle ranking is reproducible
**What's scored:** priority follows the strength and decay formula, with the numbers shown, at most ten rows.

**Score guide:**
- 0 = no ranking, or a ranking with no numbers
- 2 = ranking with reasons but no formula values
- 4 = formula values shown, one suggested format without a data reason
- 5 = strength, decay and priority shown for every row; each format traces to a channel or event number

**Maps to:** Expansion.

### 5. Logged to Quiver
**What's scored:** per-piece numbers are in content metrics and totals in metric snapshots, with no overwritten readings.

**Score guide:**
- 0 = nothing logged
- 2 = totals logged, per-piece numbers not
- 4 = both logged, the log result not stated in coverage
- 5 = both logged, coverage line states what was written and what was skipped as already present

**Maps to:** Cross-cutting.

## Total

5 dimensions, 25 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every piece in the window has a row, and every row has a source and a position or "not established".
- Every recycle row shows strength, decay and priority.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Assigns direct or unknown traffic to a named channel.
- Ranks a piece for recycle that is younger than 90 days.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on baselines, weak on attribution"), and which one dimension to fix first.
