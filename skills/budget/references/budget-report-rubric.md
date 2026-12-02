---
output_type: budget-report
audience: any
shipped: true
high: 8
low: 5
---

# Budget report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Every amount has a source
**What's scored:** each amount is labelled register, pasted or model spend, and none is estimated.

**Score guide:**
- 0 = amounts with no source
- 2 = some sources labelled
- 4 = all labelled, one estimated or unlabelled line
- 5 = all labelled; vendors with no amount shown as such, never as zero

**Maps to:** Cross-cutting.

### 2. Plan against actual follows the pacing rule
**What's scored:** variance by category with pace computed from days elapsed, and "lumpy" used where spend is one-off.

**Score guide:**
- 0 = no plan comparison
- 2 = percent spent only
- 4 = pace computed, committed spend missing
- 5 = actual, committed, difference, percent and pace on every row, with lumpy categories marked

**Maps to:** Cross-cutting.

### 3. Vendors tie to categories and channels
**What's scored:** each vendor row has a category, a channel where one applies, an owner and a status.

**Score guide:**
- 0 = no vendor rows
- 2 = vendors without categories
- 4 = categories and owners, channels missing on some
- 5 = every row complete, unassigned lines listed

**Maps to:** Cross-cutting.

### 4. Renewals are actionable
**What's scored:** renewals within 90 days with notice-by dates, flags, owners and tasks.

**Score guide:**
- 0 = no renewals section
- 2 = renewal dates without notice dates
- 4 = notice-by dates, a flagged row with no task
- 5 = notice-by dates, flags, owners, and a task for each flagged row, none duplicated

**Maps to:** Expansion.

### 5. Gaps are named
**What's scored:** missing amounts, unassigned lines and other-currency lines are listed with what would fill them.

**Score guide:**
- 0 = totals presented as complete with gaps present
- 2 = gaps mentioned in prose
- 4 = gaps listed, no fix named
- 5 = gaps listed, each with the fix

**Maps to:** Cross-cutting.

## Total

5 dimensions, 25 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every amount has a source and every category row has a pace or "lumpy".
- Every renewal inside 90 days has a notice-by date and an open task.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Counts a vendor with no recorded amount as zero.
- Converts a currency with a rate that was not supplied.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on sources, weak on renewals"), and which one dimension to fix first.
