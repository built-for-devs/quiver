---
output_type: offer-design
audience: any
shipped: true
high: 8
low: 5
---

# Offer design rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the offer design alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Business type and playbook
**What's scored:** whether the offer is designed for the right business type, with a handoff to `pricing` where tiers do the work.

**Score guide:**
- 0 = business type not identified
- 2 = identified, but the playbook is generic or ignores that self-serve SaaS is mostly a `pricing` job
- 4 = the type-specific playbook from `offer-formats.md` or `saas-offers.md` is applied
- 5 = as 4, with the handoff to `pricing` or `copywriting` named where it belongs

**Maps to:** Cross-cutting.

### 2. Value equation diagnosis
**What's scored:** whether the four levers are scored with evidence and the binding constraint is named.

**Score guide:**
- 0 = no diagnosis, or "lower the price"
- 2 = levers named, scores without evidence
- 4 = four levers scored 1 to 10, each with a quote, metric or research source, and the lowest named
- 5 = as 4, with the real objection from switching dynamics or objections tied to the lowest lever

**Maps to:** Acquisition.

### 3. Anatomy audit
**What's scored:** whether all six components are checked and the weakest is named.

**Score guide:**
- 0 = no audit
- 2 = some components checked
- 4 = all six checked with a strength and a gap each
- 5 = as 4, with a note on which missing component costs the most and why

**Maps to:** Acquisition.

### 4. The change
**What's scored:** whether one lever is fixed with a concrete, costed, worded component.

**Score guide:**
- 0 = several rebuilt at once, or advice with no draft
- 2 = one lever chosen, draft vague, or cost to deliver missing
- 4 = one lever, a before and after, the cost to deliver and drafted wording in `brandVoice`
- 5 = as 4, with the change linked to a quote showing it removes the stated fear

**Maps to:** Revenue.

### 5. Honesty
**What's scored:** whether scarcity, guarantees, bonuses and claims are true and affordable.

**Score guide:**
- 0 = fake deadlines, an unconditional guarantee the margin cannot pay, or an inflated value figure
- 2 = true claims but no source, or a guarantee with no cost estimate
- 4 = real scarcity with its source, guarantee conditions and cost, additive bonuses
- 5 = as 4, plus a banned-vocabulary check done and discounting to acquire explicitly ruled out

**Maps to:** Cross-cutting.

### 6. Lift projection and test
**What's scored:** whether expected lift is arithmetic, not a promise, and a test is set up.

**Score guide:**
- 0 = a promised multiple
- 2 = a range with no arithmetic, or lifts added together
- 4 = lifts multiplied, percentage points shown, labelled as a scenario
- 5 = as 4, with the metric, the place the test runs and the handoff to `ab-testing`

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The lowest lever is named with a customer quote, the change addresses it, and every scarcity and guarantee claim has a source.
- The projection multiplies the lifts and names a test.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Recommends a discount to win a new customer, a fake countdown, "only N left" with no real limit, "limited time" with no time limit, or "worth $X" with no comparable.
- Promises a multiple (2x, 3x, 5x) of conversion.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on diagnosis, weak on the honesty check"), and which one dimension to fix first.
