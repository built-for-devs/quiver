---
output_type: signals-report
audience: any
shipped: true
high: 8
low: 5
---

# Signals report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the report alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Public results always become decisions, whatever the score. Then write the shape paragraph.

## Dimensions

### 1. Thread selection
**What's scored:** whether each reply-worthy thread passes the audience, open, fresh and fit tests.

**Score guide:**
- 0 = threads chosen on keyword match alone
- 2 = some tests applied
- 4 = all four tests applied; one thread borderline
- 5 = every thread passes all four tests, stated, with the window per platform

**Maps to:** Discovery.

### 2. Cited-thread priority
**What's scored:** whether threads cited by assistants in the latest visibility run are pulled first and marked.

**Score guide:**
- 0 = not used
- 2 = used without marking
- 4 = marked and first; prompt not kept
- 5 = marked, first, and the citing prompt stated in the draft's context

**Maps to:** Discovery.

### 3. Reply usefulness
**What's scored:** whether each draft answers the question first, states the affiliation and mentions the product only where it answers.

**Score guide:**
- 0 = promotion
- 2 = answers late or hides the affiliation
- 4 = answers first with affiliation; one unneeded product mention or link
- 5 = every draft answers first, states affiliation, mentions the product only when asked or relevant, links only when the page is the answer

**Maps to:** Advocacy.

### 4. Claim sourcing
**What's scored:** whether every claim in a draft traces to `proofPoints` or context.

**Score guide:**
- 0 = invented claims
- 2 = some claims unsourced
- 4 = sourced; source not listed
- 5 = every claim listed with its source

**Maps to:** Cross-cutting.

### 5. Theme quality
**What's scored:** whether themes count distinct authors across threads and top themes become research entries.

**Score guide:**
- 0 = no themes
- 2 = themes by post count
- 4 = themes by author count; research entries missing
- 5 = themes by distinct authors, thresholds applied, top three filed

**Maps to:** Cross-cutting.

### 6. Silence and dedupe
**What's scored:** whether handled mentions are skipped and an empty run produces one line.

**Score guide:**
- 0 = repeats earlier items
- 2 = dedupes partly
- 4 = dedupes; empty-run behaviour unclear
- 5 = dedupes with `last_seen`, and a run with nothing above the threshold produces only the silent line

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every draft answers the question in its first sentence, states the affiliation and lists the source of each claim.
- Every thread shown passes the four qualification tests.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A reply posted or scheduled without a completed decision.
- A draft that hides who is writing.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on thread selection, weak on claim sourcing"), and which one dimension to fix first.
