---
output_type: demo-script
audience: any
shipped: true
high: 8
low: 5
---

# Demo script rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. One scenario, one outcome
**What's scored:** a stated situation in the audience's words and a single outcome the demo ends on.

**Score guide:**
- 0 = a feature tour with no scenario.
- 2 = a scenario, but the demo ends on several outcomes.
- 4 = one scenario and one outcome; the situation is described in product terms.
- 5 = one scenario in the audience's words and one outcome the viewer can name afterward.

**Maps to:** First Value.

### 2. First value early
**What's scored:** the audience sees the outcome they came for within the first third of the time, and setup happens in prep.

**Score guide:**
- 0 = setup steps are part of the demo and first value is in the last third.
- 2 = first value arrives in the middle; some setup is on screen.
- 4 = first value in the first third; one setup step on screen.
- 5 = first value in the first third and all setup is in the prep checklist.

**Maps to:** First Value.

### 3. Accuracy to the product
**What's scored:** steps, labels and times come from docs and from running the product; unverified steps are marked.

**Score guide:**
- 0 = labels or steps that do not exist in the product.
- 2 = from docs, no verification stated.
- 4 = verified or marked unverified for each step; a "check before use" list exists when needed.
- 5 = each step verified in the product with times and screenshot names, differences from docs recorded.

**Maps to:** Onboarding Setup.

### 4. Usable as a script
**What's scored:** Say is spoken English within the step's word budget; Show gives exact click paths; the times sum to the length within 10%.

**Score guide:**
- 0 = no times, or Say reads as an essay.
- 2 = times present but they exceed the length by more than 10%.
- 4 = times sum within 10%; one step's Say exceeds its word budget.
- 5 = times sum within 10% of the length, every Say within budget, every Show exact.

**Maps to:** Cross-cutting.

### 5. Claim sourcing
**What's scored:** every claim said aloud traces to a docs page or `proofPoints` entry; no unreleased features.

**Score guide:**
- 0 = an unsourced figure or an unreleased feature.
- 2 = most claims sourced; one is not.
- 4 = all sourced; a source is a general docs page rather than the specific one.
- 5 = all sourced to specific pages or entries, limits stated where relevant.

**Maps to:** Cross-cutting.

### 6. Failure handling
**What's scored:** a fallback for every step that depends on the network or a third party; a reset step.

**Score guide:**
- 0 = none.
- 2 = a general "have a backup".
- 4 = fallbacks for most dependent steps; reset step present.
- 5 = a named fallback for each dependent step, a reset step, and the setting's needs (stage wifi, recorded cut points) covered.

**Maps to:** Adoption.

### 7. Interruption prep
**What's scored:** likely questions with sourced answers and the screen to switch to; gaps named.

**Score guide:**
- 0 = absent.
- 2 = questions listed without sources.
- 4 = two or more questions with sourced answers.
- 5 = two to four questions from research or `objections`, each sourced with a screen, gaps named with an owner.

**Maps to:** Adoption.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every step verified in the product, every Say within budget, times summing to the length, and no unsourced claim.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Shows a feature or label that docs and the product do not contain.
- Times exceed the slot by more than 20%.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on scenario, weak on failure handling"), and which one dimension to fix first.
