---
output_type: lead-sheet
audience: any
shipped: true
high: 8
low: 5
---

# Lead sheet rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. ICP and branch fit
**What's scored:** the branch matches the motion, the ICP comes from context with its disqualifiers, and rows match it.

**Score guide:**
- 0 = no ICP, or branches mixed in one sheet.
- 2 = ICP stated but rows drift outside it.
- 4 = ICP and disqualifiers stated; one or two rows borderline without a note.
- 5 = ICP quoted from context, disqualifiers applied, every borderline row explained.

**Maps to:** Discovery.

### 2. Buying signal evidence
**What's scored:** every Hot and Warm row has a named signal with a date and a source URL.

**Score guide:**
- 0 = fit only, no signals.
- 2 = signals named, no dates or URLs.
- 4 = signals with dates; a few URLs missing.
- 5 = every Hot and Warm row has a signal, date and URL, and stale signals are downgraded.

**Maps to:** Acquisition.

### 3. Contact verification
**What's scored:** emails are verified before they enter the sheet, catch-all and failed results are separated, and lookup errors differ from no-match.

**Score guide:**
- 0 = unverified emails in the sheet.
- 2 = verification claimed, status not shown per row.
- 4 = status per row; catch-all handling unstated.
- 5 = status per row, failures in the excluded table, catch-all rule stated, lookup errors distinguished.

**Maps to:** Activation.

### 4. Score honesty
**What's scored:** Hot, Warm, Cold and Skip follow the definitions, and the Hot share is plausible (about a fifth).

**Score guide:**
- 0 = every row Hot.
- 2 = labels given with no rule.
- 4 = labels follow the rule; the ratio is unexplained.
- 5 = labels follow the rule, the ratio is stated, and the Hot rows are checked against the top targets.

**Maps to:** Cross-cutting.

### 5. Sourcing and compliance
**What's scored:** public or licensed sources only, lineage per contact, terms checked, and business context only.

**Score guide:**
- 0 = a prohibited source or no lineage.
- 2 = lineage for some rows.
- 4 = lineage for all rows; terms not stated.
- 5 = lineage, terms checked, prohibited sources named as skipped, personal-distress contexts excluded.

**Maps to:** Cross-cutting.

### 6. Usability for outreach
**What's scored:** the top targets name why to reach each first, and the sheet is complete against the requested count or explains the shortfall.

**Score guide:**
- 0 = a bare list.
- 2 = top targets listed with no reason.
- 4 = reasons given; shortfall unexplained.
- 5 = a reason citing the signal, a stated count against the target, and open questions listed.

**Maps to:** Activation.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every Hot row has a verified contact, a dated signal and a source URL.
- The excluded table lists each removed contact with its reason.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A Hot row with no cited signal, or an email that failed verification in the sheet.
- A contact sourced by bulk scraping LinkedIn or Google Maps.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on signals, weak on verification"), and which one dimension to fix first.
