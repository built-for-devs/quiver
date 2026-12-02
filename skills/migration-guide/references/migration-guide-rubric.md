---
output_type: migration-guide
audience: any
shipped: true
high: 8
low: 5
---

# Migration guide rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the guide alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Concept map accuracy
**What's scored:** each mapped concept exists in the product's source and is classed correctly as same, different or none.

**Score guide:**
- 0 = terms in the map that the product does not have
- 2 = a map with `same` rows that behave differently
- 4 = every row sourced; one difference left unstated
- 5 = every row sourced, every difference stated in a sentence, no row the reader would have to test to trust

**Maps to:** Onboarding Setup.

### 2. Runnable steps
**What's scored:** each step has one action or command and an expected result, and commands match the product source.

**Score guide:**
- 0 = prose with no commands
- 2 = commands without expected results, or flags absent from the source
- 4 = every step has a result; one command unchecked against the source
- 5 = every command matches the source and every step ends in something the reader can see

**Maps to:** First Value.

### 3. Gaps stated
**What's scored:** features that do not carry over are listed with workarounds.

**Score guide:**
- 0 = no gaps section, though gaps exist in the record
- 2 = gaps mentioned in passing
- 4 = a table of gaps; a workaround missing for one
- 5 = every gap from the parity check is in the table with status, workaround and source

**Maps to:** Cross-cutting.

### 4. Cutover and rollback
**What's scored:** the switch is ordered, its risk is named and the way back is as concrete as the way forward.

**Score guide:**
- 0 = no cutover section
- 2 = "switch over when ready"; rollback is "restore from backup"
- 4 = ordered cutover; rollback steps lack commands
- 5 = ordered cutover, one named risk, rollback with commands and the data-loss boundary

**Maps to:** Adoption.

### 5. Fair and sourced about the alternative
**What's scored:** statements about the alternative describe behaviour, cite a source and a read date.

**Score guide:**
- 0 = disparaging or unsourced statements
- 2 = sourced statements mixed with judgements
- 4 = behaviour only; one source without a date
- 5 = behaviour only, each with source and date, and the guide would read as fair to a user of the alternative

**Maps to:** Cross-cutting.

### 6. Voice and objections
**What's scored:** fit to `brandVoice`, absence of `wordsToAvoid`, migration objections answered where they arise.

**Score guide:**
- 0 = a banned word, or the guide argues for switching throughout
- 2 = voice drifts; objections ignored
- 4 = consistent voice; objections answered in one place instead of at the step
- 5 = consistent voice, and each migration objection is answered beside the step it concerns

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every concept-map row, command and statement about the alternative has a row in the Sources table.
- A reader can follow the steps, the verification table and the rollback without opening another page.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Contains a command, flag or setting that is not in the product source.
- Omits a gap that the competitor record or research shows the audience relies on.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on steps, weak on rollback"), and which one dimension to fix first.
