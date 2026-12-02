---
output_type: onboarding-review
audience: any
shipped: true
high: 8
low: 5
---

# Onboarding review rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the review alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Activation definition
**What's scored:** whether the activation model and the aha moment are defined with a sound cohort method.

**Score guide:**
- 0 = no definition, or lead volume used as the success measure
- 2 = an aha moment named with no window, cohort or evidence
- 4 = model chosen, early window and retention window separate, a fully observed cohort, status stated
- 5 = as 4, with immature cohorts shown apart, a correlation labelled a candidate, and an intervention test named to show cause

**Maps to:** Onboarding Setup.

### 2. Minimum path to value
**What's scored:** whether the path from signup to first value is inventoried and shortened.

**Score guide:**
- 0 = no path described
- 2 = steps listed, none removed or justified
- 4 = steps inventoried, unneeded ones removed, the path rebuilt around a single next action with the step count before and after
- 5 = as 4, with Hick's Law applied to the choices on each screen and data or templates used to reach value without setup

**Maps to:** First Value.

### 3. Findings
**What's scored:** whether each finding is evidenced, sized and prioritized.

**Score guide:**
- 0 = general advice
- 2 = findings without impact or priority
- 4 = each finding has Impact, Recommendation, Priority and evidence from the funnel or a quote
- 5 = as 4, ordered by impact on activation, with the largest drop tied to its fix

**Maps to:** First Value.

### 4. Flow design
**What's scored:** whether the flow is buildable: one goal per session, a checklist, empty states and guidance that does not trap.

**Score guide:**
- 0 = no flow
- 2 = flow outlined without screens, copy or the next action
- 4 = step-by-step flow, a 3 to 7 item checklist ordered by value, empty states with a primary action, tours of 5 steps or fewer and dismissable
- 5 = as 4, with the copy written in `brandVoice`, progress and celebration mechanics, and sample data where the screen would be blank

**Maps to:** Onboarding Setup.

### 5. Multi-channel and stalled users
**What's scored:** whether emails and in-app steps work together, and stalled users have a defined path.

**Score guide:**
- 0 = nothing on email or stalled users
- 2 = a generic nurture list, no triggers
- 4 = triggers tied to behavior (welcome, incomplete at 24 and 72 hours, activation reached, feature discovery) reinforcing in-app actions, plus a defined "stalled" criterion
- 5 = as 4, with each trigger handed to `lifecycle-email` or `emails` and a human-touch path for high-value accounts

**Maps to:** Adoption.

### 6. Measurement and experiments
**What's scored:** whether success is defined and testable.

**Score guide:**
- 0 = no metrics
- 2 = metrics named with no baseline or target
- 4 = activation rate, time to activation, completion and day 1, 7 and 30 retention with baselines and targets, and hypotheses with one change each
- 5 = as 4, with the funnel tracked by step and source, and test design handed to `ab-testing`

**Maps to:** Adoption.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The activation definition names its windows and cohort, and every finding ties to a funnel figure with a source.
- The flow has a single next action on every screen, a 3 to 7 item checklist and copy in `brandVoice`.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Presents an activation definition as proven from correlation alone, or counts immature signups as churned.
- Sends or schedules an email or in-product message without a decision, or redesigns the signup form (that belongs to `signup-cro`).

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on findings, weak on the activation definition"), and which one dimension to fix first.
