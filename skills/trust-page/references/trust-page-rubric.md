---
output_type: trust-page
audience: any
shipped: true
high: 8
low: 5
---

# Trust page rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Truth and traceability
**What's scored:** whether every claim on the page maps to a confirmed fact with a source and an owner.

**Score guide:**
- 0 = claims with no register row.
- 2 = a register exists; several claims lack an owner or source.
- 4 = every claim has a row; one confirmation date is missing.
- 5 = every claim maps to a `confirmed` or `absent` row with source, owner, date and review-by.

**Maps to:** Cross-cutting.

### 2. Precision of wording
**What's scored:** whether claims carry scope, date and number, and no word overstates the fact.

**Score guide:**
- 0 = "compliant", "secure", "industry-standard" with no scope.
- 2 = some scopes; one claim overstates.
- 4 = scope and date on certifications; one frequency or time target is vague.
- 5 = every claim has scope, date or number, and each word (attested, aligned, held) matches the fact.

**Maps to:** Cross-cutting.

### 3. Reviewer coverage
**What's scored:** whether the sections a security reviewer needs are present when confirmed facts exist, in the order they decide on.

**Score guide:**
- 0 = marketing page with no reviewer sections.
- 2 = some sections; certifications and data location buried.
- 4 = most sections, right order; subprocessors or incident notice missing though confirmed.
- 5 = every section with confirmed facts present, deciding facts first.

**Maps to:** First Impression.

### 4. Gap honesty
**What's scored:** whether missing facts are listed as owned work and no section is padded.

**Score guide:**
- 0 = generic text fills gaps.
- 2 = gaps noted without owners.
- 4 = gaps with owners; placeholder text on the page.
- 5 = gaps in a table with owner, due date and task; missing sections omitted from the page.

**Maps to:** Cross-cutting.

### 5. Public and on-request split
**What's scored:** whether the page says what is public, what needs an NDA, and how to ask.

**Score guide:**
- 0 = no mention of documents.
- 2 = documents named, no terms or contact.
- 4 = terms and contact; one document listed that the owner has not confirmed.
- 5 = each document with terms and contact, only confirmed ones, response time stated.

**Maps to:** Onboarding Setup.

### 6. Consistency with the bank
**What's scored:** whether the page agrees with the answer bank and differences are flagged.

**Score guide:**
- 0 = not compared.
- 2 = compared once, differences unlisted.
- 4 = differences listed; owner to decide missing.
- 5 = every difference listed with both values and an owner, or the section is empty because all agree.

**Maps to:** Cross-cutting.

### 7. Readability for a reviewer
**What's scored:** whether a reviewer finds a fact in seconds.

**Score guide:**
- 0 = long prose.
- 2 = headings, but facts buried in paragraphs.
- 4 = at-a-glance table and scannable sections; some paragraphs run long.
- 5 = at-a-glance table, one fact per sentence, headings that match reviewer questions.

**Maps to:** Discovery.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every sentence on the page maps to a `confirmed` or `absent` register row and both owners are named as signers.
- The at-a-glance table and the register agree line for line, and the bank comparison is empty or fully listed.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- States a certification, audit or control that no register row confirms.
- Uses "compliant" for a standard the company has not been audited against.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on traceability, weak on the on-request terms"), and which one dimension to fix first.
