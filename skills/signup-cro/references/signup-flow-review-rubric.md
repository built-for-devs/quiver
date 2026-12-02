---
output_type: signup-flow-review
audience: any
shipped: true
high: 8
low: 5
---

# Signup flow review rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Dimensions come from the four Core Principles, the field-by-field guidance, the single versus multi-step rules and the measurement and output sections in `SKILL.md`.

Score each dimension 0 to 5 from the review alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Field necessity
**What's scored:** whether every required field is justified as needed before the product works, with deferrable fields moved to progressive profiling or inferred.

**Score guide:**
- 0 = no field-level review
- 2 = fields listed; the review cuts some without a reason
- 4 = each field has a keep, move or cut with a reason; one is arguable
- 5 = every field has a decision tied to what the product needs at signup, and the moved fields say where they are collected

**Maps to:** Onboarding Setup.

### 2. Value before commitment
**What's scored:** whether the review asks what a person can see or do before creating an account, and whether the flow order follows.

**Score guide:**
- 0 = not considered
- 2 = mentioned as a general idea
- 4 = names a specific pre-signup experience; no order change proposed
- 5 = proposes a specific reordering with the effect on the first-run path

**Maps to:** First Impression.

### 3. Uncertainty and trust
**What's scored:** whether expectations, what happens next, error handling and microcopy are reviewed, and trust elements come only from `proofPoints`.

**Score guide:**
- 0 = absent
- 2 = generic advice ("add trust badges")
- 4 = specific copy and placement; one trust element has no source
- 5 = every trust element cites `proofPoints`, errors are rewritten, and the objections from context are answered near the form

**Maps to:** First Impression.

### 4. Flow structure and mobile
**What's scored:** whether single versus multi-step is argued from the field count, whether social auth choices fit the audience, and whether mobile and the post-submit state (verification, success, auto-login) are covered.

**Score guide:**
- 0 = structure not discussed
- 2 = a recommendation with no reason
- 4 = reasoned recommendation; mobile or post-submit missing
- 5 = reasoned recommendation, mobile viewport findings and the post-submit path all covered

**Maps to:** Onboarding Setup.

### 5. Evidence and measurement
**What's scored:** whether findings rest on walked screens or analytics, impact is "unmeasured" when it is, and the review ends with an event list that would make the next review measurable.

**Score guide:**
- 0 = opinions only
- 2 = some findings cite the flow; impact figures are asserted
- 4 = findings cite the walked flow or analytics; the event list is partial
- 5 = every finding cites its source and range, unmeasured impact is labelled, and the event table is complete

**Maps to:** Cross-cutting.

### 6. Prioritized changes and tests
**What's scored:** whether changes are grouped into quick wins, high-impact changes and test hypotheses, each with an owner or a metric, and earlier tests in `learnings` are not repeated.

**Score guide:**
- 0 = a flat list
- 2 = groups, no owners or metrics
- 4 = groups with owners; hypotheses lack a guardrail metric
- 5 = groups with owners and dates, hypotheses with primary and guardrail metrics, and no repeat of logged tests

**Maps to:** Activation (AARRR).

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the review is good enough to move on whatever the total:

- Every required field has a keep, move or cut decision with a reason, and the drop-off number behind the biggest one.
- Each test hypothesis names its primary metric and a guardrail metric.

## Sure no

Any one of these present means the review is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Cites a conversion lift or completion figure with no source.
- Adds a trust badge, customer count or certification that is not in `proofPoints`.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on field cuts, weak on measurement"), and which one dimension to fix first.
