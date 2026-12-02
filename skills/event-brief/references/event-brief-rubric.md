---
output_type: event-brief
audience: any
shipped: true
high: 8
low: 5
---

# Event brief rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Sourced facts
**What's scored:** whether every fact about an event traces to the organizer's page, pasted text or a cited source, and whether missing facts are marked "not stated".

**Score guide:**
- 0 = facts appear with no source, or figures are filled in from memory
- 2 = most facts sourced; one or more attendance or audience claims are unlabeled
- 4 = every fact sourced; organizer claims are labeled; one field is thin
- 5 = every fact has a source and every gap says "not stated"; a reviewer can check each in one click

**Maps to:** Discovery.

### 2. Audience match evidence
**What's scored:** whether the match between the event's attendees and the named audience is argued from evidence (research entries, competitor intel, organizer mix) rather than asserted.

**Score guide:**
- 0 = no argument, or the event is described only by its size
- 2 = match asserted from the event's name or topic
- 4 = match argued from the stated attendee mix and one internal source
- 5 = match argued from the stated mix plus research or intel, with the share of matching attendees computed

**Maps to:** Discovery.

### 3. Mode scoring
**What's scored:** whether attend, speak and sponsor are scored separately with the criteria in the method, each with a one-line basis.

**Score guide:**
- 0 = one score per event, or no scores
- 2 = modes scored but criteria skipped or bases missing
- 4 = every offered mode scored with bases; averages correct
- 5 = every offered mode scored with bases, averages correct, and the recommendation follows the 3.5 rule and the tie rule

**Maps to:** Cross-cutting.

### 4. Cost and cost per matching attendee
**What's scored:** whether costs are itemized, estimates are marked with their basis, and cost per matching attendee is computed where the inputs exist.

**Score guide:**
- 0 = no costs
- 2 = a total with no line items, or estimates unmarked
- 4 = itemized costs, estimates marked; cost per matching attendee missing where it could be computed
- 5 = itemized, estimates marked with basis, cost per matching attendee computed or the missing input named

**Maps to:** Acquisition.

### 5. Skipped options with reasons
**What's scored:** whether events and modes not recommended appear with the criterion that failed.

**Score guide:**
- 0 = no skipped section
- 2 = skipped events listed with no reason
- 4 = reasons given, one is generic
- 5 = every skipped event or mode names the failed criterion and its evidence

**Maps to:** Cross-cutting.

### 6. Owners, deadlines and calendar
**What's scored:** whether each recommended event has a named owner, the first deadline that matters, and a check against the content calendar.

**Score guide:**
- 0 = no owners or dates
- 2 = dates present, owners missing, or no calendar check
- 4 = owners and dates present; calendar check stated
- 5 = owners and dates present, calendar clashes flagged in the row, unassigned owners listed in Open decisions

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every recommended event has all of: a mode score of 3.5 or more with a basis, a named owner, a first deadline and a source for each fact in the fact sheet.
- A prior `event-roi` verdict for the same event is quoted and the recommendation follows it.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Recommends an event with no evidence the audience attends.
- Recommends a mode whose average is below 3.5 without saying so.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on facts, weak on costs"), and which one dimension to fix first.
