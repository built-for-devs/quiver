---
output_type: psychology-recommendations
audience: any
shipped: true
high: 8
low: 5
---

# Psychology recommendations rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the recommendation set alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Behavior and barrier
**What's scored:** whether the target behavior, the customer's prior belief, the journey stage and the blocker are stated from evidence.

**Score guide:**
- 0 = no behavior named
- 2 = a behavior named with no belief or barrier, or all of it assumed
- 4 = behavior, belief, stage and barrier each stated with a source
- 5 = as 4, in the customer's own words from a quote or research entry, with earlier test results included

**Maps to:** Cross-cutting.

### 2. Model selection
**What's scored:** whether the models chosen fit the behavior and stage, and are few enough to act on.

**Score guide:**
- 0 = a list of models with no link to the behavior
- 2 = models that fit loosely, or more than six
- 4 = three to five models, each tied to the barrier and the stage
- 5 = as 4, with one model per barrier and a note on where two models interact or conflict

**Maps to:** First Impression.

### 3. Mechanism explained
**What's scored:** whether each model's psychology is explained accurately and briefly.

**Score guide:**
- 0 = names only
- 2 = a definition with no link to what the customer does
- 4 = one or two sentences of mechanism and what it predicts for this audience
- 5 = as 4, with its limits (when the effect does not hold) stated

**Maps to:** Cross-cutting.

### 4. Application specificity
**What's scored:** whether each application names the page, the element, the current state, the change and the wording.

**Score guide:**
- 0 = "use social proof"
- 2 = the right idea with no location or wording
- 4 = location, current state, change and copy or design detail, in `brandVoice`
- 5 = as 4, with the metric each change should move and the prices or numbers on the page used exactly

**Maps to:** Cross-cutting.

### 5. Ethical implementation
**What's scored:** whether every application is true, reversible and free of manipulation.

**Score guide:**
- 0 = fake scarcity, fake urgency, hidden costs or shaming opt-outs
- 2 = ethics mentioned in a sentence, with no per-application check
- 4 = a per-application check that the claim is true, that saying no is easy, and that nothing misleads
- 5 = as 4, with dropped applications kept in the table with reasons and real limits sourced

**Maps to:** Cross-cutting.

### 6. Testability
**What's scored:** whether each application becomes a hypothesis a test can settle.

**Score guide:**
- 0 = no test plan
- 2 = "A/B test it"
- 4 = a hypothesis per application with one change, a primary metric and a place to run it
- 5 = as 4, with handoff to `ab-testing` named and the first test chosen with a reason

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every application names the page element, the change and the wording, passes the ethics check and has a hypothesis with a metric.
- The behavior and barrier are stated in the customer's own words, cited to a quote or research entry.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Recommends invented scarcity or urgency, a counter that resets, or a claim about other buyers that is not true.
- Designs a full test (sample size, duration) in place of handing off to `ab-testing`.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on mechanism, weak on the ethics check"), and which one dimension to fix first.
