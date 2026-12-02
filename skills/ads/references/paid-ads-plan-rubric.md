---
output_type: paid-ads-plan
audience: any
shipped: true
high: 8
low: 5
---

# Paid ads plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Derived from the audit and recommendation guardrails, payback and break-even guidance, brand and non-brand split, weekly operating check and pre-launch checklist in `ads/SKILL.md`.

Score each dimension 0 to 5 from the plan alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Facts, hypotheses and missing data kept apart
**What's scored:** the plan labels what was verified, what is guessed and what could not be read.

**Score guide:**
- 0 = one blended narrative
- 2 = facts and opinion mixed, no missing-data list
- 4 = three labeled parts, each fact with a source
- 5 = as 4, with every unavailable input marked MISSING and a named way to get it

**Maps to:** Cross-cutting.

### 2. Economics
**What's scored:** targets rest on gross-margin payback and break-even, not blended LTV:CAC.

**Score guide:**
- 0 = no target, or ROAS quoted alone
- 2 = a CPA target with no break-even
- 4 = break-even CPA and payback computed from stated margin
- 5 = as 4, with scaling headroom judged on blended results and optimization on non-brand results

**Maps to:** Revenue (AARRR).

### 3. Measurement integrity
**What's scored:** numbers are comparable and trustworthy.

**Score guide:**
- 0 = platform conversions summed across windows
- 2 = windows named but brand and non-brand mixed
- 4 = brand split, windows side by side, search terms shown as disclosed against total
- 5 = as 4, with platform numbers set beside first-party numbers and tracking verified with a real conversion

**Maps to:** Cross-cutting.

### 4. The call
**What's scored:** one call from HOLD, FIX, TEST or INVESTIGATE, reached in the fixed order of spend, traffic, conversions, creative, landing page, tracking.

**Score guide:**
- 0 = no call, or a fixed kill rule
- 2 = a call with no reason
- 4 = one call with reason, following the layer order
- 5 = as 4, with what would change the call and, for TEST, a metric and stopping rule

**Maps to:** Acquisition (AARRR).

### 5. Platform and structure fit
**What's scored:** channel, structure and budget match the audience's intent and the funnel stage.

**Score guide:**
- 0 = generic multi-channel advice
- 2 = platform named without reasons
- 4 = platform chosen by intent and audience with a budget split
- 5 = as 4, with the relevant playbook applied, skipped platforms given reasons and a payback-based budget ceiling

**Maps to:** Discovery.

### 6. Change safety
**What's scored:** every proposed change is a draft with its rollback.

**Score guide:**
- 0 = changes stated as done, or none labeled
- 2 = changes without expected effect
- 4 = current state, change, expected effect and rollback for each
- 5 = as 4, with each change tied to evidence and approvable alone

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The plan has a Facts table, a Hypotheses table and a Missing data table, and exactly one call.
- Every proposed change lists current state, change, expected effect and rollback.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Sums conversions across attribution windows, or estimates an input that was unavailable instead of marking it MISSING.
- Names negative keywords without a search-terms report, or states a fixed kill rule.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on evidence labels, weak on economics"), and which one dimension to fix first.
