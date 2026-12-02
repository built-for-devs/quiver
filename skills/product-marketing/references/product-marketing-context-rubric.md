---
output_type: product-marketing-context
audience: any
shipped: true
high: 8
low: 5
---

# Product marketing context rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Positioning clarity
**What's scored:** the one-liner, category and business model state what the product is, for whom and against what, in words the audience uses.

**Score guide:**
- 0 = a slogan or a feature list.
- 2 = says what it is but not for whom, or uses category jargon.
- 4 = what, for whom and why different; one phrase is the company's own word, not the customer's.
- 5 = what, for whom and against what, entirely in customer language, each phrase traceable to a quote or research entry.

**Maps to:** Discovery.

### 2. Audience specificity
**What's scored:** audiences are named with what they are measured on, what they fear and the words they use; buying roles are covered for B2B.

**Score guide:**
- 0 = "SMBs" or "marketers".
- 2 = a role and an industry, nothing about stakes.
- 4 = role, stakes and words; buying roles missing or an anti-persona missing.
- 5 = every audience has stakes, words, buying role and the anti-persona, with evidence for each.

**Maps to:** Discovery.

### 3. Problem and cost
**What's scored:** the core problem, why current solutions fall short, and what it costs the customer, with sources.

**Score guide:**
- 0 = no problem stated, or a restated feature.
- 2 = a problem stated, no cost.
- 4 = problem and cost, one source missing.
- 5 = problem, cost in time, money or opportunity, each with a source or labelled "stated".

**Maps to:** First Impression.

### 4. Differentiation backed by proof
**What's scored:** each differentiator pairs with a proof point; unproven ones are labelled.

**Score guide:**
- 0 = adjectives ("powerful", "easy").
- 2 = differentiators with no proof.
- 4 = most differentiators proven; one unlabelled claim.
- 5 = every differentiator paired with evidence, unproven ones marked "claim, unproven".

**Maps to:** Cross-cutting.

### 5. Objections and switching
**What's scored:** objections in the buyer's words with answers and evidence, and the four forces (push, pull, habit, anxiety) with evidence.

**Score guide:**
- 0 = absent.
- 2 = objections listed without answers or forces missing.
- 4 = objections with answers and three forces evidenced.
- 5 = objections with anti-persona, answer and evidence, and all four forces evidenced.

**Maps to:** Onboarding Setup.

### 6. Voice and vocabulary
**What's scored:** voice attributes with what they mean and do not mean, an example line from real copy, words to use and avoid with reasons, and verbatim customer phrases.

**Score guide:**
- 0 = three adjectives.
- 2 = attributes without example lines.
- 4 = attributes with example lines; words to avoid have no reasons.
- 5 = attributes with real example lines, reasons for every avoided word and verbatim customer phrases with their source.

**Maps to:** Cross-cutting.

### 7. Proof discipline
**What's scored:** every proof point has evidence, source, date and permitted use; learnings are specific and carry evidence.

**Score guide:**
- 0 = claims with no evidence.
- 2 = evidence for some; permission not recorded.
- 4 = evidence, source and date for all; permitted use missing.
- 5 = evidence, source, date and permitted use for all; learnings have status and sample size.

**Maps to:** Advocacy.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every proposal row has a rationale that names the research entry, quote or person's own word behind it.
- Every proof point row has a source and a date.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Proposes a list item already present in `get_context`, or proposes a change with no rationale.
- Writes to a local file or calls `apply_context_update`.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on voice, weak on proof"), and which one dimension to fix first.
