---
output_type: revenue-influence
audience: any
shipped: true
high: 8
low: 5
---

# Revenue influence rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Coverage first
**What's scored:** coverage of source and matched contacts is shown before any total, and totals are withheld below the threshold.

**Score guide:**
- 0 = totals with no coverage
- 2 = coverage stated as one number
- 4 = coverage by source, matched and domain-only; threshold not stated
- 5 = coverage by each, threshold stated, totals withheld when below it

**Maps to:** Cross-cutting.

### 2. Three views kept apart
**What's scored:** first, last and any touch are shown separately and never summed across items.

**Score guide:**
- 0 = one blended number
- 2 = one view only
- 4 = three views; overlap not stated
- 5 = three views, overlap stated under the table, no sums across items

**Maps to:** Acquisition.

### 3. Content tied to records
**What's scored:** items link to Quiver content records; unmatched pages are grouped and labelled.

**Score guide:**
- 0 = URLs only
- 2 = titles without records
- 4 = records for most, unmatched pages unlabelled
- 5 = records for matched items, unmatched pages grouped by path section and labelled

**Maps to:** Discovery.

### 4. Channel table is complete
**What's scored:** every opportunity appears in one row, including "no source recorded".

**Score guide:**
- 0 = no channel view
- 2 = top channels only
- 4 = all channels, unknown source omitted
- 5 = all channels with the unknown row; rows sum to the total

**Maps to:** Acquisition.

### 5. Feedback joined with ship dates
**What's scored:** shipped items are joined to accounts and opportunities open on the ship date, with what happened since.

**Score guide:**
- 0 = no feedback section
- 2 = items listed without accounts
- 4 = accounts and opportunities, ship dates not used
- 5 = accounts matched, only opportunities open on the ship date counted, won, lost and open since shown, association stated

**Maps to:** Advocacy.

### 6. Association language
**What's scored:** wording stays at association; no causal claims.

**Score guide:**
- 0 = "drove" or "generated revenue" used
- 2 = one causal phrase
- 4 = association language, limits section thin
- 5 = association language throughout, a limits section with counts

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Coverage is shown first, the threshold is stated and every table carries its overlap or sum note.
- Every feedback row counts only opportunities open on the ship date.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Sums pipeline or won across content items, or says content or feedback caused a deal.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on content views, weak on coverage"), and which one dimension to fix first.
