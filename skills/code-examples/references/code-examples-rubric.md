---
output_type: code-examples
audience: any
shipped: true
high: 8
low: 5
---

# Code examples rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Verification evidence
**What's scored:** that each status rests on a check with its evidence.

**Score guide:**
- 0 = statuses asserted
- 2 = statuses with evidence for the failures only
- 4 = evidence for every status; one run's output not shown
- 5 = static, run and sync results with the command, error text or output for every example

**Maps to:** First Value.

### 2. Status accuracy
**What's scored:** that statuses follow the definitions and unverified is kept apart from current.

**Score guide:**
- 0 = no statuses
- 2 = unverified counted as current
- 4 = definitions followed; one stale labelled broken
- 5 = every status follows its definition and the summary counts match the inventory

**Maps to:** Cross-cutting.

### 3. Change coverage
**What's scored:** that the product's changes since the last verification drive the list of fixes and new examples.

**Score guide:**
- 0 = no link to changes
- 2 = changes mentioned, not mapped to examples
- 4 = renames and removals mapped; new features partly mapped
- 5 = every rename, removal and new feature mapped to an example or a stated reason for none

**Maps to:** Adoption.

### 4. Fix quality
**What's scored:** that fixes are minimal, correct at the target version and explain the cause.

**Score guide:**
- 0 = examples rewritten
- 2 = fixes that do not match the cause
- 4 = minimal fixes with causes; one lacks the pinned version update
- 5 = minimal, applicable diffs, cause cited from the changelog or source, pinned version updated

**Maps to:** Onboarding Setup.

### 5. New example quality
**What's scored:** that new examples teach one concept, run as written and show their output.

**Score guide:**
- 0 = no new examples where features lack them
- 2 = examples that mix concepts or need unstated setup
- 4 = one concept, runnable; expected output missing on one
- 5 = every new example one concept, 40 lines or fewer, credentials from env, expected output stated and observed

**Maps to:** First Value.

### 6. Side-effect safety
**What's scored:** that examples with side effects were not run against anything real.

**Score guide:**
- 0 = an example was run against production
- 2 = side effects not considered
- 4 = side effects considered; one reason not named
- 5 = every skipped example names its side effect and no production key was used

**Maps to:** Cross-cutting.

### 7. Honest coverage
**What's scored:** that checks that could not run are listed with what would unlock them.

**Score guide:**
- 0 = gaps hidden
- 2 = gaps mentioned in passing
- 4 = gaps listed; unlock missing
- 5 = every gap listed with reason and unlock, including rendered pages when no browser adapter is connected

**Maps to:** Expansion.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every Broken example has the error text or source line and a diff that applies.
- Every skipped example names its side effect.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- An example was run with a production key or against production data.
- An example is marked Current with no run and no static check.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on fixes, weak on new-example coverage"), and which one dimension to fix first.
