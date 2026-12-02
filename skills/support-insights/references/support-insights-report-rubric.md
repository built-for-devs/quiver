---
output_type: support-insights-report
audience: any
shipped: true
high: 8
low: 5
---

# Support insights report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Read from the tickets
**What's scored:** whether the counts, medians and categories come from the support tool, with the sample method stated.

**Score guide:**
- 0 = figures with no stated source or base
- 2 = counts present, sampling not described, missing fields estimated
- 4 = counts with bases; sample method stated; missing fields marked not available
- 5 = also every security or incident ticket read, and categories reconciled with the tool's own tags

**Maps to:** Cross-cutting.

### 2. Tier design from data
**What's scored:** whether each tier's scope, owner, entry and handoff rules follow from the observed resolution data, and each target sits beside its observed median.

**Score guide:**
- 0 = tiers described with no data
- 2 = tiers with targets that have no observed basis
- 4 = every target beside its observed median and its base; small bases flagged
- 5 = also compares with existing tiers, marks each difference, and names owners

**Maps to:** Adoption.

### 3. Feedback extraction
**What's scored:** whether tickets became feedback records in the shared shape, matched before created, with no personal data.

**Score guide:**
- 0 = none, or ticket text copied in
- 2 = records created without matching, or with personal data
- 4 = problem first, ask separate, distinct voices, matched, no personal data
- 5 = also the count that meets the routing test is stated and no route decision was raised

**Maps to:** Adoption.

### 4. Deflection test
**What's scored:** whether candidates meet the volume, stable-answer and not-account-specific tests, and the fix is the right kind for the docs state.

**Score guide:**
- 0 = topics listed with no test
- 2 = volume only
- 4 = all three tests applied and the kind of fix matches the docs check
- 5 = also the ten replies were read, the docs presence is checked, and earlier fixes are compared with counts

**Maps to:** First Value.

### 5. Honest sizing
**What's scored:** whether the ceiling is shown with its base and not presented as a forecast.

**Score guide:**
- 0 = an invented deflection rate or savings figure
- 2 = ceilings without bases
- 4 = ceiling with base for every candidate
- 5 = ceilings with bases, plus observed before and after counts from earlier fixes cited where they exist

**Maps to:** Cross-cutting.

### 6. Actionable tasks
**What's scored:** whether each candidate becomes a task with an owner, a dated output and the cluster size, behind one decision.

**Score guide:**
- 0 = no tasks
- 2 = tasks without owners or dates
- 4 = owner, output and date on each; one decision raised
- 5 = tasks match the table row for row, and nothing is created before the yes

**Maps to:** Expansion.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every proposed target has an observed median and base beside it, and every candidate has its three tests, a kind of fix, an owner and a ceiling with base.
- Every ticket-derived record has no personal data and a ticket id as its source.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Reproduces an email address, name, account id or credential from a ticket.
- Gives a deflection rate or savings figure that no workspace history supports.
- Created tasks or tagged tickets before a decision answered yes.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on tiers, weak on deflection tests"), and which one dimension to fix first.
