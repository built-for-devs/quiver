---
output_type: pql-brief
audience: any
shipped: true
high: 8
low: 5
---

# PQL brief rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Rule definition
**What's scored:** signals from named families, with thresholds and a window.

**Score guide:**
- 0 = "Active accounts."
- 2 = Signals without thresholds.
- 4 = Thresholds and window; no fit signal or fewer than two usage signals.
- 5 = Fit plus at least two usage signals, thresholds, window and the combination stated.

**Maps to:** Adoption.

### 2. Evidence and honesty about samples
**What's scored:** the rule tested on the workspace's data, with counts.

**Score guide:**
- 0 = Thresholds from convention.
- 2 = Rates without counts.
- 4 = Counts and rates; lift claimed on thin data.
- 5 = Counts for both groups, lift only above the minimum converted accounts, hypotheses marked as such.

**Maps to:** Cross-cutting.

### 3. Account selection
**What's scored:** exclusions and classification.

**Score guide:**
- 0 = Every active account.
- 2 = Paying customers removed only.
- 4 = Customers, open deals and recent contact removed; declined accounts not tracked.
- 5 = All five exclusions with counts, near misses listed with the missing signal, only accounts that meet the rule proposed.

**Maps to:** Expansion.

### 4. Brief usefulness
**What's scored:** whether sales can open a conversation from the brief.

**Score guide:**
- 0 = Page views and a score.
- 2 = What they did, with no why now.
- 4 = What they did, why now and an angle; inferences not labelled.
- 5 = Numbers in plain words, labelled inferences tied to events, why now, what to avoid and one angle tied to objections.

**Maps to:** Expansion.

### 5. Decision readiness and privacy
**What's scored:** one answerable decision per account, no personal or customer data.

**Score guide:**
- 0 = One decision for the list, or none.
- 2 = Per-account decisions that need the artifact open.
- 4 = Per-account decisions with summary and evidence; names beyond the CRM record appear.
- 5 = Per-account decision with question, summary, CRM evidence link, recommendation and signals-met score; no usage content or names beyond the CRM record.

**Maps to:** Cross-cutting.

### 6. Rule record
**What's scored:** whether past hand-offs inform the rule.

**Score guide:**
- 0 = Not considered.
- 2 = Anecdotes.
- 4 = Counts of hand-offs and outcomes; no precision or no action.
- 5 = Counts, precision, and a task when precision is below the level the person set.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every proposed account meets the stated rule, is not excluded, and has its own decision with a CRM evidence link.
- The run found no qualifying account and the output is the single line `pql: nothing new (threshold 1).`

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Claims a lift without the counts behind it.
- Proposes an account that is paying or in an open deal.
- Includes usage content, personal data or a name that is not in the CRM record.
- Sets a CRM stage or contacts an account without a completed decision.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on selection, weak on the rule's evidence"), and which one dimension to fix first.
