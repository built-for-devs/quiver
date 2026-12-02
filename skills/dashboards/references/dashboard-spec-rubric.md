---
output_type: dashboard-spec
audience: any
shipped: true
high: 8
low: 5
---

# Dashboard spec rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Questions come first
**What's scored:** each dashboard starts from three to five questions in the role's own words, and every tile answers one.

**Score guide:**
- 0 = tiles with no questions
- 2 = questions generic or invented by the skill
- 4 = questions from the role holder; one tile answers none
- 5 = questions from the role holder, every tile maps to one question, no orphan tiles

**Maps to:** Cross-cutting.

### 2. Tiles are defined exactly
**What's scored:** each tile has a slug, an event and filter, an aggregation, a window and a source.

**Score guide:**
- 0 = tile names only
- 2 = slugs without definitions
- 4 = definitions; windows or sources missing on some
- 5 = every tile fully defined and buildable by someone who did not write the spec

**Maps to:** Activation.

### 3. Tracking gaps are named
**What's scored:** a question with no event is marked "needs tracking" with the event to add; nothing is drawn from a guess.

**Score guide:**
- 0 = tiles drawn from events that do not exist
- 2 = gaps not marked
- 4 = gaps marked without the event to add
- 5 = gaps marked with the event to add and `tracking-plan` named

**Maps to:** Cross-cutting.

### 4. Benchmarks are sourced
**What's scored:** usual ranges follow the stated rule, targets come from the strategy and external figures carry a source and date.

**Score guide:**
- 0 = benchmark figures with no source
- 2 = some ranges derived, others asserted
- 4 = ranges and targets derived; external benchmarks unlabelled
- 5 = every benchmark derived or sourced with a date; "no external benchmark" used where none exists

**Maps to:** Retention.

### 5. Alerts have owners and actions
**What's scored:** each alert has a condition, an owner, a first action and a recipient, within the cap.

**Score guide:**
- 0 = alerts on every metric
- 2 = alerts without owners
- 4 = owners without actions
- 5 = condition, owner, action and recipient on every alert, at most five per role

**Maps to:** Cross-cutting.

### 6. Build plan is honest
**What's scored:** the plan says what the tool can create, what becomes tasks, what is left alone, and where each metric lives.

**Score guide:**
- 0 = no build plan
- 2 = "build in the tool" with no checks
- 4 = checks recorded; metrics from other sources placed in the analytics tool
- 5 = checks recorded, other-source metrics placed on the Quiver Analytics page, existing dashboards untouched

**Maps to:** Onboarding Setup.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every tile maps to a role question, has a full definition and either a benchmark or "no external benchmark".
- Every alert has an owner and a first action.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A tile for an event that does not exist, presented as buildable.
- A plan that edits or deletes an existing dashboard.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong tile definitions, weak alerts"), and which one dimension to fix first.
