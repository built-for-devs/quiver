---
output_type: daily-review
audience: any
shipped: true
high: 8
low: 5
---

# Daily review rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the review alone, checked against the metric snapshots. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Headline is a count that matches
**What's scored:** whether the headline is "<n> unusual moves" and n equals the rows in the unusual-moves table.

**Score guide:**
- 0 = a prose verdict instead of a count
- 2 = a count that does not match the table
- 4 = matching count; the line after it is a judgment rather than a fact
- 5 = matching count and one factual line with a value and its range

**Maps to:** Cross-cutting.

### 2. Usual range computed right
**What's scored:** whether each range comes from eight weekly same-weekday values with the highest and lowest dropped, and metrics with fewer than eight are "not established".

**Score guide:**
- 0 = ranges invented, or moves called unusual by size
- 2 = ranges from consecutive days, mixing weekdays
- 4 = correct ranges; one metric with short history shown with a band
- 5 = every range reproducible from the snapshots, short histories marked "not established"

**Maps to:** Cross-cutting.

### 3. Moves carry value, delta and cause
**What's scored:** whether each unusual move shows source, value, delta, range, and a cause backed by a number or "cause not found".

**Score guide:**
- 0 = moves without values or with guessed causes
- 2 = values and deltas, causes guessed
- 4 = causes backed by data; one missing its drill-down number
- 5 = every cause cites the number that shows it, or says it was not found

**Maps to:** Cross-cutting.

### 4. Plan and tasks compared
**What's scored:** whether each plan measure is compared with its pro-rata target for the date, and open tasks touching moved metrics are listed with owners.

**Score guide:**
- 0 = no plan measures when a Strategy artifact exists
- 2 = measures listed without pro-rata targets
- 4 = pro-rata and on-track for every measure; tasks not linked
- 5 = every measure with pro-rata and on-track, open tasks and pending decisions linked

**Maps to:** Cross-cutting.

### 5. At most two useful tasks
**What's scored:** whether proposed tasks number two or fewer, each imperative, owned, dated, tied to a move or an off-track measure, and not duplicating an open task or pending decision.

**Score guide:**
- 0 = more than two tasks, or "monitor" tasks
- 2 = two or fewer, missing owners or dates
- 4 = owned and dated; one duplicates an open task
- 5 = each concrete, owned, dated, tied to a number and new, or none proposed when none is warranted

**Maps to:** Cross-cutting.

### 6. Every number recorded, coverage honest
**What's scored:** whether every number read appears in the review and in `record_metrics`, and missing sources are named with what unlocks them.

**Score guide:**
- 0 = numbers shown that were not recorded, or a missing source filled from an older report
- 2 = recorded, but missing sources not named
- 4 = recorded and named; row count not stated
- 5 = every number in the review and the snapshots, missing sources named with tools, row count stated

Snapshot mode (no source connected): nothing new is read, so not calling `record_metrics` is correct and scores 5 when every number shown is from Quiver's metric snapshots and the coverage line names each source with the tools that would connect it.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the review is good enough to move on whatever the total:

- Headline count matches the table, every range is reproducible, and every number was recorded.
- A zero-move day that recorded every number and produced only the one-line silent output and the finding.

## Sure no

Any one of these present means the review is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research, the snapshots or a cited source.
- Proposes more than two tasks.
- Calls a move unusual for a metric with fewer than eight weekly values.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "numbers are right, causes are guessed"), and which one dimension to fix first.
