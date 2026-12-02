---
output_type: strategy
audience: any
shipped: true
high: 8
low: 5
---

# Strategy rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone (the strategy and the playbook together). Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Stage failure mode addressed
**What's scored:** the strategy names the stage's biggest risk with a fact from the workspace and at least one bet addresses it.

**Score guide:**
- 0 = no stage named
- 2 = stage named, failure mode generic
- 4 = failure mode named with a fact, no bet tied to it
- 5 = failure mode named with a fact and a bet and key result tied to it

**Maps to:** Cross-cutting.

### 2. Objectives are results
**What's scored:** objectives are outcomes in the audience's terms, each with two to four readable key results.

**Score guide:**
- 0 = activities
- 2 = outcomes with one measure
- 4 = outcomes with measures, some not readable from a connected source
- 5 = outcomes in audience terms, each key result readable from a named source

**Maps to:** Activation.

### 3. Baselines and targets are honest
**What's scored:** baselines are recorded values with dates; targets are the person's or labelled proposals with a basis.

**Score guide:**
- 0 = no baselines, invented targets
- 2 = baselines missing for some measures, targets unlabelled
- 4 = baselines present, proposals labelled without basis
- 5 = baselines dated, proposals labelled with the metric's own history, missing baselines read "baseline to establish"

**Maps to:** Cross-cutting.

### 4. Bets are testable
**What's scored:** each bet is a hypothesis tied to a key result, with an owner, a cost and a kill criterion.

**Score guide:**
- 0 = a list of activities
- 2 = hypotheses without kill criteria
- 4 = hypotheses, owners and kill criteria, costs missing
- 5 = hypothesis, key result, owner, cost, kill criterion for every bet, at most five bets, at most two new

**Maps to:** Adoption.

### 5. Skipped options explained
**What's scored:** rejected options are listed with the reason and the fact that would change the answer.

**Score guide:**
- 0 = no list
- 2 = options listed without reasons
- 4 = reasons given, nothing on what would change the answer
- 5 = reason and a fact-based change condition for every option

**Maps to:** Cross-cutting.

### 6. Measures readable by other skills
**What's scored:** each key result has a metric slug, a source and a reporter so `daily-review` and `weekly-report` can use it.

**Score guide:**
- 0 = no slugs
- 2 = slugs for some
- 4 = slugs and sources, review rhythm missing
- 5 = slugs, sources and a review rhythm table that names each reporter

**Maps to:** Retention.

### 7. Playbook is evergreen and stage-matched
**What's scored:** tactics by journey stage with conditions and skills, no dates or campaign names, no tactic that fails at this stage.

**Score guide:**
- 0 = this period's campaigns
- 2 = tactics listed without conditions
- 4 = conditions and skills given, some dated items
- 5 = conditions, skills and evidence for every tactic, no dates, at most four per stage

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every key result has a dated baseline or reads "baseline to establish", a slug and an owner, and every bet has a kill criterion.
- The failure mode for the stage is tied to a fact, a bet and a key result.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A target presented as the person's that the person did not give and that is not labelled proposed.
- A bet with no kill criterion.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on bets, weak on baselines"), and which one dimension to fix first.
