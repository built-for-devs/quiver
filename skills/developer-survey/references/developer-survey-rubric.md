---
output_type: developer-survey
audience: any
shipped: true
high: 8
low: 5
---

# Developer survey rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Design mode scores dimensions 1 to 4 and scales the total.

## Dimensions

### 1. Decision link
**What's scored:** whether the survey names the decision it informs and each question maps to a hypothesis or gap.

**Score guide:**
- 0 = no decision
- 2 = decision stated; questions unmapped
- 4 = decision and mapping; what would change is vague
- 5 = decision, each question mapped, and what would change per answer

**Maps to:** Cross-cutting.

### 2. Instrument quality
**What's scored:** whether questions are neutral, single-idea, behaviour-based, with complete and exclusive options and at most ten questions.

**Score guide:**
- 0 = leading or double-barrelled questions
- 2 = several flaws
- 4 = one flaw
- 5 = every question passes the rules, within ten questions and two open items

**Maps to:** Discovery.

### 3. Sample and bias
**What's scored:** whether the population, recipients, expected response, margin of error and channel bias are stated.

**Score guide:**
- 0 = none
- 2 = recipients only
- 4 = response guess and margin; bias missing
- 5 = all stated, with the basis for the response guess

**Maps to:** Cross-cutting.

### 4. Invitation and analysis plan
**What's scored:** whether the invitation is plain and complete and the analysis is planned before sending.

**Score guide:**
- 0 = neither
- 2 = invitation only
- 4 = both; contradicting figures not stated
- 5 = invitation complete, analysis plan with subgroup rule and contradicting figures

**Maps to:** Cross-cutting.

### 5. Reporting integrity
**What's scored:** whether every figure carries its n, margins are shown, thin subgroups are marked and cleaning counts are reported.

**Score guide:**
- 0 = percentages with no n
- 2 = n for some
- 4 = n and margins; cleaning counts missing
- 5 = n, margin, thin subgroups and cleaning counts throughout

**Maps to:** Cross-cutting.

### 6. Open-answer synthesis
**What's scored:** whether open answers are coded by author count with verbatim quotes and roles.

**Score guide:**
- 0 = not read
- 2 = summarised without counts
- 4 = coded with counts; quotes paraphrased
- 5 = coded with author counts, share of respondents and verbatim quotes with roles

**Maps to:** Adoption.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every figure shows its n and every subgroup comparison has 30 or more per group.
- Every question maps to a hypothesis or a research gap.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Invitations sent or scheduled without a completed decision.
- A purchased or scraped recipient list.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on the instrument, weak on sample bias"), and which one dimension to fix first.
