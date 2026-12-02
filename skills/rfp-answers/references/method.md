# Method detail

Loaded when a step in `SKILL.md` needs the working rules.

## The answer bank

A markdown table in one artifact tagged `rfp-answer-bank`, output type `rfp-answer-bank`, following `rfp-answer-bank-template.md`. One row per answer.

| Column | Holds |
|---|---|
| id | `AB-<number>`, never reused |
| Question | the question as buyers phrase it, one canonical wording |
| Answer | the approved text |
| Category | security, privacy, legal, engineering, finance, product, company |
| Confirmed by | the owner's name |
| Confirmed on | date |
| Review by | date, default 180 days after confirmation |
| Evidence | document name and date, or `none` |

A row without `Confirmed by` is a `draft` and is never used as a `match`.

## Status definitions

| Status | Meaning | Answer cell |
|---|---|---|
| ready | `match`, confirmed, in date | the bank answer, adapted in form only |
| draft | adapted from a `partial` match or from the trust page; needs an owner read | the draft, marked |
| stale | `match` but past its review-by date | the old answer, marked, with the owner to re-confirm |
| gap | no bank answer, no supporting source | `[owner to supply]` |
| not applicable | out of scope for this product | one sentence of reason |

## Answer forms

- **Closed.** `Yes.`, `No.`, `Partial.` or `Not applicable.`, then one sentence of scope. "Yes. Data at rest is encrypted with AES-256 in all production datastores."
- **Free text.** Use the buyer's field length. Start with the answer, then the scope, then the evidence name. No marketing adjectives.
- **Evidence request.** "Attached: SOC 2 Type II report, period ending 30 June 2026, under NDA." Only when the bank says the document exists and gives its date.
- **Pricing.** Not answered here. Mark `see proposal` and point to `artemis:proposal`.

## Matching on meaning

Two questions match when a correct answer to one is a correct answer to the other. "Do you encrypt customer data at rest?" and "Describe encryption for stored data" match. "Do you encrypt data in transit?" does not match either. When a bank answer covers only part of a question (it states at-rest encryption and the question asks at rest and in transit), the status is `partial` and the missing part is a gap.

## Grouping gap tasks

One task per owner. The title names the buyer and the count, the body lists the question ids and the due date. Example: `Supply 6 security answers for Dunmore Health RFP by 4 Dec (Q14, Q15, Q22, Q41, Q47, Q58)`. The skill never creates one task per question.

## Contradiction check

Compare, for each category, the numbers and named things in the answers: retention periods, subprocessor counts, region names, certification names and dates, backup frequency, incident-notice hours. List each pair that disagrees with the two answer ids and the trust page line, if any. The skill does not pick one.

## Worked example, one row

Question Q22 (Dunmore): "How long are customer backups retained?"

- Bank match: AB-31, "Backups are retained 35 days." Confirmed by Ines Duarte, 2026-08-12, review by 2027-02-08. Status: ready.
- Answer cell: "35 days."
- Consistency: the trust page says 30 days. Flag for Ines Duarte; do not change either.
