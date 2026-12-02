---
output_type: paywall-design
audience: any
shipped: true
high: 8
low: 5
---

# Paywall design rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the design alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Value before ask
**What's scored:** whether the trigger fires after the user has experienced value, at a real limit or gate.

**Score guide:**
- 0 = the paywall appears before any value, or during a flow
- 2 = a trigger named with no link to the aha moment
- 4 = trigger tied to the aha moment and a real limit, with when-not-to-show rules
- 5 = as 4, with the user's state at the trigger described and the warnings (7, 3, 1 days) set for trial expiration

**Maps to:** Expansion.

### 2. Screen components
**What's scored:** whether all seven components are present and fit the trigger type.

**Score guide:**
- 0 = a price and a button
- 2 = some components missing, no escape hatch, or the wrong layout for the trigger type
- 4 = headline, value demonstration, comparison, pricing, social proof, CTA and escape hatch, each with content
- 5 = as 4, with the current plan marked, annual and monthly shown clearly and the layout matched to a feature lock, usage limit or trial expiration

**Maps to:** Revenue.

### 3. Copy and demonstration
**What's scored:** whether the copy is specific, benefit-led and in the brand's voice, and the screen shows the value.

**Score guide:**
- 0 = generic ("Upgrade now")
- 2 = benefit stated, no preview of the feature or what the user made
- 4 = a preview or a "what you made" summary, a headline naming the benefit, a CTA naming the outcome, in `brandVoice`
- 5 = as 4, with social proof from `proofPoints` only and loss framing used only for real losses

**Maps to:** Revenue.

### 4. Respect the no
**What's scored:** whether the user can decline easily and the prompt does not repeat.

**Score guide:**
- 0 = no way back, or prompts repeat after dismissal
- 2 = a dismiss option, no frequency rule
- 4 = a visible escape hatch, a per-session limit and a cool-down in days
- 5 = as 4, with annoyance signals tracked and a stated rule for when the prompt stops

**Maps to:** Cross-cutting.

### 5. Upgrade flow
**What's scored:** whether the path from the screen to payment is short and the moment after payment is designed.

**Score guide:**
- 0 = no flow described
- 2 = payment step only
- 4 = in-context path, known information pre-filled, immediate access, confirmation
- 5 = as 4, with a guide to the newly unlocked features and the churn-after-upgrade measure

**Maps to:** Revenue.

### 6. Anti-patterns
**What's scored:** whether the design is checked against dark patterns and conversion killers.

**Score guide:**
- 0 = a dark pattern present
- 2 = no check
- 4 = every anti-pattern row answered
- 5 = as 4, with a positive alternative for each risk found

**Maps to:** Cross-cutting.

### 7. Measurement and tests
**What's scored:** whether results are measured by trigger and tests are single-change.

**Score guide:**
- 0 = no metrics
- 2 = a conversion rate only
- 4 = impression rate, click-through, completion, revenue per user and churn after upgrade, with baselines, and a hypothesis per test
- 5 = as 4, with the test design handed to `ab-testing` and, for store apps, revenue per download net of dated fee rates

**Maps to:** Revenue.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- All seven components have copy, the trigger fires after the aha moment, and an escape hatch and a cool-down are specified.
- Every anti-pattern row is answered and no price is invented.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Hides or delays the close button, uses guilt-trip copy, or shows a fake countdown or a "limited" offer with no real deadline.
- Shows the paywall during onboarding for a product with a free plan and no personalized result, blocks a critical flow, or redesigns the public pricing page (that belongs to `pricing` or `cro`).

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on components, weak on the cool-down rules"), and which one dimension to fix first.
