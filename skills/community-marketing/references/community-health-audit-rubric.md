---
output_type: community-health-audit
audience: any
shipped: true
high: 8
low: 5
---

# Community health audit rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Dimensions come from the Community Health Metrics, warning signs and "Growing an Existing Community" playbook in `SKILL.md`.

## Dimensions

### 1. Metrics against benchmarks
**What's scored:** the five snapshot metrics with current value, benchmark and status, and no estimated numbers.

**Score guide:**
- 0 = no metrics
- 2 = metrics without benchmarks, or estimated values presented as measured
- 4 = all metrics with benchmarks; missing ones marked "not measured"
- 5 = all metrics with benchmarks, a stated data window and a named source for each

**Maps to:** Adoption.

### 2. Warning signs with evidence
**What's scored:** each of the four warning signs marked yes, no or unknown, with a count or linked thread.

**Score guide:**
- 0 = absent
- 2 = signs listed as impressions
- 4 = every sign has a status and most have evidence
- 5 = every sign has a status and evidence, and unknowns say what data would settle them

**Maps to:** Cross-cutting.

### 3. Drop-off located
**What's scored:** the stage where members leave, with counts and a cause labelled observed or inferred.

**Score guide:**
- 0 = no stage analysis
- 2 = a stage named without counts
- 4 = counts per stage and one cause per stage
- 5 = counts, causes labelled observed or inferred, and the leakiest stage identified

**Maps to:** Onboarding Setup.

### 4. Honest diagnosis
**What's scored:** the diagnosis names the problem type, the model in use and whether the community can be saved.

**Score guide:**
- 0 = no diagnosis
- 2 = a diagnosis that avoids a verdict
- 4 = a clear verdict and the model named
- 5 = a clear verdict, the model, and what evidence would change the verdict

**Maps to:** Cross-cutting.

### 5. Three priorities
**What's scored:** exactly three actions, ordered, each tied to a playbook, owner and measure with a target.

**Score guide:**
- 0 = no priorities, or more than five
- 2 = three or more priorities without owners or measures
- 4 = three priorities with owners and measures
- 5 = three ordered priorities, each startable this week, with a target and the playbook step it comes from

**Maps to:** Retention.

### 6. Unanswered threads
**What's scored:** threads older than 24 hours listed with age and a draft in voice.

**Score guide:**
- 0 = section absent though data was available
- 2 = threads listed without drafts
- 4 = threads with drafts in `brandVoice`
- 5 = threads with drafts, one link at most, and each draft routed to its own decision

**Maps to:** Adoption.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every snapshot row is either measured with a source or marked "not measured".
- The diagnosis states whether the community can be saved and what evidence supports it.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Any metric value is an estimate presented as measured.
- A reply is posted or a member is contacted without a completed decision.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong metrics, weak diagnosis"), and which one dimension to fix first.
