---
output_type: ad-creative-set
audience: any
shipped: true
high: 8
low: 5
---

# Ad creative set rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Derived from the grounding rules, platform specs, writing quality standards, no-AI-tells list and test-hypothesis guidance in `ad-creative/SKILL.md`.

Score each dimension 0 to 5 from the set alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Grounding
**What's scored:** every concept traces to a review, quote, comment, winning ad or `proofPoints` entry.

**Score guide:**
- 0 = claims with no source
- 2 = some concepts cite a source, others rest on general knowledge
- 4 = every angle cites a source; stats come from `proofPoints`
- 5 = every angle cites a named source, customer language is used verbatim where it fits, and nothing repeats `learnings`

**Maps to:** Discovery.

### 2. Angle distinctness
**What's scored:** angles differ by motivation, not by word choice.

**Score guide:**
- 0 = one idea reworded
- 2 = two real angles, the rest near copies
- 4 = three or more angles with different motivations
- 5 = as 4, with an awareness stage named per angle and skipped angles carrying reasons

**Maps to:** Discovery.

### 3. Spec compliance
**What's scored:** counts, limits and platform rules are met and shown.

**Score guide:**
- 0 = over limit with no check
- 2 = counts missing, or one item over limit
- 4 = every item within limit with counts shown
- 5 = as 4, plus RSA coverage (keyword, benefit and call-to-action headlines) or the platform's equivalent, and trims shown before and after

**Maps to:** First Impression.

### 4. Writing quality
**What's scored:** specific, benefit-led, active, in the workspace voice, free of AI tells.

**Score guide:**
- 0 = vague claims, superlatives, em dashes or contrast reveals throughout
- 2 = readable but generic, with one or two AI tells
- 4 = specific and in voice, no AI tells
- 5 = as 4, with sentence shapes varied across the batch and descriptions that add proof or handle an objection instead of repeating headlines

**Maps to:** First Impression.

### 5. Test hypotheses that can lose
**What's scored:** each test names a metric, a comparison and a direction.

**Score guide:**
- 0 = no tests
- 2 = "will resonate" style statements
- 4 = metric and comparison named, direction stated
- 5 = as 4, with a magnitude where a baseline exists, one variable per test and a minimum read threshold

**Maps to:** Acquisition (AARRR).

### 6. Iteration and decision readiness
**What's scored:** the set fits the performance history and a person can approve it without opening anything else.

**Score guide:**
- 0 = ignores prior rounds
- 2 = mentions prior rounds without using them
- 4 = winners and losers from the export shape the new angles
- 5 = as 4, with an iteration log, retired angles named and an owner on every test

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every headline and description carries a character count within the platform limit, and every angle cites a Quiver quote, research entry or proof point.
- Every test hypothesis names a metric, a comparison and a direction.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Contains a piece of copy over its platform limit with no trim shown.
- Contains an invented testimonial or statistic, or an em dash in ad copy.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on grounding and spec compliance, weak on test hypotheses"), and which one dimension to fix first.
