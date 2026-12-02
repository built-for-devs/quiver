---
output_type: messaging-doc
audience: any
shipped: true
high: 8
low: 5
---

# Messaging doc rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Fidelity to the locked positioning
**What's scored:** whether the core message, pillars and ladders follow from the quoted positioning statement, with no claim the position does not support.

**Score guide:**
- 0 = positioning not quoted, or the doc contradicts it
- 2 = positioning quoted; several pillars or claims have no basis in it
- 4 = every pillar traces to the position; one claim goes slightly beyond it
- 5 = every pillar and ladder traces to an attribute in the position; the core message differs from the internal statement and still promises the same outcome

**Maps to:** First Impression.

### 2. Pillar quality
**What's scored:** whether pillars are outcomes, distinct, provable, tied to the audience's job, and checked against what competitors say.

**Score guide:**
- 0 = pillars are feature names, or more than four
- 2 = outcomes stated, but overlapping, or without proof, or competitor overlap not checked
- 4 = three or four distinct outcome pillars with proof; competitor overlap noted
- 5 = distinct pillars, each with proof and the audience's words for why it matters; shared pillars tightened or moved to table stakes; fewer pillars shipped when fewer are provable

**Maps to:** Discovery.

### 3. Value ladders
**What's scored:** whether each pillar has feature, benefit and value rungs in the audience's terms, and the rungs do not restate each other.

**Score guide:**
- 0 = no ladders
- 2 = ladders exist, but benefits restate the features or values are generic
- 4 = rungs are distinct and specific; one or two values lack a named beneficiary
- 5 = every rung is one sentence, features use real names, benefits come from quotes, values name who sees the change

**Maps to:** First Value.

### 4. Claim control
**What's scored:** whether every claim has a proof entry and a permitted use, and unproven claims are listed in "what we do not say".

**Score guide:**
- 0 = no proof map
- 2 = proof cited for some claims; unproven claims appear in the pillars
- 4 = every claim marked proven or needs proof; unproven claims kept out of the four-length message
- 5 = every proven claim carries a link and its allowed uses; unproven claims listed with the evidence that would change that; no new claim appears in a longer version of the message

**Maps to:** Cross-cutting.

### 5. Objections and vocabulary
**What's scored:** whether objection answers use proof and name who raises them, and whether the vocabulary comes from the audience's words and proposes only additions.

**Score guide:**
- 0 = neither section present
- 2 = objections listed without answers or proof; vocabulary from company wording
- 4 = answers with proof for most objections; vocabulary sourced from quotes with minor repeats of existing items
- 5 = every objection has a two-sentence answer, proof and the role raising it; every vocabulary row has a source; proposals contain no item already in context

**Maps to:** Adoption.

### 6. Usability and proposal
**What's scored:** whether a writer can use the doc without asking questions, with four message lengths consistent with the core message and a context proposal written as final values.

**Score guide:**
- 0 = no lengths, no proposal
- 2 = lengths present but inconsistent, or the proposal lists fields without values
- 4 = lengths consistent; proposal has values, with one field described and not written
- 5 = four lengths consistent with the core message; context proposal written in full with evidence per field; the decision can be answered from section 10 alone

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every pillar has a `proofPoints` entry or research entry linked, and the four-length message uses only claims marked proven.
- The proposal in section 10 lists only additions, with an evidence link per field, and the quoted positioning matches `positioningStatement` word for word.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Positioning is not locked (no `positioningStatement`, or the decision is pending), and the doc proceeds anyway.
- A pillar names a competitor weakness with no cited source.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on pillars and ladders, weak on proof and objections"), and which one dimension to fix first.
