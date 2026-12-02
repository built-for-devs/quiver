---
output_type: feedback-trends-report
audience: any
shipped: true
high: 8
low: 5
---

# Feedback trends report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Voices, not mentions
**What's scored:** whether volume is counted as distinct developers, with duplicates across records removed.

**Score guide:**
- 0 = volume is mentions or records only
- 2 = voices counted per record and summed
- 4 = distinct voices per theme, duplicates removed
- 5 = also company bands and new voices, with the base stated

**Maps to:** Cross-cutting.

### 2. Theme quality
**What's scored:** whether themes are problem areas with one owner, each of three or more records with one cause.

**Score guide:**
- 0 = themes are types or modules
- 2 = some themes are problem areas, others catch-alls
- 4 = every theme is a problem area with an owner and a stage
- 5 = themes carry forward from the last report, merges and splits are explained, and unthemed records are counted

**Maps to:** Adoption.

### 3. Movement with numbers
**What's scored:** whether movement labels follow the thresholds and show both counts.

**Score guide:**
- 0 = no comparison
- 2 = labels with no counts
- 4 = labels with both counts per theme
- 5 = labels with counts, small bases stated, and each mover linked to the records that moved it

**Maps to:** Cross-cutting.

### 4. Owner questions
**What's scored:** whether each top theme ends with one question the owner can answer from the evidence.

**Score guide:**
- 0 = recommendations to build
- 2 = questions that are instructions
- 4 = one answerable question per top theme
- 5 = each question points at a split in the evidence (segment, stage, severity) the owner can check

**Maps to:** Adoption.

### 5. Loop health
**What's scored:** whether the report shows the path from record to ticket to shipped fix to reply, with counts and bases.

**Score guide:**
- 0 = absent
- 2 = shares without bases
- 4 = four measures with counts and bases
- 5 = also names the oldest unrouted qualifying record with its date and link

**Maps to:** Advocacy.

### 6. Coverage honesty
**What's scored:** whether unthemed records, missing severities and silent sources are stated.

**Score guide:**
- 0 = absent
- 2 = a total only
- 4 = unthemed and missing-severity counts given
- 5 = also names sources that produced no records and what would add them

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every theme row shows voices, previous voices, a movement label and a weight, and the formula is stated.
- A scheduled run with fewer than five new records and no movement printed only the single silent line.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Ranks themes by mentions.
- Names a developer or a company.
- Tells the product owner what to build or prioritise.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on counting, weak on owner questions"), and which one dimension to fix first.
