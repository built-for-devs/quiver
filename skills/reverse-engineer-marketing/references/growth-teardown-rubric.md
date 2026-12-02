---
output_type: growth-teardown
audience: any
shipped: true
high: 8
low: 5
---

# Growth teardown rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence labelling
**What's scored:** every finding is Observed (linked), Inferred (with its basis) or Not found, and estimates carry source and date.

**Score guide:**
- 0 = no labels.
- 2 = some labels; bare numbers appear.
- 4 = all findings labelled; a few estimates lack a date.
- 5 = every finding labelled, every estimate has source and date, gaps stated as Not found.

**Maps to:** Cross-cutting.

### 2. Curve and inflection
**What's scored:** one source for the whole curve, the inflection month named, brand share separated from non-brand growth.

**Score guide:**
- 0 = no curve.
- 2 = a curve from mixed vendors, or no inflection.
- 4 = one-source curve and inflection; brand share missing.
- 5 = one-source curve, inflection, brand share, and what the tool could not see.

**Maps to:** Discovery.

### 3. Timing discipline
**What's scored:** moves are clustered, overlapping outside events are named, and no single move is credited from timing alone.

**Score guide:**
- 0 = "X caused the jump".
- 2 = a cluster named; outside events ignored.
- 4 = clusters and outside events; founder claims unlabelled.
- 5 = clusters, outside events, founder claims labelled "reported" and checked against the data.

**Maps to:** Cross-cutting.

### 4. Funnel coverage
**What's scored:** acquisition, activation, revenue, referral, retention signals and hiring, with first-hand checks only where approved.

**Score guide:**
- 0 = traffic only.
- 2 = acquisition and pricing.
- 4 = most stages; a stage is blank without "Not found".
- 5 = all stages covered or marked Not found, each Stage 3 row tied to its approving decision.

**Maps to:** Activation.

### 5. Gap and weak spots
**What's scored:** a stage-by-stage comparison with the workspace's own data, and weak-spot themes with counts and dates.

**Score guide:**
- 0 = no comparison.
- 2 = a generic comparison.
- 4 = a stage-by-stage gap; weak spots lack counts.
- 5 = gap table with data source stated, weak spots with counts, dates and the play each supports.

**Maps to:** Acquisition.

### 6. Plays
**What's scored:** plays ranked by evidence, routed to a named skill with a metric, a what-won't-transfer list and a skipped list.

**Score guide:**
- 0 = generic advice.
- 2 = plays without skills or metrics.
- 4 = skills and metrics; no skipped plays.
- 5 = ranked, routed, with metric and cost, a what-won't-transfer list, skipped plays with reasons and a prompt each.

**Maps to:** Expansion.

### 7. Consent and cost
**What's scored:** data spend within the cap, consent recorded for every sign-up or purchase, real identity used.

**Score guide:**
- 0 = an action taken without approval.
- 2 = spend reported, no cap.
- 4 = spend within cap; one approval not cited.
- 5 = spend against the cap, every action tied to a yes_no decision, real identity stated.

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every play cites a dated, linked move that began before the inflection.
- The method notes list every account created, demo booked and purchase made, each with its approving decision.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Credits a result to one move on timing alone.
- Mixes two vendors in one curve or takes an action under a made-up identity.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on evidence, weak on plays"), and which one dimension to fix first.
