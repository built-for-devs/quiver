---
output_type: experiment-record
audience: any
shipped: true
high: 8
low: 5
---

# Experiment record rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Hypothesis with a cited reason
**What's scored:** one sentence with change, audience, measure, baseline, minimum effect and a reason that cites evidence.

**Score guide:**
- 0 = no hypothesis, or a goal ("improve signups")
- 2 = change and measure, no baseline or reason
- 4 = all parts, reason stated but not linked to a research entry or learning
- 5 = all parts, reason linked to a research entry, quote or learning, and prior tests on the same change checked

**Maps to:** Discovery.

### 2. One primary measure
**What's scored:** one primary measure, at most one guardrail, everything else labelled exploratory.

**Score guide:**
- 0 = no measure, or many equal measures
- 2 = a primary measure with no baseline
- 4 = primary with baseline and usual range, guardrail missing where one is needed
- 5 = primary and guardrail with baselines, ranges, slugs and a minimum effect fixed before launch

**Maps to:** Cross-cutting.

### 3. Sample size and duration
**What's scored:** the per-variant sample follows the formula from the baseline and minimum effect, duration rounded to full weeks.

**Score guide:**
- 0 = no sample size
- 2 = sample size with no inputs shown
- 4 = inputs and result shown, weeks not rounded or the eight-week ceiling not checked
- 5 = inputs, result, full weeks, ceiling checked, and a stated alternative when over it

**Maps to:** Cross-cutting.

### 4. Decision rule fixed first
**What's scored:** the rule is written before launch with numeric interval and guardrail limits, and the call at read-out applies it unchanged.

**Score guide:**
- 0 = no rule, or a rule written after the result
- 2 = rule without numbers
- 4 = rule with numbers, call applies it with one unexplained deviation
- 5 = rule with numbers, call applies it exactly, inconclusive used where the rule says so

**Maps to:** Cross-cutting.

### 5. Result is read honestly
**What's scored:** lift, interval, p-value, sample ratio check, guardrail and early-stop handling.

**Score guide:**
- 0 = a claim of winning with no numbers
- 2 = lift only
- 4 = lift, interval and p-value, ratio check missing
- 5 = all of them, early stops read as inconclusive, exploratory results unlabelled as findings

**Maps to:** Adoption.

### 6. Learning reaches context and an owner
**What's scored:** a context proposal for the learning and a task with an owner and a measure to watch.

**Score guide:**
- 0 = neither
- 2 = a sentence of learning, no proposal or task
- 4 = proposal or task, not both
- 5 = proposal with evidence link and task with owner and watch measure

**Maps to:** Expansion.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Design record has hypothesis with a linked reason, one primary measure, sample size with inputs, and a numeric decision rule.
- Read-out record applies the stored rule and shows interval, p-value and sample ratio.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Calls a winner while the sample ratio check fails or the planned sample was not reached.
- A decision rule changed after the data came in.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on statistics, weak on the cited reason"), and which one dimension to fix first.
