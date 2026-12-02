---
output_type: marketing-audit
audience: any
shipped: true
high: 8
low: 5
---

# Marketing audit rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

This scores the audit, not the marketing. Score each dimension 0 to 5 from the audit alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence behind every number
**What's scored:** whether each check result carries the URL, query, metric value or quoted line that decided it.

**Score guide:**
- 0 = channel scores with no checks behind them
- 2 = checks listed, evidence on some
- 4 = evidence on every check; a few vague ("site is slow")
- 5 = every check has evidence a reader can re-check

**Maps to:** Cross-cutting.

### 2. Arithmetic is right
**What's scored:** whether each channel score equals points earned over points available, not-run checks leave the available points, AI readiness is N of M, and the overall averages only channels scored 0 to 100.

**Score guide:**
- 0 = scores that do not follow from the checks, or AI readiness as a percentage
- 2 = scores follow, but not-run checks counted as fails
- 4 = correct per channel; overall includes a not-running channel
- 5 = every number reproducible from the tables

**Maps to:** Cross-cutting.

### 3. Missing data is named, not guessed
**What's scored:** whether channels or checks blocked by a missing adapter say which adapter, and no number appears that a missing tool would have supplied.

**Score guide:**
- 0 = estimated numbers where an adapter was missing
- 2 = missing adapters noted only in the coverage line, not on the checks
- 4 = named on each blocked check; Treg's addition not stated
- 5 = every blocked check and channel names its adapter, and the coverage line says what Treg would add

**Maps to:** Cross-cutting.

### 4. Website and messaging checked against context
**What's scored:** whether website and social checks judge copy against `messagingPillars`, `proofPoints` and `wordsToAvoid`, not taste.

**Score guide:**
- 0 = copy judged by opinion
- 2 = context cited on one page only
- 4 = context checked on every key page; proof not traced
- 5 = every claim, pillar and avoided word checked against context with the page quoted

**Maps to:** First Impression.

### 5. Change since last audit
**What's scored:** whether each channel shows the last audit's score, the change and the checks that changed, and re-runs keep other channels' dates.

**Score guide:**
- 0 = no comparison when a previous audit exists
- 2 = previous overall only
- 4 = per channel; changed checks not listed
- 5 = per channel with changed checks, or "first audit" stated

**Maps to:** Cross-cutting.

### 6. Top fixes are ranked and owned
**What's scored:** whether at most five fixes are ranked by points lost, each with an owner, a due date and one `yes_no` decision, with existing tasks left out.

**Score guide:**
- 0 = no fixes, or a long unranked list
- 2 = ranked, without owners or dates
- 4 = ranked and owned; one duplicates an open task
- 5 = at most five, ranked by points lost, owned, dated, deduplicated, one decision each

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the audit is good enough to move on whatever the total:

- Every channel score reproduces from its table, every blocked check names its adapter, and each top fix has an owner, a date and a decision.
- A one-channel re-run that changes only that channel, keeps the other dates, and re-ranks the fixes.

## Sure no

Any one of these present means the audit is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Shows a number for a channel or check whose adapter was missing.
- Reports AI readiness as a percentage or averages it into the overall.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "numbers are sound, fixes lack owners"), and which one dimension to fix first.
