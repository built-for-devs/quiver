---
output_type: devrel-advice
audience: any
shipped: true
high: 8
low: 5
---

# DevRel advice rubric

Shipped default. A workspace saves this with the `rubric` skill and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the advice alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Check the sure-yes and sure-no lines. Then write the shape paragraph.

A plain answer with no plan scores dimension 6 on its next action only: 5 when the one thing to do today is concrete, owned and saved as a task.

## Dimensions

### 1. Framework fit
**What's scored:** whether the advice picks the framework area the question belongs to, applies that area's framework, and cites the reference file it used.

**Score guide:**
- 0 = no framework, generic advice
- 2 = an area named but its framework not used (the seven stages, the North Stars, the feedback loop steps), or no reference file cited
- 4 = the right area, its framework applied, the reference file and section cited
- 5 = as 4, plus a second file brought in only where the question crosses it, and the stage-specific guidance used for the company's stage

**Maps to:** the framework area named (Journey and TTV, Metrics and OKRs, Reporting, Budget and ROI, Feedback, Content, Competitive, Team).

### 2. One specific recommendation
**What's scored:** whether the advice says what to do, for this company, rather than listing options.

**Score guide:**
- 0 = a menu of options with no pick
- 2 = a pick buried among caveats, or a pick that would fit any dev tool
- 4 = one recommendation in one bold sentence, with the reasoning
- 5 = as 4, fitted to the company's stage and audience from context, with any rejected alternative named in one sentence and why

**Maps to:** Cross-cutting.

### 3. Revenue connection
**What's scored:** whether the recommendation is tied to a business outcome the team can measure.

**Score guide:**
- 0 = no outcome, or an activity metric as the goal
- 2 = an outcome named but not measurable ("awareness")
- 4 = the "this matters because" sentence completed, naming a North Star or Key Number
- 5 = as 4, with the workspace's current value of that number and its source, or "not measured" with how to measure it

**Maps to:** North Stars: Developer Active Users, TTV, Revenue Influenced.

### 4. Sourced facts
**What's scored:** whether every fact about the company comes from Quiver, analytics or the person, with its source shown.

**Score guide:**
- 0 = invented numbers, customers or competitors
- 2 = some facts unsourced, or context ignored where it answers the question
- 4 = names this product, audience and competitors, every fact in the facts table with a source
- 5 = as 4, plus every missing number named as missing with how to get it

**Maps to:** Cross-cutting.

### 5. Failure mode
**What's scored:** whether the most common mistake for this question is named.

**Score guide:**
- 0 = none
- 2 = a general warning that fits any question
- 4 = the specific way teams get this question wrong
- 5 = as 4, with the signal that shows a team is making it

**Maps to:** Cross-cutting.

### 6. Next action and plan
**What's scored:** whether the advice ends in work a person can start: one thing to do today, and for a plan or program, the steps as tasks.

**Score guide:**
- 0 = no action
- 2 = a vague action ("think about metrics"), or a plan with undated, unowned steps
- 4 = one concrete action doable today, saved as a Quiver task; for a plan, three to eight dated steps with owners (or "unassigned")
- 5 = as 4, each plan step naming the number it moves, the yes_no decision to create the tasks raised, and the skill that does the full work named

**Maps to:** Journey stage or Key Number the first step moves.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total, unless a sure-no line is also present:

- One recommendation with its framework file cited, a revenue sentence naming a North Star with the workspace's current value and its source, and a next action saved as a task.

## Sure no

Any one of these present means the output is an automatic low, whatever the total:

- Uses any word or phrase from the workspace's `wordsToAvoid`.
- States a claim about the product, a metric or a customer that has no source in Quiver context, research, an artifact, analytics or the person.
- Recommends an activity metric (posts published, talks given, events attended) as a primary KPI.
- No revenue connection.
- Offers a menu of options with no recommendation.
- Recommends promotional content to developers.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on the answer and the facts, weak on the revenue line"), and which one dimension to fix first.
