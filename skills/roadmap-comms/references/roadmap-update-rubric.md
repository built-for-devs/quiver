---
output_type: roadmap-update
audience: any
shipped: true
high: 8
low: 5
---

# Roadmap update rubric

Scores the public pieces: the post and the page (`roadmap-update-template.md`). The internal evidence artifact has its own rubric, `roadmap-comms-internal-rubric.md`. Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Shipped means released
**What's scored:** whether every shipped item names a tagged release with a change link, and whether partials are labelled.

**Score guide:**
- 0 = shipped items with no release behind them
- 2 = releases for most items; partials not marked
- 4 = every featured item has its release tag and change link; partials say what is not covered
- 5 = also every item in the other-shipped list and the page's Shipped table links its release

**Maps to:** Adoption.

### 2. No promises
**What's scored:** whether Planned, In progress and Exploring items carry only what the owner marked public, with no dates or commitments the owner did not write.

**Score guide:**
- 0 = dates, promise verbs or vague timing words on items with no owner wording
- 2 = no dates, but verbs promise ("we will add")
- 4 = present-tense descriptions; dates only where the owner supplied them verbatim
- 5 = also the page states the date the owner confirmed it, and its status-changes table matches the statuses shown

**Maps to:** Cross-cutting.

### 3. Counts and credit
**What's scored:** whether every number is a count of developers and credit follows each developer's setting.

**Score guide:**
- 0 = "many developers", or a developer named without credit
- 2 = counts present for some items, vague quantities for others
- 4 = every item with a count states it as a number of developers; only `credit: ok` developers named
- 5 = also quoted words link to the public thread they came from

**Maps to:** Advocacy.

### 4. Usefulness of each item
**What's scored:** whether each featured item says what was asked, what shipped and how to use it, with a command or link that works.

**Score guide:**
- 0 = names the item only
- 2 = what shipped, with no way to use it
- 4 = asked, shipped and try-it present for each featured item
- 5 = try-it commands run as written, and each item links its release

**Maps to:** First Value.

### 5. Honest declines
**What's scored:** whether Not planned items carry the owner's reason in plain words.

**Score guide:**
- 0 = declined items are omitted or have no reason
- 2 = a reason for some
- 4 = every Not planned item has the owner's reason
- 5 = also each reason says what the team does instead or where developers can take the need

**Maps to:** Cross-cutting.

### 6. Voice and restraint
**What's scored:** whether the text uses `brandVoice`, avoids `wordsToAvoid`, and claims about the product come from context.

**Score guide:**
- 0 = hype, superlatives or a word from `wordsToAvoid`
- 2 = neutral but with filler or unsupported claims
- 4 = in voice; every product claim from `proofPoints` or context
- 5 = in voice, uses `wordsToUse` where natural, and could be published without edit

**Maps to:** First Impression.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every shipped item has a release tag and link, every number is a count of developers, and every non-shipped status is written in present tense with no date the owner did not supply.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- States a date, quarter or commitment for an item the owner did not mark with that wording.
- Names a developer who is not `credit: ok`.
- Lists as Shipped an item that is merged and not in a tagged release.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on evidence, weak on try-it commands"), and which one dimension to fix first.
