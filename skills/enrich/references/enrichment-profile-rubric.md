---
output_type: enrichment-profile
audience: any
shipped: true
high: 8
low: 5
---

# Enrichment profile rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Source discipline
**What's scored:** every value has a public source, a date and a URL.

**Score guide:**
- 0 = Values with no source.
- 2 = Sources for some fields.
- 4 = Every field sourced; dates or URLs missing for a few.
- 5 = Every field has a public URL, a read date and a confidence label.

**Maps to:** Cross-cutting.

### 2. Accuracy and confidence
**What's scored:** labels that match the evidence, and inferences marked as inferences.

**Score guide:**
- 0 = Guesses stated as fact.
- 2 = Labels present but wrong for some fields.
- 4 = Labels right; an inference without its stated reason.
- 5 = Confirmed means two sources or first-party, single-source fields say so, every inference states its basis.

**Maps to:** Cross-cutting.

### 3. Fit read
**What's scored:** the match to the audience entry.

**Score guide:**
- 0 = No fit read, or fit as a verdict on the person.
- 2 = Fit given without reasons.
- 4 = Fit and reasons; a field used in the reasons has no source.
- 5 = Fit follows the rule table, reasons name the matching fields with sources, unknown is used when fewer than two fields are sourced.

**Maps to:** Discovery.

### 4. Gaps
**What's scored:** honesty about what is not known.

**Score guide:**
- 0 = Gaps filled with plausible values.
- 2 = Gaps left blank without reason.
- 4 = Gaps with reasons; no note of what would fill them.
- 5 = Every empty field has a reason and what would fill it, including where Treg would add data.

**Maps to:** Cross-cutting.

### 5. Exclusions and handling
**What's scored:** collection limited to the field list, with stated retention.

**Score guide:**
- 0 = Personal or private data collected.
- 2 = Extra fields beyond the list.
- 4 = Field list respected; retention missing.
- 5 = Only listed fields, no private sources, retention stated by the person, paid calls within the cap.

**Maps to:** Cross-cutting.

### 6. Usability for the next skill
**What's scored:** consistent columns the next skill can read.

**Score guide:**
- 0 = Prose profiles.
- 2 = Tables with inconsistent columns.
- 4 = Consistent columns; contact ids missing or unstable.
- 5 = Stable contact ids, the template's columns in order, fit as one of four values.

**Maps to:** First Impression.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every populated cell links to a public source in section 3, and every empty cell appears in section 5.
- Fit uses only the four values and each reason cites a sourced field.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Includes a field from the never-collected list.
- Draws on a private page, a login-gated page or a scraped LinkedIn profile.
- Runs paid lookups with no per-run cap set.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on sources, weak on gaps"), and which one dimension to fix first.
