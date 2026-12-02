---
output_type: churn-prevention-plan
audience: any
shipped: true
high: 8
low: 5
---

# Churn prevention plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Derived from the cancel flow, dynamic save offer, proactive retention, dunning and measurement sections of `churn-prevention/SKILL.md`.

Score each dimension 0 to 5 from the plan alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Churn diagnosis
**What's scored:** churn is split into voluntary and involuntary, with counts, rates and reasons.

**Score guide:**
- 0 = one churn number
- 2 = a rate with no split
- 4 = voluntary and involuntary rates, subscriber and MRR base, reasons by count
- 5 = as 4, with cohorts by channel, plan or tenure and missing values marked MISSING

**Maps to:** Retention (AARRR).

### 2. Cancel flow design
**What's scored:** the flow collects the reason, answers it and keeps cancellation easy.

**Score guide:**
- 0 = no flow, or a flow that hides cancel
- 2 = a survey with no branching
- 4 = survey, reason-mapped branches, a clear cancel path, copy in the workspace voice
- 5 = as 4, with screen-by-screen content, B2B or B2C fit and a post-cancel reactivation path

**Maps to:** Adoption.

### 3. Save offer economics
**What's scored:** each offer matches a reason and has a ceiling and a guardrail.

**Score guide:**
- 0 = one discount for everyone
- 2 = offers per reason with no limits
- 4 = offers per reason with ceilings (discount under 50%, pause within three months)
- 5 = as 4, with the cost of each offer, a rule for when it shows and saves measured by retention after the offer ends

**Maps to:** Retention (AARRR).

### 4. Proactive retention
**What's scored:** risk signals tied to activation, with an intervention for each.

**Score guide:**
- 0 = none, with no statement that it is out of scope
- 2 = generic signals
- 4 = signals with thresholds and interventions tied to the activation metric
- 5 = as 4, with a health score definition, owners and thresholds labeled as proposed and untested

**Maps to:** Adoption.

### 5. Payment recovery
**What's scored:** retries follow decline type and the email sequence is complete.

**Score guide:**
- 0 = no dunning, or the same retry for every failure
- 2 = retries without emails
- 4 = retry by decline type, pre-dunning, an email sequence with timing and a grace period
- 5 = as 4, with provider-specific configuration and a recovery target from the method's benchmark range

**Maps to:** Retention (AARRR).

### 6. Measurement and tests
**What's scored:** the plan defines the metrics and the tests that tell if it worked.

**Score guide:**
- 0 = no metrics
- 2 = metrics without baselines
- 4 = metrics with formulas, baselines and targets, and one-variable tests
- 5 = as 4, with cohort cuts, sample needs and each target tied to a stated benchmark rather than a forecast

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Each cancellation reason has its own offer, a ceiling and a guardrail metric.
- Voluntary and involuntary churn have separate baselines, and every hard decline is excluded from retries.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Hides or blocks self-serve cancellation, or uses guilt-trip copy.
- Offers one blanket discount for every reason, a discount of 50% or more, or retries hard declines.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on offers, weak on payment recovery"), and which one dimension to fix first.
