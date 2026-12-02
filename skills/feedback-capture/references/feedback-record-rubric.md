---
output_type: feedback-record
audience: any
shipped: true
high: 8
low: 5
---

# Feedback record rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Problem, not solution
**What's scored:** whether the title and Problem state what stops the developer, and the proposed fix is kept in the Ask field.

**Score guide:**
- 0 = the record states only a requested feature
- 2 = the problem is implied by the ask
- 4 = the problem is stated in terms of the job and the blocker; the ask is separate
- 5 = the problem is stated in the audience's words, with what happens as a result, and the ask is quoted separately

**Maps to:** Adoption.

### 2. Distinct voices
**What's scored:** whether the count is of distinct developers, merged with matching records, with segment for each voice.

**Score guide:**
- 0 = no count, or mentions counted
- 2 = a count with duplicates or no segment
- 4 = distinct voices, each with role, band, stack, audience and source
- 5 = also marks independent hits versus forwarded ones, and lists the records it merged

**Maps to:** Cross-cutting.

### 3. Evidence and source
**What's scored:** whether quotes are short, linked, honest about being from notes, and within the credit permission.

**Score guide:**
- 0 = no source, or a quote the credit flag forbids
- 2 = source present, quote unmarked or over 40 words
- 4 = each quote linked, within length and permission
- 5 = also the workaround stated and the first and last seen dates present

**Maps to:** Cross-cutting.

### 4. Type and severity
**What's scored:** whether type and severity follow the scales and come from the developer's behaviour.

**Score guide:**
- 0 = absent
- 2 = present with the wrong type for the route (a docs gap marked as a bug)
- 4 = both correct per the scale
- 5 = both correct, and the basis for severity is named (what the developer did)

**Maps to:** First Value.

### 5. Routing test applied
**What's scored:** whether the routing table is filled, and whether a decision was raised only for a record that met a test.

**Score guide:**
- 0 = no routing, or a decision raised for a singleton
- 2 = tests listed without a basis
- 4 = tests with a basis; route stated
- 5 = tests with a basis, the route's id given, and docs and pricing items sent as owned tasks

**Maps to:** Adoption.

### 6. Privacy
**What's scored:** whether the record is free of emails, personal names without credit and account identifiers.

**Score guide:**
- 0 = an email, phone number or account id present
- 2 = a name present where credit is not ok
- 4 = no personal data; one band is too specific
- 5 = no personal data, bands and roles only, credit recorded per voice

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The record states the problem separately from the ask, lists two or more distinct voices with sources, and meets a routing test with a basis.
- A singleton record has no decision raised and is saved with `status: new` in its `product_note` line.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Contains an email address, phone number or account identifier.
- Quotes a voice marked `credit: no`.
- Raises a route decision for a record that met none of the three tests.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on problem statement, weak on voices"), and which one dimension to fix first.
