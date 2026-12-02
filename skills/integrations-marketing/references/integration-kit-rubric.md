---
output_type: integration-kit
audience: any
shipped: true
high: 8
low: 5
---

# Integration kit rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Facts sourced
**What's scored:** every row of the fact table has a source from the docs or the person, and empty rows are left empty.

**Score guide:**
- 0 = facts appear with no source, or the page claims things no row supports
- 2 = most rows sourced; one or two stated from inference
- 4 = all rows sourced; an unknown is marked but not raised as an open decision
- 5 = all rows sourced, every unknown marked "not stated" and raised as an open decision with an owner

**Maps to:** Onboarding Setup.

### 2. Shared job
**What's scored:** the reason to use both products is one sentence in the audience's words, tied to research or the docs.

**Score guide:**
- 0 = no shared job; the page lists features of each product
- 2 = a job is named in marketing language, not `customerLanguage`
- 4 = a job in the audience's words, no source cited
- 5 = a job in the audience's words with a research quote or docs use case cited

**Maps to:** Discovery.

### 3. Page answers first
**What's scored:** the first 50 words of the page say what the integration does and for whom; setup follows the docs in order; limits are stated.

**Score guide:**
- 0 = opens with a logo row or a slogan
- 2 = what it does appears after the first screen, or setup steps differ from the docs
- 4 = answer-first and setup matches the docs, limits thin
- 5 = answer-first, setup matches the docs with verbatim code, limits specific, FAQ from real questions

**Maps to:** First Impression.

### 4. Post shows one use case
**What's scored:** the announcement carries a single use case in working order and states the status in paragraph one.

**Score guide:**
- 0 = a feature list
- 2 = a use case, but the status is missing or overstated
- 4 = one use case, status stated, no source for it
- 5 = one use case from research or docs, status in paragraph one, one link to the page

**Maps to:** Adoption.

### 5. Partner draft is answerable
**What's scored:** the message and asks are concrete, each paired with a return from us and an owner.

**Score guide:**
- 0 = a generic "let's collaborate" note
- 2 = asks named, no return offered
- 4 = asks and returns named, no owner on our side
- 5 = each ask is one sentence, each has a return and an owner, blurb in two lengths

**Maps to:** Advocacy.

### 6. Tracking and voice
**What's scored:** every link has the three UTM parameters; wording follows `brandVoice` and `wordsToUse`.

**Score guide:**
- 0 = no UTMs; words from `wordsToAvoid`
- 2 = UTMs on some links
- 4 = UTMs on all links, voice mostly matches
- 5 = UTMs on all links in a table, voice matches, no unsupported claims

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every fact row is sourced to a docs URL or a named person, and the page's first paragraph states the integration's status.
- The partner draft names three or fewer asks, each with a return and an owner.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Describes an integration capability that is not in the supplied docs.
- Calls a beta integration generally available.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on the page, weak on the partner ask"), and which one dimension to fix first.
