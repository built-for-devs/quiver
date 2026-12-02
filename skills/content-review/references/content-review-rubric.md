---
output_type: content-review
audience: any
shipped: true
high: 8
low: 5
---

# Content review rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. The rubric scores the piece under review, on editorial grounds; the review's findings explain the scores.

Score each dimension 0 to 5 from the piece alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Voice fit
**What's scored:** register, person, sentence rhythm and punctuation against `brandVoice` and published pieces for the audience.

**Score guide:**
- 0 = a register the voice rules out
- 2 = voice drifts between sections
- 4 = consistent; a few phrases a reader would call generic
- 5 = indistinguishable from the workspace's best published piece

**Maps to:** Cross-cutting.

### 2. Vocabulary
**What's scored:** `wordsToUse` and `customerLanguage` present, `wordsToAvoid` absent, context's terms for the product and the problem.

**Score guide:**
- 0 = any `wordsToAvoid` term, or the product named inconsistently
- 2 = no `wordsToUse` terms; the problem described in the company's words, not the customer's
- 4 = context's terms throughout; one lapse
- 5 = the audience's own phrases carry the argument and no term varies

**Maps to:** Discovery.

### 3. Claims
**What's scored:** each figure, name, date, comparison and behaviour is sourced and worded no stronger than its source.

**Score guide:**
- 0 = most claims unsourced or contradicted
- 2 = several unsourced claims
- 4 = all sourced; one worded stronger than its source
- 5 = all sourced and worded to their sources

**Maps to:** Cross-cutting.

### 4. Principles
**What's scored:** agreement with `positioningStatement`, `messagingPillars` and the principles in `brandVoice`.

**Score guide:**
- 0 = contradicts positioning
- 2 = argues something context neither supports nor rules out
- 4 = consistent; names a pillar without using its supporting proof
- 5 = reinforces a pillar with its proof and never strays from the positioning

**Maps to:** First Impression.

### 5. Audience fit
**What's scored:** one named reader, their question, and a level of detail suited to them.

**Score guide:**
- 0 = no discernible reader
- 2 = a role as reader; detail pitched at the wrong level
- 4 = right reader and level; one section pitched elsewhere
- 5 = reads as written for this audience and no other

**Maps to:** Discovery.

### 6. Economy
**What's scored:** the point arrives early, nothing repeats, hedging is absent.

**Score guide:**
- 0 = the thesis is buried or missing
- 2 = a third of the text repeats or delays
- 4 = tight; one paragraph could go
- 5 = every paragraph does a job no other does

**Maps to:** First Impression.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Zero `wordsToAvoid` hits and every claim classed sourced.
- Every finding is `low` severity.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Contradicts `positioningStatement` or a `proofPoints` entry.
- Describes product behaviour with no documentation or proof point behind it.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "voice and economy hold, claims do not"), and which one dimension to fix first.
