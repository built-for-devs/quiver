---
output_type: strategy-playbook
audience: any
shipped: true
high: 8
low: 5
---

# Strategy playbook rubric

Scores the playbook artifact (`strategy-playbook-template.md`). The strategy beside it is scored with `strategy-rubric.md`. Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the playbook alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evergreen
**What's scored:** whether the playbook holds no dates, campaign or period names, or targets.

**Score guide:**
- 0 = this period's campaigns
- 2 = tactics with dates or targets in places
- 4 = no dates, campaigns or targets
- 5 = as 4, plus every failure-mode row names a sign in the data rather than a deadline

**Maps to:** Cross-cutting.

### 2. Conditions and skills
**What's scored:** whether each tactic says when to use it and which Artemis skill does it.

**Score guide:**
- 0 = tactics listed with no conditions
- 2 = conditions for some tactics
- 4 = a condition and a skill for every tactic
- 5 = as 4, plus evidence on every tactic, or "no evidence in this workspace"

**Maps to:** Adoption.

### 3. Stage-matched
**What's scored:** whether the tactics and failure modes fit the workspace's stage.

**Score guide:**
- 0 = tactics that fail at this stage
- 2 = stage named, tactics generic
- 4 = failure modes for this stage, and no tactic that fails at it
- 5 = as 4, plus at most four tactics per journey stage

**Maps to:** Cross-cutting.

## Total

3 dimensions, 15 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every tactic has a condition, a skill and evidence, with no dates, and every stage has at most four tactics.

## Sure no

Any one of these present means the output is an automatic low:

- A date, campaign name or target in the playbook.
- A tactic with no condition for using it.
- Evidence cited that is not in context, research or a learning.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "evergreen, thin on evidence"), and the one dimension to fix.
