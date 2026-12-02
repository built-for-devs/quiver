---
output_type: rfp-answer-bank
audience: any
shipped: true
high: 8
low: 5
---

# RFP answer bank rubric

Scores the answer bank (`rfp-answer-bank-template.md`) when a run creates it or changes it. Each buyer's answers are scored with `rfp-answers-rubric.md`. Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the bank alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Confirmed by an owner
**What's scored:** whether every answer used as a match names the owner who confirmed it and when.

**Score guide:**
- 0 = answers with no owner, used as confirmed
- 2 = owners named, dates missing
- 4 = every confirmed row has owner, confirmed date and review-by date
- 5 = as 4, plus drafts are visibly unconfirmed (no owner, answer marked to supply)

**Maps to:** Cross-cutting.

### 2. Facts that hold
**What's scored:** whether each answer states facts a buyer can rely on.

**Score guide:**
- 0 = marketing claims in place of facts
- 2 = facts with vague scope
- 4 = every answer states the number, certification, date or scope it covers
- 5 = as 4, plus evidence documents named with their dates

**Maps to:** Cross-cutting.

### 3. Traceable changes
**What's scored:** whether every addition or change is in the change log with its confirmation.

**Score guide:**
- 0 = no change log
- 2 = changes listed without who confirmed them
- 4 = every change has date, id, confirmer and origin; rows awaiting confirmation read "not yet" and their entries are drafts; each confirmation is its own "confirmed" row naming the owner
- 5 = as 4, plus retired ids listed so they are never reused

**Maps to:** Cross-cutting.

### 4. Current
**What's scored:** whether stale answers are visible.

**Score guide:**
- 0 = no review-by dates
- 2 = review-by dates, count of past-due rows missing
- 4 = the title block counts rows past review-by
- 5 = as 4, plus each past-due row has a re-confirmation task

**Maps to:** Adoption.

## Total

4 dimensions, 20 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every confirmed row has an owner and dates, and every change is logged with its confirmer, or with "not yet" while awaiting confirmation.

## Sure no

Any one of these present means the output is an automatic low:

- An unconfirmed answer presented as confirmed.
- A changed fact (number, certification, date, scope) used as a match while its change log row reads "not yet" or names no confirmer.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "confirmed, but stale"), and the one dimension to fix.
