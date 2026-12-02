---
output_type: feedback-ticket
audience: any
shipped: true
high: 8
low: 5
---

# Feedback ticket rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Problem as title
**What's scored:** whether the title and Problem state what is wrong, and keep the proposed fix apart.

**Score guide:**
- 0 = the title is a feature request or fix
- 2 = the title is a problem but vague ("Retries are bad")
- 4 = a specific problem in six to twelve words; the fix labelled as suggested
- 5 = specific title, Problem in the audience's words, fix labelled and absent from the acceptance

**Maps to:** Adoption.

### 2. Evidence and counts
**What's scored:** whether voices are counted, segments are given and quotes are linked and short.

**Score guide:**
- 0 = no evidence
- 2 = a count but no segment, or quotes with no source
- 4 = count, segment mix and up to three sourced quotes within length
- 5 = also severity per voice and the independence of the voices

**Maps to:** Cross-cutting.

### 3. Acceptance
**What's scored:** whether acceptance outcomes are observable and name an input and an output.

**Score guide:**
- 0 = none, or "fix the bug"
- 2 = outcomes in general terms
- 4 = one to three outcomes, each checkable
- 5 = each outcome has input, output and the condition under which it applies

**Maps to:** First Value.

### 4. Honest unknowns
**What's scored:** whether the ticket states what is not known and refrains from stating cause or timing.

**Score guide:**
- 0 = guesses stated as facts, or promised dates
- 2 = no unknowns listed, no guesses either
- 4 = unknowns listed as answerable questions
- 5 = unknowns tied to what would settle them, with related and closed issues linked

**Maps to:** Cross-cutting.

### 5. Visibility safety
**What's scored:** whether the ticket respects the tracker's visibility and each voice's credit.

**Score guide:**
- 0 = a name, company or private quote in a public tracker
- 2 = no names, but stack plus band could identify a company
- 4 = nothing identifying; credit respected
- 5 = also states in the fields table that the public rule was applied, and why

**Maps to:** Cross-cutting.

### 6. Filing hygiene
**What's scored:** whether duplicates were searched, mapping fields used and the record linked.

**Score guide:**
- 0 = no duplicate search, fields invented
- 2 = a search with no result recorded
- 4 = search recorded, mapped fields, record linked or private id kept
- 5 = near-matches linked as related, closed issues examined, and every field value has a source

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The title is a specific problem, the acceptance has one observable outcome, and the duplicate search is recorded with its result.
- The ticket is a comment on an existing open issue that matches, with the record's evidence added.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Contains a name, email or company in a public tracker.
- Contains a date, a commitment or "we will".
- Was filed with no answered yes decision.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on evidence, weak on acceptance"), and which one dimension to fix first.
