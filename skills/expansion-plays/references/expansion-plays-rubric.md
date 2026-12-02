---
output_type: expansion-plays
audience: any
shipped: true
high: 8
low: 5
---

# Expansion plays rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence of readiness
**What's scored:** whether each ready account's signals carry value, period and source.

**Score guide:**
- 0 = "high usage" with no numbers.
- 2 = numbers without periods or sources.
- 4 = numbers, periods and sources; one signal lacks its comparison period.
- 5 = every signal with value, period, prior-period comparison and source, and the threshold rule applied as stated.

**Maps to:** Expansion.

### 2. Play fit
**What's scored:** whether the play follows the strongest signal and the nearest alternative is explained.

**Score guide:**
- 0 = one generic upsell for every account.
- 2 = plays named without a link to the signal.
- 4 = play follows the signal; no note on the alternative.
- 5 = play follows the strongest signal, the close alternative is named with the reason it lost.

**Maps to:** Expansion.

### 3. Account context
**What's scored:** whether owner, champion, plan, renewal and recent contact are present and right.

**Score guide:**
- 0 = account names only.
- 2 = owner and plan, no champion or renewal.
- 4 = owner, champion, plan, renewal; recent contact not noted.
- 5 = all of the above plus the last contact note and any open deal check.

**Maps to:** Adoption.

### 4. Draft quality
**What's scored:** whether the note is short, in voice, built on one signal and asks one easy question without pressure.

**Score guide:**
- 0 = pushy or generic.
- 2 = long, lists several signals.
- 4 = under 120 words, one signal; the ask is vague.
- 5 = under 120 words, the champion's terms, one specific next step, one easy question, no pressure, no unauthorized offer.

**Maps to:** Expansion.

### 5. Exclusions and dedupe
**What's scored:** whether onboarding, open-deal, quiet, already-raised and do-not-contact accounts are excluded with reasons.

**Score guide:**
- 0 = none applied.
- 2 = some applied, none listed.
- 4 = all applied; reasons for some missing.
- 5 = all applied and listed with signals and reasons, `last_seen` honored.

**Maps to:** Cross-cutting.

### 6. Prioritization and honesty about data
**What's scored:** whether the list is ranked, capped, and the coverage line states what was missing.

**Score guide:**
- 0 = unranked list; missing data unmentioned.
- 2 = ranked without a rule.
- 4 = ranked by the stated rule; coverage partial.
- 5 = ranked by signals, consumption and renewal, capped with an "also ready" table, coverage names skipped accounts and uncomputed signals.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Each listed account meets the stated threshold with figures that can be re-run from the cited sources.
- The silent rule was applied: no account met the threshold and the output is the one-line statement.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Lists an account that is in onboarding, has an open deal or is flagged do-not-contact.
- A draft includes a discount or claim the person did not authorize.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on evidence, weak on the draft's ask"), and which one dimension to fix first.
