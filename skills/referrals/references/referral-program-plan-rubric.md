---
output_type: referral-program-plan
audience: any
shipped: true
high: 8
low: 5
---

# Referral program plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Program fit
**What's scored:** the program type is chosen from the product and the audience, with the skipped types named.

**Score guide:**
- 0 = a program copied from a competitor.
- 2 = a type chosen with no reason.
- 4 = a reason and one skipped type.
- 5 = a reason tied to shareability and existing behavior, skipped types named, and a check on whether virality should be engineered first.

**Maps to:** Referral.

### 2. Unit economics
**What's scored:** lifetime gross profit, target CAC and the reward ceiling, computed and sourced.

**Score guide:**
- 0 = no economics.
- 2 = a reward with no cost check.
- 4 = ceiling computed; one input is unsourced.
- 5 = every input sourced, lifetime gross profit separated from the CAC budget, and the redesign trigger stated.

**Maps to:** Revenue.

### 3. Loop design
**What's scored:** the trigger moment, share action, conversion path and reward are each specified for this product.

**Score guide:**
- 0 = "add a referral page".
- 2 = a share button, no trigger.
- 4 = trigger and share specified; conversion path generic.
- 5 = all four steps specified with placement and the friction removed.

**Maps to:** Referral.

### 4. Rules and platform compliance
**What's scored:** eligibility, attribution, holds, payouts, fraud rules, and review or advertising platform rules.

**Score guide:**
- 0 = none.
- 2 = reward amounts only.
- 4 = eligibility, attribution and payout; fraud or platform rules missing.
- 5 = all rules, a self-referral rule, disclosure, and no reward tied to positive ratings.

**Maps to:** Cross-cutting.

### 5. Measurement
**What's scored:** participation, share, conversion and business metrics with baselines and targets with a basis.

**Score guide:**
- 0 = none.
- 2 = metrics listed, no baselines.
- 4 = baselines; targets unexplained.
- 5 = definitions, baselines or "unmeasured", and targets with stated basis.

**Maps to:** Cross-cutting.

### 6. Launch readiness and copy
**What's scored:** a checklist with owners, drafted emails in the brand voice, and a brief for support.

**Score guide:**
- 0 = none.
- 2 = a checklist, no owners.
- 4 = checklist with owners; emails generic.
- 5 = checklist with done-when, emails in `brandVoice` with the exact reward, support brief.

**Maps to:** Advocacy.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The reward per referred customer is below the computed ceiling, and the arithmetic is shown.
- Every rule row names an owner or a system that enforces it.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A reward above the computed ceiling with no redesign flag.
- A reward conditioned on a positive review or rating.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on economics, weak on launch readiness"), and which one dimension to fix first.
