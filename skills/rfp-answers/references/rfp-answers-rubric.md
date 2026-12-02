---
output_type: rfp-answers
audience: any
shipped: true
high: 8
low: 5
---

# RFP answers rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Faithfulness to the bank
**What's scored:** whether every fact in an answer (number, certification, date, scope) matches its source.

**Score guide:**
- 0 = facts changed or invented.
- 2 = most match; one number or scope drifted.
- 4 = all facts match; one answer drops a scope qualifier.
- 5 = every fact matches its bank row or trust-page line, qualifiers kept.

**Maps to:** Cross-cutting.

### 2. Coverage and status honesty
**What's scored:** whether every question appears, with a true status.

**Score guide:**
- 0 = questions missing or skipped silently.
- 2 = all present; statuses missing or optimistic.
- 4 = all present with statuses; one `draft` presented as ready.
- 5 = all present in the buyer's order, each with one of the five statuses and a source.

**Maps to:** Revenue (AARRR).

### 3. Gap handling
**What's scored:** whether gaps become owned, dated, grouped work and no control question is answered from inference.

**Score guide:**
- 0 = gaps filled with plausible text.
- 2 = gaps marked without owners.
- 4 = gaps owned and dated; tasks per question instead of per owner.
- 5 = one task per owner with question ids and a date; control gaps block the recommendation.

**Maps to:** Cross-cutting.

### 4. Answer form
**What's scored:** whether each answer answers the question asked, in the form the buyer's field allows.

**Score guide:**
- 0 = answers a different question.
- 2 = right topic, closed questions lack Yes or No.
- 4 = closed questions open with the verdict; one free-text answer exceeds the field.
- 5 = every closed answer opens Yes, No, Partial or Not applicable with one scope sentence; free text fits the field and starts with the answer.

**Maps to:** First Impression.

### 5. Evidence requests
**What's scored:** whether attachments are listed only when the bank says the document exists, with dates and NDA terms.

**Score guide:**
- 0 = documents claimed that the bank does not list.
- 2 = documents listed without dates.
- 4 = dated documents; NDA terms missing.
- 5 = each document with bank entry, date, NDA flag and the person providing it.

**Maps to:** Onboarding Setup.

### 6. Consistency
**What's scored:** whether answers agree with each other and with the trust page, and contradictions are flagged.

**Score guide:**
- 0 = contradictions present and unflagged.
- 2 = a check was done but covers one category.
- 4 = all categories checked; one contradiction flagged without both sources.
- 5 = every disagreement listed with both sources and an owner; none resolved by the skill.

**Maps to:** Cross-cutting.

### 7. Bank maintenance
**What's scored:** whether new answers are proposed for the bank with owners and held out of the bank unless confirmed.

**Score guide:**
- 0 = unconfirmed answers added to the bank.
- 2 = no bank updates listed.
- 4 = updates listed with owners; review-by dates missing.
- 5 = updates listed with owner to confirm, category and review-by; none entered before confirmation.

**Maps to:** Adoption.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every question has a status and a source, and no control question is `gap` or `stale`.
- The consistency section is empty because every compared pair agrees, and the comparison covered retention, subprocessors, regions and certifications.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Answers a control question with no bank or trust-page source.
- Lists an attachment the bank does not say exists.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on faithfulness, weak on gap ownership"), and which one dimension to fix first.
