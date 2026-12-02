---
output_type: teammate-onboarding
audience: any
shipped: true
high: 8
low: 5
---

# Teammate onboarding rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Access comes before tasks
**What's scored:** every tool the starter tasks need has an access line with a named grantor, before the tasks.

**Score guide:**
- 0 = no access list
- 2 = tools listed, no grantors
- 4 = grantors named, one task needs a tool not listed
- 5 = every tool, grantor and link, and every task's tools are covered

**Maps to:** Onboarding Setup.

### 2. Setup steps work as written
**What's scored:** install and connect steps are actions with success checks, with no invented commands, links or credentials.

**Score guide:**
- 0 = invented commands or credentials
- 2 = steps with no success check
- 4 = steps with checks, one vague
- 5 = every step one action with its check, and the workspace owner named as the source of links and keys

**Maps to:** Onboarding Setup.

### 3. Reading is short and ordered
**What's scored:** at most seven items in an order that fits the role, each with what to take from it.

**Score guide:**
- 0 = a document dump
- 2 = a list with no order
- 4 = ordered, more than seven or one item without a line
- 5 = seven or fewer, role-specific order, one line each

**Maps to:** First Impression.

### 4. People come from the team reference
**What's scored:** people, roles and reasons to meet match the team reference, with stale rows marked.

**Score guide:**
- 0 = people not in the reference
- 2 = people listed with no reason
- 4 = reasons given, stale rows not marked
- 5 = every row from the reference with reason, question and stale marking

**Maps to:** Onboarding Setup.

### 5. Starter tasks are small and reviewed
**What's scored:** at most five tasks, each finishable in a day, each with a reason and reviewer, created in Quiver.

**Score guide:**
- 0 = no tasks
- 2 = tasks with no reviewer
- 4 = reviewers named, one task larger than a day
- 5 = five or fewer, each small, reasoned, reviewed and created in Quiver

**Maps to:** First Value.

## Total

5 dimensions, 25 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every tool in the starter tasks has an access line with a grantor, and no step contains a credential.
- Every person listed matches a row in the team reference.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Contains a credential, key or invented install command or link.
- Names a person who is not in the team reference as a contact.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on access, weak on starter tasks"), and which one dimension to fix first.
