---
output_type: vendor-register
audience: any
shipped: true
high: 8
low: 5
---

# Vendor register rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Rows are complete or honestly blank
**What's scored:** every row has the template's fields; unknown fields are blank and listed under gaps.

**Score guide:**
- 0 = rows missing most fields
- 2 = fields present, several filled with guesses
- 4 = fields complete, one blank not listed under gaps
- 5 = every field filled from a stated source or blank and listed under gaps

**Maps to:** Cross-cutting.

### 2. Amounts carry currency and period
**What's scored:** each amount is a number with a currency code and monthly or annual.

**Score guide:**
- 0 = no amounts
- 2 = numbers without currency or period
- 4 = currency and period on most rows
- 5 = currency and period on every row, none converted

**Maps to:** Cross-cutting.

### 3. Review flags are applied
**What's scored:** the review checks run on every non-ended row, with the dates computed from the review date.

**Score guide:**
- 0 = no review
- 2 = renewal dates listed, no notice-by dates
- 4 = notice-by computed, one check skipped
- 5 = all checks run, dates computed, flags with detail

**Maps to:** Cross-cutting.

### 4. Owners and tasks
**What's scored:** every flagged renewal and every ownerless vendor has one open task, with no duplicates.

**Score guide:**
- 0 = no tasks
- 2 = tasks for some flags
- 4 = tasks for all flags, a due date after the notice-by date
- 5 = tasks for all flags, due 14 days before notice-by, none duplicated

**Maps to:** Cross-cutting.

### 5. History is kept
**What's scored:** ended vendors stay as rows; the change log records each change with its source.

**Score guide:**
- 0 = ended vendors deleted
- 2 = ended vendors kept, no change log
- 4 = change log without sources
- 5 = ended rows kept with reasons; every change logged with its source

**Maps to:** Cross-cutting.

## Total

5 dimensions, 25 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every row has either every field or a gap entry for each blank, and every flagged row has a task.
- The register is one artifact, updated in place, with the change log filled.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- An amount, date or owner that nobody supplied.
- A deleted row for an ended vendor.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on rows, weak on notice dates"), and which one dimension to fix first.
