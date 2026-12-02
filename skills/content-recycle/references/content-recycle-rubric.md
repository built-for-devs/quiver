---
output_type: content-recycle
audience: any
shipped: true
high: 8
low: 5
---

# Content recycle rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from one redraft and its batch row. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Candidate choice
**What's scored:** the source post was chosen on measured performance and evergreen content, shown in the candidates table.

**Score guide:**
- 0 = no reason given
- 2 = chosen on "popular", with no metric
- 4 = a metric and an evergreen check; a part of the candidate score missing
- 5 = every part of the candidate score filled from records and the total clears the threshold

**Maps to:** Retention.

### 2. Format fit
**What's scored:** the new format follows its shape and suits where the audience reads.

**Score guide:**
- 0 = the source text pasted or truncated
- 2 = the right length, the wrong shape (a thread that reads as paragraphs)
- 4 = the right shape; the format only partly suits the audience entry
- 5 = native to the format and the audience entry names that format or channel

**Maps to:** Discovery.

### 3. Something new
**What's scored:** the piece carries one thing the source did not, named in the batch.

**Score guide:**
- 0 = a copy of the source
- 2 = reordered; nothing added
- 4 = a new angle; the "what is new" cell is vague
- 5 = a concrete addition (a procedure, a sharper claim, a demonstration) that the "what is new" cell names

**Maps to:** Acquisition.

### 4. Freshness
**What's scored:** claims, versions and dates are current and checked.

**Score guide:**
- 0 = a stale claim in the redraft
- 2 = no freshness check shown
- 4 = checked; one check relies on memory
- 5 = every claim checked against a record, with the check source named

**Maps to:** Cross-cutting.

### 5. Claims and traceability
**What's scored:** every claim traces to the source post's evidence or `proofPoints`; the source is linked once.

**Score guide:**
- 0 = an invented claim
- 2 = a claim the source does not make
- 4 = all claims in the source; link missing or doubled
- 5 = all claims in the source's evidence, one link to it

**Maps to:** Cross-cutting.

### 6. Voice and vocabulary
**What's scored:** `brandVoice`, `wordsToUse`, `customerLanguage`; no `wordsToAvoid`.

**Score guide:**
- 0 = a banned word
- 2 = voice drifts from the source's
- 4 = consistent; a generic phrase or two
- 5 = reads as written by the same team for this format

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The candidate score is 8 or more, every claim has a freshness check row, and the "what is new" cell names a concrete addition.
- Every claim in the redraft appears in the source post's evidence table.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Contains a claim that the freshness check marked no longer true.
- Is a copy or truncation of the source post.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "good picks, but the redrafts add nothing new"), and which one dimension to fix first.
