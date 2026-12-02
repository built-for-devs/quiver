---
output_type: churn-watch
audience: any
shipped: true
high: 8
low: 5
---

# Churn watch rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence against the account's own range
**What's scored:** whether each signal compares the account to itself, with value, range and period.

**Score guide:**
- 0 = "usage is down" with no numbers, or comparison to the average account.
- 2 = numbers without the account's range.
- 4 = value, range and period; the eight points used are not stated.
- 5 = value, usual range, period and the eight points used, for every signal.

**Maps to:** Adoption.

### 2. Reason on record
**What's scored:** whether the reason is sourced or marked unknown, and never inferred from usage.

**Score guide:**
- 0 = invented reasons.
- 2 = reasons stated without sources.
- 4 = sourced reasons; one inferred from usage shape.
- 5 = every reason has a source (research entry, quote, CRM note, owner), or reads `reason unknown` with a check-in draft.

**Maps to:** Cross-cutting.

### 3. Account context
**What's scored:** whether owner, annual value, renewal date, champion and last contact are present and right.

**Score guide:**
- 0 = names only.
- 2 = owner and value, no renewal or champion.
- 4 = all fields; last contact note missing.
- 5 = all fields plus the last contact note and a check for a conversation already under way.

**Maps to:** Adoption.

### 4. Draft quality
**What's scored:** whether the note leads with the change in their terms, offers one specific help and asks one question without pressure.

**Score guide:**
- 0 = leads with renewal, discount or "we noticed you're not using".
- 2 = generic check-in.
- 4 = leads with the change; help is vague.
- 5 = under 110 words, the change in their terms with the period, one specific help, one easy question, no outcome claims.

**Maps to:** Adoption.

### 5. Exclusions and dedupe
**What's scored:** whether pauses, seasonal dips, accounts in conversation, new accounts, growing accounts and already-raised pairs are excluded with reasons.

**Score guide:**
- 0 = none applied.
- 2 = some applied, none listed.
- 4 = all applied; reasons for some missing.
- 5 = all applied and listed; `last_seen` honored; seasonality checked where a year of data exists.

**Maps to:** Cross-cutting.

### 6. Prioritization, tasks and data honesty
**What's scored:** whether the list is ranked by value at risk, each flagged account has an owner task, and coverage states what was missing.

**Score guide:**
- 0 = unranked; no tasks.
- 2 = ranked without a rule, or tasks missing.
- 4 = ranked by the stated rule with tasks; coverage partial.
- 5 = ranked by value, renewal and signals, one dated owner task each, coverage names skipped accounts and uncomputed signals.

**Maps to:** Revenue (AARRR).

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every flagged account's signals can be re-run from the cited sources and each has a dated owner task.
- The silent rule was applied: no account met the threshold and the output is the one-line statement.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- States a reason for the drop that no source supports.
- A draft leads with the renewal date or offers a discount.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on evidence, weak on the draft's lead"), and which one dimension to fix first.
