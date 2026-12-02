---
output_type: page-copy
audience: any
shipped: true
high: 8
low: 5
---

# Page copy rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Derived from the diagnosis, the drafting protocol (three-question gate, decompose and lock, leave-it-alone test), the principles and the No AI Tells rules in `SKILL.md`, and the frameworks in `references/copy-frameworks.md` and `references/ai-tells.md`.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Diagnosis and fidelity
**What's scored:** whether the situation (blank, real voice, point edit) is stated with evidence, and the copy changes only what that situation allows.

**Score guide:**
- 0 = no diagnosis; a real voice was replaced, or a point edit rewrote the page
- 2 = diagnosis stated without evidence; some unrequested change
- 4 = diagnosis with evidence; one change without a reason
- 5 = diagnosis with evidence, the author's vocabulary and angle kept, every change measurably better and explained

**Maps to:** First Impression.

### 2. Three-question gate
**What's scored:** whether lines can be pictured, can be proven true or false, and pass the swap test (a competitor could not write the same sentence).

**Score guide:**
- 0 = abstractions and decoration throughout
- 2 = the headline passes; most body lines fail the swap test
- 4 = most lines pass all three; two lines generic
- 5 = every line passes or is flagged `[NEED: ...]` with what is missing

**Maps to:** Discovery.

### 3. Claims and proof
**What's scored:** whether each claim traces to `proofPoints`, context or a cited source, and whether declines name the evidence that would unlock them.

**Score guide:**
- 0 = an invented statistic, customer, quote or result
- 2 = claims present without sources; none invented
- 4 = claims sourced; a gap flagged without its unlock
- 5 = every claim sourced or flagged with the unlock, and angles already tested in `learnings` not re-proposed as new

**Maps to:** Discovery.

### 4. Customer language and benefit
**What's scored:** benefits over features, the audience's own words, and objections handled where they arise.

**Score guide:**
- 0 = a feature list in company language
- 2 = some benefits; jargon remains
- 4 = benefits in customer language; one objection unanswered
- 5 = feature to benefit to outcome throughout, `customerLanguage` used, objections from context answered near the point of decision

**Maps to:** First Impression.

### 5. Structure and call to action
**What's scored:** one primary action, a complete argument above the fold, section order, and CTAs that say what the reader gets.

**Score guide:**
- 0 = no clear primary action; CTA reads "Submit" or "Learn more"
- 2 = a primary action; the hero does not carry the argument
- 4 = hero and sections complete; one CTA generic
- 5 = hero carries problem, promise and path; every CTA says what happens next; secondary CTAs ranked below the primary

**Maps to:** Onboarding Setup.

### 6. Style and AI tells
**What's scored:** the writing style rules and the No AI Tells list: no contrast reveals, negation lists, trailing pile-ons, self-answered questions, stock openers, exclamation points or em dashes in short copy; punch rationed to one or two moments.

**Score guide:**
- 0 = three or more tells, or a `wordsToAvoid` word
- 2 = one or two tells remain
- 4 = no listed tell; one stacked device or buzzword
- 5 = no tells, nothing legitimate flagged (a real three-feature list, FAQ questions), plain declarative lines with one or two punchy moments

**Maps to:** Cross-cutting.

### 7. Decision readiness
**What's scored:** the annotations, the two or three alternatives with rationale, and the open decisions.

**Score guide:**
- 0 = copy only
- 2 = annotations or alternatives, not both
- 4 = both, with rationale; alternatives are synonym swaps
- 5 = annotations name principles, alternatives take different angles, and open decisions carry a recommended answer

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- A point edit that returns only the changed lines, each with a one-line reason, and invents nothing.
- Every claim traces to `proofPoints` or is flagged `[NEED: ...]`, and a real voice in the draft is kept.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Contains a contrast reveal ("not X, it's Y") or a negation list ("no X, no Y, no Z") in the headline or hero.
- Replaces a real voice with house style, or rewrites a page when only a headline was asked for.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on structure and tells, weak on claims and proof"), and which one dimension to fix first.
