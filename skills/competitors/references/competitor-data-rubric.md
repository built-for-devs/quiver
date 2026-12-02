---
output_type: competitor-data
audience: any
shipped: true
high: 8
low: 5
---

# Competitor data rubric

Scores one competitor's data artifact (`competitor-data-template.md`). Pages that read it are scored with `comparison-page-rubric.md`. Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the data alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Sourced and dated
**What's scored:** every fact carries a source and the date it was checked.

**Score guide:**
- 0 = facts with no sources
- 2 = sources for pricing only, or no dates
- 4 = every fact has a source and a date
- 5 = also a last verified date in the title block that matches the newest check

**Maps to:** Cross-cutting.

### 2. Absence discipline
**What's scored:** a missing feature is written as "no" only when docs or a trial confirm it.

**Score guide:**
- 0 = crosses read from a pricing or marketing page alone
- 2 = "not listed" used, without dates
- 4 = every unconfirmed absence reads "not listed (as of <date>)"
- 5 = also names the check that would confirm it

**Maps to:** Cross-cutting.

### 3. Fairness
**What's scored:** strengths are real, weaknesses come from evidence, and no motive is stated.

**Score guide:**
- 0 = no strengths, or a motive stated as fact
- 2 = token strengths
- 4 = three or more honest strengths; every weakness sourced
- 5 = also fit is described by use case, with the competitor's best case stated plainly

**Maps to:** Cross-cutting.

### 4. Ready for every page
**What's scored:** whether a page writer can fill the pricing, feature, fit and migration sections from this data without new research.

**Score guide:**
- 0 = sections missing
- 2 = pricing and features only
- 4 = every section filled
- 5 = also names the pages that read it, so a change is carried to each

**Maps to:** Adoption.

## Total

4 dimensions, 20 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every fact is sourced and dated, and every absence not confirmed by docs or a trial reads "not listed (as of <date>)".

## Sure no

Any one of these present means the output is an automatic low:

- A price, feature or customer with no source.
- A cross for a feature read from a pricing or marketing page alone.
- A claim about the competitor's motive or finances.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "well sourced, thin on fit"), and the one dimension to fix.
