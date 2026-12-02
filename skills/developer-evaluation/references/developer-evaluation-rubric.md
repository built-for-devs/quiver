---
output_type: developer-evaluation
audience: any
shipped: true
high: 8
low: 5
---

# Developer evaluation rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Plan mode scores dimensions 1 to 4 and scales the total.

## Dimensions

### 1. Question and stage
**What's scored:** whether one falsifiable question is tied to a journey stage.

**Score guide:**
- 0 = no question
- 2 = several questions or a vague goal
- 4 = one question; stage missing
- 5 = one falsifiable question, the stage, and what a yes or no would change

**Maps to:** First Impression.

### 2. Screener and sample
**What's scored:** whether the screener matches the audience profile and the sample size is justified.

**Score guide:**
- 0 = no screener
- 2 = screener without disqualifiers
- 4 = screener with disqualifiers; sample unexplained
- 5 = screener tied to the audience, a conflict disqualifier, and a sample size with the reason

**Maps to:** Discovery.

### 3. Task design
**What's scored:** whether tasks are goals in the developer's words, with success conditions and limits, and do not name the path.

**Score guide:**
- 0 = tasks are instructions ("click X")
- 2 = goals but no success conditions
- 4 = goals and conditions; limits missing
- 5 = every task has a goal, start state, observable success and time limit

**Maps to:** Onboarding Setup.

### 4. Protocol and invitation
**What's scored:** whether the protocol prevents coaching, has a hint ladder, and the invitation states what, how long, what they receive and what happens to the recording.

**Score guide:**
- 0 = neither
- 2 = one present
- 4 = both; one element missing
- 5 = both complete, in plain words, with no promise about the product

**Maps to:** Cross-cutting.

### 5. Findings quality
**What's scored:** whether findings name a cause, are backed by two or more sessions, and carry severity, stage and a quote.

**Score guide:**
- 0 = impressions
- 2 = findings from single sessions
- 4 = findings from multiple sessions; severity or quote missing
- 5 = every finding has cause, session count, severity, stage, verbatim quote and a task link

**Maps to:** First Value.

### 6. Honesty about results
**What's scored:** whether results are counted out of the sessions held, hypotheses are checked, and one-session items are kept as watch items.

**Score guide:**
- 0 = no counts
- 2 = counts but no hypothesis check
- 4 = counts and hypotheses; watch items mixed with findings
- 5 = counts, hypotheses with contradictions first, watch items separate

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every task has an observable success condition and none names the feature.
- Every finding cites two or more sessions or a failed success condition.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- An invitation that promises a feature, price or date.
- A candidate named in the artifact.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on tasks, weak on the screener"), and which one dimension to fix first.
