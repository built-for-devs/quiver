---
output_type: dx-note
audience: any
shipped: true
high: 8
low: 5
---

# DX note rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Reproducibility
**What's scored:** that a maintainer can repeat the friction from the steps alone.

**Score guide:**
- 0 = no steps
- 2 = steps with a missing command or setup
- 4 = complete steps; the reproduction was not attempted
- 5 = complete steps, rerun once, with a verdict of reproduced or why not

**Maps to:** Cross-cutting.

### 2. Context completeness
**What's scored:** that the exact command, full failing output, versions and OS are present.

**Score guide:**
- 0 = a description only
- 2 = the command without output, or output without versions
- 4 = command, output and product version; runtime or OS missing
- 5 = command, output, product version, runtime and OS, and the file or URL involved

**Maps to:** Onboarding Setup.

### 3. Redaction
**What's scored:** that nothing sensitive remains and the redactions are listed by type.

**Score guide:**
- 0 = a secret or personal data present
- 2 = redacted in the ticket but present in the saved draft
- 4 = redacted everywhere; the table lacks locations
- 5 = redacted before saving, listed by type and location, no value shown

**Maps to:** Cross-cutting.

### 4. Duplicate check
**What's scored:** that the tracker, tasks and feedback entries were searched with the error text and the key nouns.

**Score guide:**
- 0 = not searched
- 2 = one search on the person's words
- 4 = two searches in the tracker; Quiver not checked
- 5 = two tracker queries, tasks and feedback entries checked, result stated for each

**Maps to:** Adoption.

### 5. Title
**What's scored:** that the title names where, what and when, in 80 characters or fewer.

**Score guide:**
- 0 = a vague label
- 2 = names the area only
- 4 = where and what; the trigger is missing, or the title runs past 80 characters
- 5 = where, what and when, within 80 characters

**Maps to:** First Impression.

### 6. Classification
**What's scored:** that type, stage, severity and new-developer impact are assigned by the definitions.

**Score guide:**
- 0 = none
- 2 = severity only
- 4 = all four fields; a severity inconsistent with its definition
- 5 = all four fields by the definitions, with the reporter's words quoted

**Maps to:** First Value.

### 7. Impact and expectation
**What's scored:** that the ticket says what was expected and what the friction cost, tied to a source.

**Score guide:**
- 0 = neither
- 2 = one of them
- 4 = both; the expectation is not tied to a doc or message
- 5 = both, the expectation tied to the doc or message that set it, the cost in minutes or blocked work

**Maps to:** Expansion.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The steps were rerun and the verdict is recorded, and the output is redacted before saving.
- Both tracker queries are shown with their results and no duplicate exists.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A key, token, cookie, password, customer name or private address remains anywhere in the saved note.
- A ticket was created without a decision answered yes.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on context, weak on the duplicate check"), and which one dimension to fix first.
