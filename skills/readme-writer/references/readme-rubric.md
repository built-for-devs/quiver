---
output_type: readme
audience: any
shipped: true
high: 8
low: 5
---

# README rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Path to first success
**What's scored:** that the file leads to a visible result in five commands or fewer, and the choice among options is recorded.

**Score guide:**
- 0 = no first-success path
- 2 = a path of more than eight commands or one that needs unstated tools
- 4 = five to six commands; options not compared
- 5 = five commands or fewer, options compared with reasons, first-success test passed

**Maps to:** First Value.

### 2. Opening
**What's scored:** that the first 50 words say what it is, who it is for and the problem, in the audience's words.

**Score guide:**
- 0 = opens with a logo, badges or a table of contents
- 2 = opens with a description in the product's terms
- 4 = what and who in 50 words; the problem is implied
- 5 = what, who and problem in 50 words or fewer, in `customerLanguage`

**Maps to:** First Impression.

### 3. Command correctness
**What's scored:** that every command and flag is confirmed against the repo.

**Score guide:**
- 0 = commands taken from the old README
- 2 = commands match the manifest but flags are unchecked
- 4 = commands and flags confirmed; one lacks a file and line
- 5 = every command and prerequisite has a source file and line, and unconfirmed ones are left out

**Maps to:** Onboarding Setup.

### 4. Expected output
**What's scored:** that the reader can tell the first success worked.

**Score guide:**
- 0 = no output shown
- 2 = a description of the output
- 4 = the output shown for the last command
- 5 = the full expected output shown, matching what the commands print

**Maps to:** First Value.

### 5. Prerequisites
**What's scored:** that tools, versions and credentials are stated before the first command.

**Score guide:**
- 0 = none
- 2 = tools named without versions
- 4 = tools and versions; the credential is not named
- 5 = tools, versions from the manifest or CI, and the one credential and where to get it

**Maps to:** Onboarding Setup.

### 6. Claims sourced
**What's scored:** that every claim about speed, scale or ease traces to proof points or a cited source.

**Score guide:**
- 0 = unsupported superlatives
- 2 = some claims sourced
- 4 = all claims sourced; the table lists them loosely
- 5 = every claim in the file appears in the claims table with its source

**Maps to:** Discovery.

### 7. Length and scannability
**What's scored:** that the file stays within the limits and sends detail to the docs.

**Score guide:**
- 0 = over 500 lines or a single wall of text
- 2 = over 300 lines
- 4 = within limits; one section carries detail that belongs in the docs
- 5 = within limits, one task per block, detail linked

**Maps to:** Adoption.

### 8. Help and maintenance
**What's scored:** that the reader can find docs, issues, the changelog, contributing and the license.

**Score guide:**
- 0 = no links
- 2 = a docs link only
- 4 = docs, issues and license
- 5 = docs, issues, changelog, where to ask, contributing with the test command, and license

**Maps to:** Advocacy.

## Total

8 dimensions, 40 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every command has a confirming source file and line and the first-success test passes.
- The full expected output is shown and matches the commands.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A command or flag appears that no repo file confirms.
- The PR was opened or merged without a decision answered yes.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on commands, weak on the opening"), and which one dimension to fix first.
