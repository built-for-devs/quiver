---
output_type: docs-review
audience: any
shipped: true
high: 8
low: 5
---

# Docs review rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Doc judged as its type
**What's scored:** that the review names the doc type and the reader's task and judges the doc against them.

**Score guide:**
- 0 = no type named; findings assume a tutorial
- 2 = type named but findings ignore it
- 4 = type and task named; one finding applies the wrong standard
- 5 = type and task named and every finding fits them

**Maps to:** First Value.

### 2. Located findings
**What's scored:** that every finding has a file and line and the quoted text.

**Score guide:**
- 0 = findings with no location
- 2 = locations for some findings
- 4 = every finding located; a few lack the quote
- 5 = every finding has file, line and the quoted text, and repeats are grouped with a count

**Maps to:** Cross-cutting.

### 3. Replacement text
**What's scored:** that each finding carries paste-ready replacement text.

**Score guide:**
- 0 = advice only
- 2 = replacements for half the findings
- 4 = replacements for nearly all; one is advice
- 5 = every finding has replacement text that fits the surrounding doc

**Maps to:** Onboarding Setup.

### 4. Code verified against source
**What's scored:** that code blocks were checked against the source and the result and evidence are recorded.

**Score guide:**
- 0 = code not checked
- 2 = code read for syntax only
- 4 = symbols and flags confirmed against source; unconfirmed blocks not all listed
- 5 = every block confirmed with file and line, or listed as unconfirmed with the reason it was not run

**Maps to:** First Value.

### 5. Consistency evidence
**What's scored:** that term variants are tabulated with the source of truth.

**Score guide:**
- 0 = consistency not addressed
- 2 = a general remark about inconsistent terms
- 4 = variants listed with locations; source of truth missing for one
- 5 = every variant tabulated with where it appears, the source of truth and a recommendation

**Maps to:** Adoption.

### 6. Severity calibration
**What's scored:** that Must fix, Should fix and Nit follow the stated meanings and the verdict follows the rule.

**Score guide:**
- 0 = no severity
- 2 = severity present but a wrong command is a Nit, or nits are Must fix
- 4 = severity right; the verdict rule mis-applied once
- 5 = severity right on every finding and the verdict matches the rule

**Maps to:** Cross-cutting.

### 7. Voice and house rules
**What's scored:** that findings use the repo's style guide and the workspace's voice and wordsToAvoid, and cite them.

**Score guide:**
- 0 = generic style opinions only
- 2 = the voice mentioned but no wordsToAvoid check
- 4 = voice and wordsToAvoid applied; the repo guide not looked for
- 5 = the repo guide located and cited, voice and wordsToAvoid applied, conflicts resolved by the stated rule

**Maps to:** First Impression.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every Must fix has a file, a line, the quoted text, replacement text and a source citation.
- Every code block is confirmed against source or listed as unconfirmed with a reason.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A code block is called correct with no source file cited.
- The review edited the doc or opened a PR.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on location, weak on code verification"), and which one dimension to fix first.
