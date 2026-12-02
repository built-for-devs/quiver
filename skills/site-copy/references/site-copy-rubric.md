---
output_type: site-copy
audience: any
shipped: true
high: 8
low: 5
---

# Site copy rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Each page is scored on its own.

## Dimensions

### 1. Page job and hero
**What's scored:** whether the page has one job and one primary call to action, and the hero says what it is and for whom in the audience's words.

**Score guide:**
- 0 = no stated job, or several competing calls to action
- 2 = a job stated; the hero needs the category explained, or exceeds the length limits
- 4 = one job, one call to action, hero within limits and in audience terms
- 5 = one job tied to a success measure; hero within limits, understood without explanation, with alternates that differ in claim

**Maps to:** First Impression.

### 2. Fidelity to messaging and voice
**What's scored:** whether pillars, vocabulary and voice follow the messaging doc and context, restated for the visitor's question.

**Score guide:**
- 0 = ignores the messaging
- 2 = uses the vocabulary; copy is pasted from the messaging doc or off voice
- 4 = restated for the page; vocabulary and voice match; minor drift
- 5 = every section answers a visitor question using a pillar and ladder; vocabulary, `customerLanguage` and `brandVoice` followed; nothing from `wordsToAvoid`

**Maps to:** Discovery.

### 3. Claims and proof
**What's scored:** whether every claim and number is in the ledger with proof, a permitted use, a period and a method.

**Score guide:**
- 0 = no ledger
- 2 = ledger covers some claims; numbers without period or method
- 4 = ledger covers all claims; one entry restricted or weak
- 5 = every claim and number has a ledger row with proof, permitted use, period and method; claims that fail are cut

**Maps to:** Cross-cutting.

### 4. Developer credibility
**What's scored:** whether the page shows specifics a developer trusts: named features, real code or interface, numbers with method, limits stated.

**Score guide:**
- 0 = hype and general claims
- 2 = some specifics; superlatives remain
- 4 = specific features and numbers; real code or interface on most sections; limits mostly stated
- 5 = every section has a specific, checkable statement; real code or interface where expected; limits stated where they matter; no superlatives

**Maps to:** First Value.

### 5. Objections and answer-first FAQ
**What's scored:** whether the page answers the objections it raises with proof, and FAQ answers begin with a complete sentence.

**Score guide:**
- 0 = neither present
- 2 = objections named, answers vague; FAQ questions without sources
- 4 = objections answered with proof; FAQ answer-first for most; sources for most questions
- 5 = each objection answered in two sentences with proof or marked open with a task; five to eight sourced FAQ entries, each answer-first and 60 words or fewer for the first answer

**Maps to:** Adoption.

### 6. Structure and publishing readiness
**What's scored:** whether meta lengths, headings, links and the publishing table are correct and the decision can be answered.

**Score guide:**
- 0 = no meta or publishing details
- 2 = meta present, over length; headings out of order; publishing unclear
- 4 = meta within limits; one H1; links valid; publishing table present with minor gaps
- 5 = meta within limits; one H1 and clean hierarchy; descriptive links to existing pages; repository, path and format stated, or the adapter that would unlock them named; decision answerable from the artifact

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every claim and number on the page has a ledger row marked `yes`, and the hero is within its length limits.
- The page has one primary call to action and each FAQ answer's first sentence is complete.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A claim on the page with no ledger row, or a row marked `no`.
- A price or plan name that differs from the pricing page.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on hero and credibility, weak on FAQ and publishing"), and which one dimension to fix first.
