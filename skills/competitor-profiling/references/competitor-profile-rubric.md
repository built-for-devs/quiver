---
output_type: competitor-profile
audience: any
shipped: true
high: 8
low: 5
---

# Competitor profile rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the profile alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Observed, inferred, implied
**What's scored:** whether the three layers stay visibly separate, and whether absence is written as "not observed".

**Score guide:**
- 0 = facts, readings and opinions are mixed in the same sentences
- 2 = layers exist but several inferences read as facts, or a gap is written as "they don't have"
- 4 = layers are labelled; gaps say "not observed on [pages], as of [date]"; one inference lacks a label
- 5 = every row carries its layer; confidence is stated where it would change a decision; no motive is claimed

**Maps to:** Cross-cutting.

### 2. Source and date on every claim
**What's scored:** each fact traces to a page, a review source or an SEO pull with a date.

**Score guide:**
- 0 = no sources
- 2 = sources on some sections, no dates
- 4 = sources and dates on nearly every row; stale pages flagged
- 5 = every row has source and date; raw pulls are saved and referenced by research entry id

**Maps to:** Cross-cutting.

### 3. Comparable structure
**What's scored:** same template and same metrics as the other profiles in the set.

**Score guide:**
- 0 = free-form notes
- 2 = template followed but metrics differ across competitors
- 4 = same sections and metrics; one section thinner than its peers
- 5 = a reader can lay the profiles side by side with no translation, and the summary table is complete

**Maps to:** Discovery.

### 4. Honest assessment
**What's scored:** strengths and weaknesses are balanced and evidenced.

**Score guide:**
- 0 = one-sided
- 2 = balanced in tone, thin in evidence
- 4 = every item has a source; one claim leans
- 5 = every item sourced; customer-count and logo claims are checked against traffic and reviews

**Maps to:** First Impression.

### 5. Pricing and product accuracy
**What's scored:** tiers, limits and capabilities as published, with unconfirmed gaps held back from public use.

**Score guide:**
- 0 = pricing missing or guessed
- 2 = tiers listed without limits or date
- 4 = tiers, limits and billing with a date; gaps flagged for verification
- 5 = tiers, limits, billing, date, and each gap marked observed, not observed or confirmed absent, with a task to verify before public use

**Maps to:** Expansion.

### 6. Implications tied to our positioning
**What's scored:** the implications section uses the workspace's positioning and says which statements are hypotheses.

**Score guide:**
- 0 = generic advice
- 2 = names our strengths with no evidence
- 4 = tied to `positioningStatement` and differentiators; most statements cited
- 5 = every statement cited or labelled hypothesis, and each option names an owner or a next test

**Maps to:** Adoption.

### 7. Coverage honesty
**What's scored:** the coverage line names what was not collected and why.

**Score guide:**
- 0 = blank sections or estimated numbers
- 2 = gaps mentioned in passing
- 4 = each gap named with the tool that would fill it
- 5 = gaps named, the base path stated, and what `treg` would add listed

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every pricing row has a date and a source URL, and every gap is marked observed, not observed or confirmed absent.
- All profiles in the set share the same metrics and the landscape table has no empty cell without a "not collected" reason.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- States a competitor's motive that the competitor has not stated publicly.
- Writes "does not have" for a feature on the evidence of absence from a page alone.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on pricing and positioning, thin on customer evidence"), and which one dimension to fix first.
