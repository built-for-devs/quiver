---
output_type: council-session
audience: any
shipped: true
high: 8
low: 5
---

# Council session rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the session alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Grounding and labelling
**What's scored:** whether the session is labelled as simulation and every attributed position traces to a published source.

**Score guide:**
- 0 = no label, or a quote the dossier and research cannot verify
- 2 = labelled, but a take reads as the real person's opinion of this company, or a position has no source
- 4 = labelled once, positions attributed to named works, quotes verified
- 5 = as 4, plus living advisors' time-sensitive positions checked in the research pass, and a dossier gap handled by named analogy

**Maps to:** Cross-cutting.

### 2. Bench fit and dissent
**What's scored:** whether the seated advisors fit the question type and at least one is a real dissenter.

**Score guide:**
- 0 = one lens throughout, or advisors with no link to the question
- 2 = a bench that fits, but the dissenter agrees in substance
- 4 = bench size matches the stakes, lenses fit the question type, one genuine dissenter, the reason stated
- 5 = as 4, plus a person's explicit seat requests honored and the dissenter's blind spots named

**Maps to:** Cross-cutting.

### 3. Specific takes
**What's scored:** whether each take applies the advisor's named frameworks to the facts of this case.

**Score guide:**
- 0 = generic advice with a name attached
- 2 = frameworks named but not applied to the person's numbers, stage or audience
- 4 = each take opens with the advisor's signature questions applied to the case, names the framework and its source, and ends with a bottom line
- 5 = as 4, in the strongest form of the advisor's view, with no take that would survive a name swap

**Maps to:** Cross-cutting.

### 4. Disagreement map
**What's scored:** whether the conflicts between takes are genuine, named as trade-offs, and testable.

**Score guide:**
- 0 = no map, or a list of the takes restated
- 2 = conflicts listed without the trade-off or without a way to settle them
- 4 = two to four genuine conflicts, each with the trade-off and the evidence that would settle it
- 5 = as 4, with each settling test tied to a metric or research entry in Quiver and a constraint that decides which side binds

**Maps to:** Cross-cutting.

### 5. Chair's synthesis
**What's scored:** whether the recommendation fits this business and hands off to execution.

**Score guide:**
- 0 = no recommendation, or "it depends"
- 2 = a recommendation not tied to the stage, budget or category
- 4 = a recommendation fitted to the stage and constraints, with concrete steps, a tripwire and handoff skills
- 5 = as 4, plus owners on each step and the options the `pick_one` decision chooses between

**Maps to:** Cross-cutting.

### 6. Use of context
**What's scored:** whether the facts come from Quiver and the person, not from the council's imagination.

**Score guide:**
- 0 = invented figures, customers or competitors
- 2 = facts used but unsourced, or context ignored where it answers the question
- 4 = a facts table with a source per row, and takes that use only those facts
- 5 = as 4, plus the open items where context is missing named as questions for the person

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The session has a genuine dissenter, a disagreement map with a settling test for each conflict, and a `pick_one` direction decision with named options.
- Every position is attributed to a named work, and no direct quote lacks a source.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Every advisor agrees with the person's existing plan.
- A direct quote not verified in the dossier or research pass, or a statement that a real person has an opinion about the company.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on takes, weak on the settling tests"), and which one dimension to fix first.
