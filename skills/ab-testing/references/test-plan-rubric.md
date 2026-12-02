---
output_type: test-plan
audience: any
shipped: true
high: 8
low: 5
---

# Test plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Derived from the principles, hypothesis framework, sample size and analysis sections of `ab-testing/SKILL.md`.

Score each dimension 0 to 5 from the plan alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Hypothesis
**What's scored:** the hypothesis names an observation, a change, an expected outcome with a direction and size, an audience and the metrics that confirm it.

**Score guide:**
- 0 = no hypothesis, or "see what happens"
- 2 = a change and a hope, with no observation or no metric
- 4 = all five parts present; the observation has a source
- 5 = all five parts, each observation linked to research or analytics, and the predicted size is justified

**Maps to:** Cross-cutting.

### 2. One variable and the right test type
**What's scored:** one change per variant, and a test type that traffic can support.

**Score guide:**
- 0 = several changes bundled in one variant, with no isolation
- 2 = one change, but the test type is unstated or mismatched to traffic
- 4 = one change per variant and a stated test type
- 5 = the type is justified against traffic and a cheaper alternative is named where traffic falls short

**Maps to:** Cross-cutting.

### 3. Sample size and duration
**What's scored:** the sample size per variant comes from the baseline and the smallest effect worth detecting, and duration is stated in whole weeks.

**Score guide:**
- 0 = no sample size
- 2 = a sample size with no baseline or effect size behind it
- 4 = sample size from a named table or calculator, duration computed from weekly traffic
- 5 = as 4, plus the duration covers full weekly cycles and the plan says what happens if traffic differs from the estimate

**Maps to:** Cross-cutting.

### 4. Metrics in three tiers
**What's scored:** one primary metric, secondary metrics that explain it, guardrails that can stop the test.

**Score guide:**
- 0 = no primary metric, or several competing primaries
- 2 = a primary metric, with no guardrails
- 4 = all three tiers, each with a definition and a source
- 5 = all three tiers, guardrails carry stop levels, and downstream metrics carry their longer window

**Maps to:** the AARRR stage the test targets (Activation for signup flows, Revenue for pricing pages).

### 5. Readout rule fixed in advance
**What's scored:** the plan says how the result will be read and forbids peeking and stretching.

**Score guide:**
- 0 = no readout rule
- 2 = says "wait for significance" and nothing else
- 4 = names the method, the significance level and the stop rule
- 5 = as 4, plus segment findings labeled exploratory, the no-difference path stated, and the guardrail exception named

**Maps to:** Cross-cutting.

### 6. Backlog and prioritization
**What's scored:** this test is placed against other hypotheses by ICE, with reasons for what was skipped.

**Score guide:**
- 0 = no backlog
- 2 = a list with no scores
- 4 = ICE scores on every row and sources named
- 5 = ICE scores backed by data, skipped ideas carry reasons, and each queued item has an owner

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The primary metric, the sample size per variant and the duration in weeks are all stated, and the readout rule forbids stopping early.
- Every row of the hypothesis evidence table links to a Quiver research entry or an analytics query.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Changes more than one variable in a single variant with no plan to isolate them.
- Names no primary metric, or calls the test on a result before the planned sample size.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on hypothesis and metrics, weak on the readout rule"), and which one dimension to fix first.
