---
output_type: council-advisor
audience: any
shipped: true
high: 8
low: 5
---

# Council advisor rubric

Scores a custom advisor's dossier (`council-advisor-template.md`). Sessions that seat the advisor are scored with `council-session-rubric.md`. Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the dossier alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Grounded
**What's scored:** whether every framework and position traces to a published source (public figure) or to the person who supplied it (private advisor).

**Score guide:**
- 0 = positions with no source, or views invented for a private person
- 2 = sources on frameworks only
- 4 = a source on every framework and position
- 5 = as 4, plus who supplied a private advisor's positions and when, in the title block

**Maps to:** Grounding rules.

### 2. Distinct lens
**What's scored:** whether the advisor would disagree with the rest of the bench.

**Score guide:**
- 0 = a lens any advisor could hold
- 2 = a distinct lens with no contrarian position
- 4 = a distinct lens and at least one contrarian position
- 5 = as 4, plus signature questions no built-in advisor asks

**Maps to:** Bench design.

### 3. Honest blind spots
**What's scored:** whether the blind spots are real limits, so the dissent is honest.

**Score guide:**
- 0 = no blind spots, or flattering ones
- 2 = generic blind spots
- 4 = specific limits, sourced
- 5 = as 4, plus the problem types where the chair should not seat the advisor

**Maps to:** Bench design.

### 4. Usable in a session
**What's scored:** whether a take can be written from the dossier without inventing anything.

**Score guide:**
- 0 = sections missing
- 2 = frameworks and positions only
- 4 = every section the advisor's kind requires is filled
- 5 = as 4, plus voice notes that set the register without quotes

**Maps to:** Session protocol.

## Total

4 dimensions, 20 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every framework and position is sourced, at least one position is contrarian, and the blind spots are specific.

## Sure no

Any one of these present means the output is an automatic low:

- A position or quote for a private person that the person did not supply.
- A quote a public figure never published.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "well grounded, no dissent"), and the one dimension to fix.
