---
output_type: dogfooding-report
audience: any
shipped: true
high: 8
low: 5
---

# Dogfooding report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the report alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Plan mode scores dimension 1 and 2 and scales the total.

## Dimensions

### 1. Real work
**What's scored:** whether participants use the product on work that had to be done, with the persona stated.

**Score guide:**
- 0 = staged exercise
- 2 = real task, no persona
- 4 = real task and persona; knowledge gap not stated
- 5 = real task, persona and a stated gap between the participant and the audience

**Maps to:** Adoption.

### 2. Logging discipline
**What's scored:** whether events were logged as they happened, in the shared format, with workarounds recorded.

**Score guide:**
- 0 = no log
- 2 = recollections written afterwards
- 4 = structured log; workarounds missing
- 5 = structured, contemporaneous, with workarounds and `works` rows

**Maps to:** Cross-cutting.

### 3. Finding quality
**What's scored:** whether findings are clustered by cause with occurrences, people, severity and stage.

**Score guide:**
- 0 = list of complaints
- 2 = clustered by person or area
- 4 = clustered by cause; severity or stage missing
- 5 = clustered by cause with occurrences, people, severity, stage and minutes lost

**Maps to:** First Value.

### 4. Tracker dedupe
**What's scored:** whether each finding was checked against the tracker and classified open, regression candidate or new.

**Score guide:**
- 0 = tracker not searched
- 2 = some findings checked
- 4 = all checked; classification missing
- 5 = all checked with links and the correct classification

**Maps to:** Cross-cutting.

### 5. Insider knowledge
**What's scored:** whether findings that depended on team-only knowledge are separated and tied to a gap.

**Score guide:**
- 0 = not considered
- 2 = mentioned in prose
- 4 = separate table; gaps unnamed
- 5 = separate table with what the person knew, where the audience would look, and the gap

**Maps to:** Onboarding Setup.

### 6. Actionability
**What's scored:** whether each new finding has a task with evidence and an owner.

**Score guide:**
- 0 = no tasks
- 2 = tasks without evidence
- 4 = tasks with evidence; owners missing
- 5 = a task per new finding with evidence, tracker match and owner

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every finding shows its tracker match or `none`.
- Every finding names a cause and its occurrence count.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A new ticket proposed without a tracker search.
- A finding with no logged event behind it.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on findings, weak on tracker dedupe"), and which one dimension to fix first.
