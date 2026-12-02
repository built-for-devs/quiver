---
output_type: attribution-readout
audience: any
shipped: true
high: 8
low: 5
---

# Attribution readout rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Derived from the interpretation pillar of `attribution/SKILL.md`: what attribution can tell you, the models, the three paradigms, self-reported attribution, reconciling sources and the blind spots.

Score each dimension 0 to 5 from the readout alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Question and source of truth
**What's scored:** the readout names the decision and one system that counts conversions.

**Score guide:**
- 0 = no decision, several conflicting counts
- 2 = a decision, no source of truth
- 4 = one decision and one source of truth with its definition
- 5 = as 4, with conversions counted once and the system chosen because money is real there

**Maps to:** Revenue (AARRR).

### 2. Source reconciliation
**What's scored:** platform, analytics, CRM and survey numbers are shown side by side and de-duplicated.

**Score guide:**
- 0 = platform numbers summed
- 2 = sources listed with no de-duplication
- 4 = sources side by side against the source-of-truth total, windows named
- 5 = as 4, with directional agreement read, survey shares discounted and no multiplier rule from a gap

**Maps to:** Acquisition (AARRR).

### 3. Model honesty
**What's scored:** the readout says which story each model tells and shows more than one.

**Score guide:**
- 0 = one model presented as truth
- 2 = a model named without its bias
- 4 = first-touch and last-touch side by side with the gap read
- 5 = as 4, with the model matched to business type and data-driven models used only with enough volume

**Maps to:** Cross-cutting.

### 4. Blind spots
**What's scored:** direct, branded search, dark social and AI traffic are named and investigated.

**Score guide:**
- 0 = not mentioned
- 2 = named without data
- 4 = each with a share and what was checked
- 5 = as 4, with the misread the evidence supports stated and AI traffic stated as a floor

**Maps to:** Discovery.

### 5. Confidence and gaps
**What's scored:** each claim carries a confidence level and what would raise it.

**Score guide:**
- 0 = certainty throughout
- 2 = a general caveat
- 4 = confidence per claim with basis
- 5 = as 4, with the attribution gap reported as claimed against verified

**Maps to:** Cross-cutting.

### 6. Recommendation and test
**What's scored:** a decision-ready allocation call and a test chosen to settle the main disagreement.

**Score guide:**
- 0 = no recommendation
- 2 = "track more"
- 4 = an allocation call with confidence and a named test
- 5 = as 4, with test design, metric, owner, what each result would mean and skipped tests with reasons

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- One source of truth is named, and every channel row is reconciled against its total without summing platform numbers.
- The recommendation names a test with a design, a metric and what each outcome would change.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Sums conversions across platforms, or builds a multiplier rule from a gap between two sources.
- Presents a single attribution model as the truth for a long sales cycle.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on reconciliation, weak on blind spots"), and which one dimension to fix first.
