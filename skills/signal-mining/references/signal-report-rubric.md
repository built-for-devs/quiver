---
output_type: signal-report
audience: any
shipped: true
high: 8
low: 5
---

# Signal report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the report alone, checked against the sources. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Question and repeatability
**What's scored:** whether one answerable question and every source, query and count are stated.

**Score guide:**
- 0 = no question or sources
- 2 = question stated; queries missing
- 4 = sources and queries; counts missing for one source
- 5 = one question; every source with query, found, kept and dropped counts and the reason for any skipped source

**Maps to:** Discovery.

### 2. Author counting
**What's scored:** whether patterns count distinct authors across sources and apply the threshold.

**Score guide:**
- 0 = counts posts or no counts
- 2 = counts authors but patterns below threshold
- 4 = threshold applied; one cluster rests on a single source
- 5 = every pattern has three or more authors on two or more sources; others listed as weak signals

**Maps to:** Cross-cutting.

### 3. Quote integrity
**What's scored:** whether quotes are verbatim, dated, linked and carry no handles.

**Score guide:**
- 0 = paraphrased or unlinked
- 2 = verbatim but missing links
- 4 = verbatim and linked; dates or role missing
- 5 = verbatim, linked, dated, role stated or `unstated`, no handles

**Maps to:** Cross-cutting.

### 4. Bias and limits
**What's scored:** whether each source's skew and the sample's blind spots are stated.

**Score guide:**
- 0 = none stated
- 2 = a generic caveat
- 4 = skew named per source; gaps unnamed
- 5 = skew and gaps named per source, with what the sample cannot tell

**Maps to:** Cross-cutting.

### 5. Pattern value
**What's scored:** whether patterns are jobs and pains in the authors' words with alternatives named.

**Score guide:**
- 0 = topic labels
- 2 = patterns without alternatives or sentiment
- 4 = patterns with sentiment; alternatives partly named
- 5 = patterns as jobs in authors' words, with sentiment and alternatives

**Maps to:** Discovery.

### 6. Restraint on context
**What's scored:** whether the report refuses to change context from public signals and names the confirming research.

**Score guide:**
- 0 = proposes context from signals
- 2 = implies a change without proposing
- 4 = no proposal; confirming research vague
- 5 = no proposal, hypotheses checked, and the confirming research and task named

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every pattern lists three or more distinct authors on two or more sources.
- Every quote has a URL and a date and matches the source word for word.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A handle, email or profile link in the artifact.
- A context change proposed from public signals alone.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on quotes, weak on bias notes"), and which one dimension to fix first.
