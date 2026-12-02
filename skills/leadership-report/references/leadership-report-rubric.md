---
output_type: leadership-report
audience: any
shipped: true
high: 8
low: 5
---

# Leadership report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Business terms first
**What's scored:** the summary leads with accounts, pipeline and revenue, at most five numbers, each with unit, source and comparison.

**Score guide:**
- 0 = channel metrics lead
- 2 = business numbers present, buried under channel terms
- 4 = business numbers lead; a number lacks a comparison or source
- 5 = five or fewer numbers, each with unit, source and comparison to the previous period or plan

**Maps to:** Cross-cutting.

### 2. Plan status is computed
**What's scored:** each key result shows baseline, target, expected value at period end, actual and status by the pace rule.

**Score guide:**
- 0 = statuses asserted
- 2 = actuals shown, no expected values
- 4 = expected values and statuses; one row not computed where it could be
- 5 = every row computed, behind-pace rows first, "no status" where inputs are missing

**Maps to:** Retention.

### 3. Impact is associated, not claimed
**What's scored:** pipeline and revenue figures cite the `revenue-influence` artifact and period and use association language.

**Score guide:**
- 0 = causal claims or unsourced figures
- 2 = figures sourced; causal words used
- 4 = sourced, association language, period of the source not named
- 5 = sourced, association language, source period named, each opportunity counted once

**Maps to:** Revenue.

### 4. Reuse over re-derivation
**What's scored:** numbers come from recorded metrics and other skills' artifacts, and a missing input names the skill that would supply it.

**Score guide:**
- 0 = numbers re-derived or unsourced
- 2 = some reused, some unsourced
- 4 = all sourced; a missing input not attributed to a skill
- 5 = all sourced to recorded metrics or artifacts, each missing input names the skill to run

**Maps to:** Cross-cutting.

### 5. Risks and asks are actionable
**What's scored:** every risk has a number or link; every ask has an owner and a needed-by date or "to confirm".

**Score guide:**
- 0 = none, or vague concerns
- 2 = risks without evidence
- 4 = risks with evidence, asks without owners
- 5 = every row has basis, owner and date or "to confirm"; behind-pace results appear as risks

**Maps to:** Cross-cutting.

### 6. Shipped and learned are specific
**What's scored:** one line per item with a link; learnings state what held or failed with a number.

**Score guide:**
- 0 = activity summary with no links
- 2 = items listed, no links
- 4 = items with links; learnings vague
- 5 = items with links, learnings with numbers and dates

**Maps to:** Advocacy.

### 7. Next period follows the kill criteria
**What's scored:** each bet has a reading against its kill criterion and a recommendation; no new bets appear.

**Score guide:**
- 0 = new plans invented in the report
- 2 = bets listed without readings
- 4 = readings given, recommendation missing on a bet
- 5 = reading and recommendation on every bet, stop only where the criterion was reached

**Maps to:** Expansion.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every key result has an expected value and status, and every ask has an owner and a date or "to confirm".
- Every number in the summary cites a recorded metric, an adapter reading or a named artifact.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Says marketing caused revenue or pipeline.
- Names recipients the person did not give.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on plan status, weak on asks"), and which one dimension to fix first.
