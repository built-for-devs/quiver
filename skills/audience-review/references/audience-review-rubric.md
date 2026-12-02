---
output_type: audience-review
audience: any
shipped: true
high: 8
low: 5
---

# Audience review rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the review alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Data coverage
**What's scored:** whether sources, sample sizes, fill rates and missing adapters are stated.

**Score guide:**
- 0 = no sources stated
- 2 = sources named, no sample sizes
- 4 = sizes and fill rates; missing adapters unnamed
- 5 = sizes, fill rates, period and what each missing adapter would add

**Maps to:** Cross-cutting.

### 2. Claim testing
**What's scored:** whether each audience claim is tested with an observed share, n and a verdict by the stated thresholds.

**Score guide:**
- 0 = opinions with no numbers
- 2 = numbers for some claims
- 4 = every claim has a share and n; one verdict misapplied
- 5 = every claim has share, n, source and the correct verdict, thin samples marked

**Maps to:** Adoption.

### 3. Unlisted users
**What's scored:** whether users matching no audience are grouped and sized.

**Score guide:**
- 0 = not examined
- 2 = mentioned without numbers
- 4 = groups sized; no attributes
- 5 = groups with attributes, share, n and research support

**Maps to:** Expansion.

### 4. Follower versus user
**What's scored:** whether the follower view is kept apart from the user view and compared with a number.

**Score guide:**
- 0 = followers treated as users
- 2 = followers mentioned without data
- 4 = follower data shown; no overlap figure
- 5 = follower data with sample size and overlap, or a clear statement that Treg is missing and what it adds

**Maps to:** Discovery.

### 5. Proposal discipline
**What's scored:** whether proposals come from drifted or wrong claims on samples of 30 or more, complete and cited, and do not repeat context.

**Score guide:**
- 0 = proposals from thin or no data
- 2 = proposals with evidence but incomplete values
- 4 = complete and cited; one repeats existing text
- 5 = complete, cited, non-duplicating, each tied to its triggering verdict

**Maps to:** Cross-cutting.

### 6. Research link
**What's scored:** whether research entries and hypotheses are tied to the numbers.

**Score guide:**
- 0 = none
- 2 = research mentioned without links
- 4 = linked; hypotheses not checked
- 5 = linked, with hypotheses and learnings confirmed or broken

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every proposed revision names its sample size (30 or more) and the verdict that triggered it.
- Every claim row shows share, n and source.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A revision proposed from a sample under 30.
- Follower counts presented as user counts.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on claim testing, weak on follower comparison"), and which one dimension to fix first.
