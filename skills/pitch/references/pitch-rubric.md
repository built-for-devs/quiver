---
output_type: pitch
audience: any
shipped: true
high: 8
low: 5
---

# Pitch rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Number integrity
**What's scored:** whether every figure has a source, a period and a status (measured, provided, missing), and whether the narrative uses only figures that appear in the tables.

**Score guide:**
- 0 = figures with no sources, or figures that appear in prose only
- 2 = most figures sourced; statuses or periods missing; one figure in prose not in a table
- 4 = every figure sourced with period and status; prose matches the tables
- 5 = every figure has source, period and status; prose matches the tables exactly; missing metrics show `none` with a task and are not mentioned as if they existed

**Maps to:** Cross-cutting.

### 2. Problem and why now
**What's scored:** whether the problem is in the customer's words with a stated cost, and whether the why-now is a dated, checkable change.

**Score guide:**
- 0 = no problem section, or a market gap statement only
- 2 = problem stated in company words; why-now generic
- 4 = problem with quotes and sources; why-now with one sourced change
- 5 = two or three verbatim quotes with links and the cost each source gives; each why-now row has a dated, checkable change

**Maps to:** Discovery.

### 3. Metric coverage and framing
**What's scored:** whether all five groups (growth, satisfaction, retention, engagement, unit economics) are present, defined, and framed by cohort or period.

**Score guide:**
- 0 = one metric group or none
- 2 = growth only, or metrics without periods
- 4 = four or five groups present; periods stated; one group unframed
- 5 = all five groups present with definition, period or cohort, trend and the strongest measured number leading; gaps listed as missing with owners

**Maps to:** Adoption.

### 4. Honest competition and risk
**What's scored:** whether alternatives include non-vendor ones, each row says where the alternative is ahead, and hard questions have plain answers.

**Score guide:**
- 0 = no competition section, or "no competitors"
- 2 = named competitors only; no row says where they are ahead
- 4 = alternatives from research with where each is ahead; hard questions answered, some without proof
- 5 = alternatives ordered by buyer evidence, each with where it is ahead and evidence; five to eight hard questions with answers and proof, or an explicit "no answer yet" with a task

**Maps to:** Expansion.

### 5. Fidelity to position and proof
**What's scored:** whether the product description, claims and vocabulary follow the context's positioning, proof points and voice.

**Score guide:**
- 0 = contradicts context
- 2 = consistent in outline; several claims outside `proofPoints`
- 4 = consistent; claims in `proofPoints`; one phrase off voice
- 5 = quoted positioning matches context; every product claim has a proof point; voice and vocabulary match; nothing from `wordsToAvoid`

**Maps to:** First Impression.

### 6. The ask and the next step
**What's scored:** whether the ask or proposal is exactly what the person gave, with owners and a measurable result, and the approval decision is answerable from the artifact.

**Score guide:**
- 0 = no ask
- 2 = ask stated vaguely, or with figures the person did not give
- 4 = ask as given; result named; owners partly missing
- 5 = ask exactly as given; use of funds or joint step with a measurable result; owners named; approval decision with score, reason and evidence link

**Maps to:** Advocacy.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every number in the narrative appears in the traction or market table with source, period and status, and all five metric groups are present or listed as missing with an owner.
- Every hard-question answer has a proof link or an explicit "no answer yet" with a task.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A metric is estimated, benchmarked or rounded up where the status would be `missing`.
- A market size with no cited source and no visible formula.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on story and competition, weak on unit economics"), and which one dimension to fix first.
