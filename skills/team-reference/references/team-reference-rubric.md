---
output_type: team-reference
audience: any
shipped: true
high: 8
low: 5
---

# Team reference rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Owners are named
**What's scored:** every person, tool and job has a named owner, and outputs and measures are listed under "owns".

**Score guide:**
- 0 = no owners
- 2 = owners on people only
- 4 = owners on most rows, one blank without a gap entry
- 5 = owners on every row, blanks listed under gaps

**Maps to:** Cross-cutting.

### 2. Reviewers are traceable
**What's scored:** each output type has a primary reviewer and a backup, marked stated or inferred, with inference from decisions only where the rule is met.

**Score guide:**
- 0 = no reviewers
- 2 = reviewers listed without source
- 4 = source shown, an inference below the three-decision minimum
- 5 = source on every row, inference rule respected, "not enough decisions to infer" where it applies

**Maps to:** Cross-cutting.

### 3. Links and access without secrets
**What's scored:** tools have links and access notes with no credentials, and no guessed URLs.

**Score guide:**
- 0 = credentials present or URLs invented
- 2 = tools listed without links
- 4 = links present, one access note missing
- 5 = every tool has link or a stated blank, access note says where access is granted

**Maps to:** Cross-cutting.

### 4. Freshness is visible
**What's scored:** each row has a `last confirmed` date and rows older than 90 days are marked stale.

**Score guide:**
- 0 = no dates
- 2 = dates on some rows
- 4 = dates on all rows, stale rows not marked
- 5 = dates on all rows, stale rows marked, each with a task

**Maps to:** Cross-cutting.

### 5. Adapters and jobs match the workspace
**What's scored:** connected adapters and scheduled jobs reflect what the workspace shows, with "ask the workspace owner" where it cannot be read.

**Score guide:**
- 0 = absent
- 2 = a list not tied to the workspace
- 4 = tied to the workspace, dependencies missing
- 5 = tied to the workspace with owners and dependencies

**Maps to:** Cross-cutting.

## Total

5 dimensions, 25 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every row has an owner or a gap entry, a `last confirmed` date, and no credentials.
- Every reviewer row shows stated or inferred and a confirm task where inferred.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Contains a password, token, recovery code or private phone number.
- A URL, person or reviewer nobody supplied and no record shows.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on people, weak on freshness"), and which one dimension to fix first.
