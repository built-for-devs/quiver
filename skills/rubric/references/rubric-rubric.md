---
output_type: rubric
audience: any
shipped: true
high: 8
low: 5
---

# Rubric rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the rubric alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Dimensions trace to the job
**What's scored:** whether each dimension comes from the skill's method or the person's interview answers, and judges the output's job rather than general taste.

**Score guide:**
- 0 = Dimensions are generic writing traits ("clarity", "engagement") with no link to the output type.
- 2 = Half the dimensions trace to the method; the rest are generic.
- 4 = Every dimension traces to the method or an interview answer; one overlaps another.
- 5 = Every dimension traces to a named method step or answer, and no two judge the same property.

**Maps to:** Cross-cutting.

### 2. Score guide concreteness
**What's scored:** whether the 0, 2, 4 and 5 levels describe what a reader sees in the output.

**Score guide:**
- 0 = Levels use only adjectives ("poor", "good", "excellent").
- 2 = Some levels describe the output; others rely on adjectives.
- 4 = Every level describes the output; one pair of adjacent levels is hard to tell apart.
- 5 = Two scorers given the same output would pick the same level on every dimension.

**Maps to:** Cross-cutting.

### 3. Scorable from the output alone
**What's scored:** whether every dimension and line can be judged without information outside the output (results, intent, the author's effort).

**Score guide:**
- 0 = Two or more dimensions judge outcomes ("drove signups") or intent.
- 2 = One dimension needs outside information.
- 4 = All dimensions are scorable from the output; one sure-yes line needs a lookup.
- 5 = Every dimension and every line is checkable in the output.

**Maps to:** Cross-cutting.

### 4. Lines are checkable
**What's scored:** whether Sure yes and Sure no are present or absent properties, with the two standard sure-no lines kept.

**Score guide:**
- 0 = Sure no is missing one of the two standard lines, or the sections are absent.
- 2 = Lines are present but read as dimensions with degrees ("mostly on voice").
- 4 = Lines are binary and checkable; one is vague about what counts.
- 5 = Two to four sure-yes and three to four sure-no lines, each a yes-or-no check, standard lines intact.

**Maps to:** Cross-cutting.

### 5. Journey mapping
**What's scored:** whether Maps to ties dimensions to the stage the output serves.

**Score guide:**
- 0 = Maps to is missing on most dimensions.
- 2 = Every dimension is Cross-cutting.
- 4 = At least half map to a journey or AARRR stage; one mapping is a stretch.
- 5 = At least half map to the stage the output serves, and each mapping is the one a reader would choose.

**Maps to:** Cross-cutting.

### 6. Format fidelity
**What's scored:** whether the file matches the rubric format scorers parse.

**Score guide:**
- 0 = Frontmatter keys missing or renamed, or the 0/2/4/5 levels replaced.
- 2 = Format intact except one section out of order or missing (Total or Shape).
- 4 = Format intact; four to eight dimensions; one dimension missing a part.
- 5 = Exact format: frontmatter `output_type`, `audience`, `shipped`, `high`, `low`; every section in order; every dimension complete.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every score-guide level on every dimension names an observable feature of the output (a command, a number, a position in the text).
- Every dimension's What's scored names the method step or interview answer it came from.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Drops either standard sure-no line.
- Has fewer than four or more than eight dimensions.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "dimensions trace to the method, score guides lean on adjectives"), and which one dimension to fix first. Concreteness of the score guide usually comes first, because every score depends on it.
