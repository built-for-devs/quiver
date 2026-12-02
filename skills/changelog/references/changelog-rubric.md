---
output_type: changelog
audience: any
shipped: true
high: 8
low: 5
---

# Changelog rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Accuracy against the diff
**What's scored:** that each entry's names, defaults and behaviour are confirmed in the diff.

**Score guide:**
- 0 = entries copied from PR titles with no diff check
- 2 = some entries checked
- 4 = every entry checked; one lacks a file and line
- 5 = every entry has a file and line in the verification table, and unconfirmed claims are removed

**Maps to:** Adoption.

### 2. User-facing selection
**What's scored:** that user-facing changes are in the entry and internal ones are not, with the calls visible.

**Score guide:**
- 0 = commits dumped in order
- 2 = internal changes mixed in, or user-facing ones missing
- 4 = correct split; reasons missing for some rows
- 5 = every change classified with a reason, nothing user-facing missing, nothing internal in the entry

**Maps to:** Cross-cutting.

### 3. Breaking changes
**What's scored:** that breaking changes lead the entry with who is affected, before, after and the action.

**Score guide:**
- 0 = a breaking change is buried or absent
- 2 = flagged without an action
- 4 = flagged first with an action; before and after incomplete
- 5 = first in the entry, each with who, before, after, action and the version

**Maps to:** Expansion.

### 4. Entry quality
**What's scored:** that each entry says what a developer can do or what no longer happens, with exact names and a PR link.

**Score guide:**
- 0 = vague entries ("improvements")
- 2 = specific but without exact names or links
- 4 = exact names; a few lack links or run past 30 words
- 5 = every entry follows the formula, in code format, linked, 30 words or fewer

**Maps to:** First Value.

### 5. Format match
**What's scored:** that the entry reproduces the repo's existing conventions.

**Score guide:**
- 0 = a new format imposed
- 2 = headings match, dates or links differ
- 4 = matches on all but one convention
- 5 = every convention read, recorded and reproduced

**Maps to:** Cross-cutting.

### 6. Version and date
**What's scored:** that the version and date come from the tag and the semver check is reported.

**Score guide:**
- 0 = invented version or date
- 2 = version from the tag, date guessed
- 4 = both from the tag; semver not checked
- 5 = both from the tag, semver checked, any mismatch raised with the entry behind it

**Maps to:** Onboarding Setup.

### 7. Voice
**What's scored:** that the text is plain, free of hype and of `wordsToAvoid`, and uses the audience's terms.

**Score guide:**
- 0 = hype or banned words throughout
- 2 = a few promotional phrases
- 4 = plain; one term the audience does not use
- 5 = plain, in the audience's terms, nothing from `wordsToAvoid`

**Maps to:** Advocacy.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every entry line has a confirming file and line, and every Breaking change has an action.
- The Classification table accounts for every merged PR in the range.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- An entry describes behaviour that the diff does not contain.
- A Breaking change appears under a non-breaking heading.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on accuracy, weak on breaking-change actions"), and which one dimension to fix first.
