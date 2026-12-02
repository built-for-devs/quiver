---
output_type: deal-deck
audience: any
shipped: true
high: 8
low: 5
---

# Deal deck rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Prospect specificity
**What's scored:** whether the deck uses what this account said and holds, each fact sourced.

**Score guide:**
- 0 = the kit deck with the company name swapped in.
- 2 = a few prospect details, some unsourced or inferred.
- 4 = prospect facts drive three or more slides, all sourced; one is paraphrased from their words.
- 5 = "what we heard" in their words, every fact tagged, slides reordered to their stage and objection.

**Maps to:** First Impression.

### 2. Argument
**What's scored:** whether the five-sentence argument holds from what they told us to the ask.

**Score guide:**
- 0 = no argument; a feature sequence.
- 2 = problem and product present, but cost or proof is ours not theirs.
- 4 = all five jobs present; the cost sentence uses our number.
- 5 = all five jobs present in their numbers and words; each slide serves one of them.

**Maps to:** Discovery.

### 3. Proof match
**What's scored:** whether the proof is the closest allowed entry and its distance is stated.

**Score guide:**
- 0 = no proof, or proof not allowed for decks.
- 2 = generic proof unrelated to their stack or size.
- 4 = relevant proof, allowed, distance not stated.
- 5 = nearest allowed proof, distance stated, restricted entries excluded.

**Maps to:** Cross-cutting.

### 4. Fit to stage and ask
**What's scored:** whether slide choice follows the deal stage, and the last slide names one next step with owners and a date.

**Score guide:**
- 0 = no ask.
- 2 = a vague ask ("let's talk further").
- 4 = specific ask with one owner or no date.
- 5 = one ask, two owners, a date, what they provide; slides cut to the meeting length.

**Maps to:** Revenue (AARRR).

### 5. Source discipline
**What's scored:** whether every claim and gap is accounted for and hypotheses are fenced.

**Score guide:**
- 0 = unsourced claims throughout.
- 2 = some sources; hypotheses presented as fact.
- 4 = sources listed; one hypothesis lacks a "do not say as fact" note.
- 5 = sources table complete, hypotheses fenced, gaps have owners and tasks.

**Maps to:** Cross-cutting.

### 6. Speaker notes
**What's scored:** whether the owner can present from the notes and has a question per slide.

**Score guide:**
- 0 = no notes.
- 2 = notes restate the slide.
- 4 = notes add context; some slides lack a question.
- 5 = notes in the owner's voice with a question and the likely reply handled.

**Maps to:** Adoption.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every slide's source tag resolves to a row in section 1 or to a `proofPoints` entry.
- The ask names two owners and a date.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Includes a prospect fact inferred from industry or company size with no source.
- Names another customer where `proofPoints` does not allow the name.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on specificity, weak on the ask"), and which one dimension to fix first.
