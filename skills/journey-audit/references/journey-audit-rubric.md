---
output_type: journey-audit
audience: any
shipped: true
high: 8
low: 5
---

# Journey audit rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Stage coverage
**What's scored:** whether all seven stages appear, each walked, stopped, seeded or listed under Not walked with a reason.

**Score guide:**
- 0 = fewer than five stages appear, or stages are merged
- 2 = seven stages appear but two or more have no steps or no status
- 4 = seven stages with steps and a status; one reason for a skipped step is thin
- 5 = seven stages, every skip explained with what would unlock it

**Maps to:** Cross-cutting.

### 2. Clock discipline
**What's scored:** that start and stop events are defined, times are measured with waits counted, and seeded or stopped stages are labelled.

**Score guide:**
- 0 = no times, or times given as "a few minutes"
- 2 = times for some stages; events not stated
- 4 = times for every walked stage with events; one wait left out
- 5 = every time traceable to a start and stop event, waits included, seeded stages kept out of the total

**Maps to:** First Value.

### 3. Evidence
**What's scored:** that every friction entry has a location, verbatim text and a screenshot reference or URL.

**Score guide:**
- 0 = friction described in general terms
- 2 = locations named, no verbatim text or evidence
- 4 = most entries have location and verbatim text; a few lack a screenshot reference
- 5 = every entry has a URL, the exact on-screen text and evidence a reader can open

**Maps to:** Onboarding Setup.

### 4. Stranger discipline
**What's scored:** that the walk used only what a new developer could reach, and that any outside help is disclosed.

**Score guide:**
- 0 = the walk used internal knowledge without saying so
- 2 = a stranger rule is stated but a step depends on knowledge the page did not give
- 4 = public sources only; one workaround's source not named
- 5 = public sources only, each workaround cited with its URL, seeded states labelled

**Maps to:** First Impression.

### 5. Severity and cause
**What's scored:** that severity follows the scale, causes are hypotheses, and entries with one cause are grouped.

**Score guide:**
- 0 = no severity
- 2 = severity given but not on the scale, or causes stated as fact
- 4 = scale used and causes marked as hypotheses; grouping missed once
- 5 = scale used, causes marked, groups summed, minutes lost per group

**Maps to:** Adoption.

### 6. Claims check
**What's scored:** that each speed or ease claim in context is measured against the same events.

**Score guide:**
- 0 = claims ignored
- 2 = a claim is named but not measured
- 4 = claims measured; events not shown for one
- 5 = each claim has source, events, measured value and a match verdict; contradictions raised as a context proposal

**Maps to:** Discovery.

### 7. Late-stage depth
**What's scored:** that Adoption, Expansion and Advocacy are walked with steps, not summarised.

**Score guide:**
- 0 = the three stages are one paragraph
- 2 = each named, with one or two steps and no times
- 4 = each has steps and times; Expansion or Advocacy stops short without saying why
- 5 = each has steps, times and a stated stopping point at the irreversible edge

**Maps to:** Expansion.

### 8. Fix quality
**What's scored:** that top fixes are ranked by the rule and each names a page, an owner, an effort and the time it removes.

**Score guide:**
- 0 = fixes are general advice
- 2 = fixes named without an owner or the time they remove
- 4 = fixes ranked with owner and effort; time removed missing on one
- 5 = every fix ranked by the stated rule, with page, owner, effort, time removed and the entries behind it

**Maps to:** Cross-cutting.

## Total

8 dimensions, 40 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every stage has a measured time or a stated reason it was not walked, and every Blocker has verbatim text and evidence.
- The first top fix names a URL, an owner and the minutes it removes.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A stage is reported as walked with no steps or times.
- Payment details were entered, or a message or post reached a real person, during the walk.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on evidence, weak on late stages"), and which one dimension to fix first.
