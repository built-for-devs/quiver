---
output_type: revops-spec
audience: any
shipped: true
high: 8
low: 5
---

# RevOps spec rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. A document marked "not in scope" at the request of the person is excluded from the dimension it feeds, and the total is scaled to the dimensions that remain.

## Dimensions

### 1. Definitions with owners and SLAs
**What's scored:** every lifecycle stage has entry and exit criteria, an owner and an SLA, and the MQL requires fit and engagement.

**Score guide:**
- 0 = stage names only.
- 2 = criteria without owners.
- 4 = criteria and owners; SLAs missing for one handoff.
- 5 = criteria, owner and SLA for every stage, a fit and engagement MQL, recycle reason codes.

**Maps to:** Cross-cutting.

### 2. Scoring basis
**What's scored:** points are tied to outcome evidence, the threshold has a basis, and the model is tested on a holdout.

**Score guide:**
- 0 = points with no basis.
- 2 = points from a template, threshold unexplained.
- 4 = basis from past won and lost deals; no holdout.
- 5 = basis, threshold rationale, holdout results, features known at decision time only.

**Maps to:** Acquisition.

### 3. Routing completeness
**What's scored:** a decision tree with fallbacks, maximum waits, an existing-owner rule and speed-to-lead target.

**Score guide:**
- 0 = "round robin".
- 2 = a tree with no fallback.
- 4 = tree and fallback; no existing-owner rule.
- 5 = tree, fallbacks, waits, existing-owner rule and late-enrichment handling.

**Maps to:** Activation.

### 4. Pipeline configuration
**What's scored:** stage criteria, required fields with sources, time-in-stage limits, and automation triggers.

**Score guide:**
- 0 = a list of stage names.
- 2 = criteria, no required fields.
- 4 = criteria and fields; no time limits.
- 5 = criteria, fields with sources, limits, triggers, deal desk tiers where ACV warrants.

**Maps to:** Revenue.

### 5. Metrics and measurability
**What's scored:** each metric has a definition, a data source, a target with a basis, and an audience.

**Score guide:**
- 0 = a metric list.
- 2 = definitions only.
- 4 = definitions and sources; targets unexplained.
- 5 = definition, source, target with basis and audience for each metric.

**Maps to:** Cross-cutting.

### 6. Fit to the current state
**What's scored:** the spec starts from the stack and the data the workspace has, and names what it could not read.

**Score guide:**
- 0 = generic.
- 2 = names the CRM but ignores current stages.
- 4 = starts from current stages; unread items unmarked.
- 5 = starts from current stages and fields, with "stated, not read" for what was not confirmed and a platform-specific note.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every stage, threshold and SLA has a named owner.
- The scoring section reports a holdout result with precision and recall.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A threshold or SLA with no owner.
- Scoring that uses information unavailable at the qualification decision.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on definitions, weak on scoring basis"), and which one dimension to fix first.
