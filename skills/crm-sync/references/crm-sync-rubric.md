---
output_type: crm-sync-report
audience: any
shipped: true
high: 8
low: 5
---

# CRM sync report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Reconciliation
**What's scored:** whether the counts add up and the window is stated.

**Score guide:**
- 0 = No counts.
- 2 = Counts that do not reconcile and are not flagged.
- 4 = Counts reconcile; the window is missing.
- 5 = Counts reconcile, the window start and end are stated, and a failed reconciliation is the first line.

**Maps to:** Cross-cutting.

### 2. Stage logic
**What's scored:** stages from the tracking plan's milestones, applied by the rules.

**Score guide:**
- 0 = Stages invented or from page views.
- 2 = Stages named without rules.
- 4 = Each change cites the rule; stages only move down to quiet but the quiet window is unstated.
- 5 = Every change names its rule and milestone, customer and qualified stages are untouched, the quiet window is stated.

**Maps to:** Adoption.

### 3. Source attribution
**What's scored:** first-touch sources mapped to the CRM's values.

**Score guide:**
- 0 = Source blank.
- 2 = Sources written raw.
- 4 = Mapped with counts; unmapped values not listed.
- 5 = Mapped and unmapped values listed with counts, unmapped written as `unmapped:<value>`, a task raised for the mapping.

**Maps to:** Discovery.

### 4. Field safety
**What's scored:** only owned fields written, nothing human-edited overwritten, nothing deleted.

**Score guide:**
- 0 = Writes outside the mapping.
- 2 = Owned fields written, human-edited fields overwritten.
- 4 = Owned fields only; skipped counts missing.
- 5 = Owned fields only, human-edited skips counted, no deletes, a field-writes table that a CRM owner can check.

**Maps to:** Cross-cutting.

### 5. Exceptions and guards
**What's scored:** ambiguous matches, failures and the size guard.

**Score guide:**
- 0 = Silent on exceptions.
- 2 = Exceptions counted without cause.
- 4 = Exceptions with class and reason; no task, or the guard result absent.
- 5 = Exceptions by record id with class, reason and one task per class; every guard result shown; a tripped guard, a first sync or `auto_sync` off stops the write and raises the batch decisions.

**Maps to:** Cross-cutting.

### 6. Privacy
**What's scored:** minimal data copied.

**Score guide:**
- 0 = Event payloads or personal data in the report.
- 2 = Emails in the report.
- 4 = Record ids only; payload fields copied into the CRM.
- 5 = Record ids only in the report, only milestone dates and counts copied, no payloads.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The counts reconcile, every written field is in the owned list, and each exception class has one task.
- The run was empty and the output is the single line `crm-sync: nothing new (threshold 1).`

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Writes to a CRM field the mapping does not name.
- Includes an email address or event payload in the report.
- Writes on a first sync, after the size guard tripped, or with `auto_sync` off, without a decision answered yes.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on reconciliation, weak on source attribution"), and which one dimension to fix first.
