---
output_type: cro-review
audience: any
shipped: true
high: 8
low: 5
---

# CRO review rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Dimensions come from the CRO Analysis Framework, the output format and the page-specific frameworks in `SKILL.md`.

## Dimensions

### 1. Coverage in order of impact
**What's scored:** all seven analysis dimensions are present, with value proposition first.

**Score guide:**
- 0 = fewer than four dimensions
- 2 = four to six dimensions, or the order ignores impact
- 4 = all seven in order
- 5 = all seven in order, each with a finding specific to this page

**Maps to:** First Impression.

### 2. Evidence and basis
**What's scored:** each finding quotes the page or cites data and says whether it was observed or inferred.

**Score guide:**
- 0 = findings are opinions
- 2 = some findings quote the page; none say observed or inferred
- 4 = every finding has evidence and a basis label
- 5 = every finding has evidence and a basis label, and inferred findings name the data that would confirm them

**Maps to:** Cross-cutting.

### 3. Page-type framework applied
**What's scored:** the page type and conversion goal are identified, and the matching framework (homepage, landing, pricing, feature, blog) shapes the findings.

**Score guide:**
- 0 = page type not identified
- 2 = identified, framework not used
- 4 = framework used in the high-impact changes
- 5 = framework used, and message match with the traffic source is checked for paid or email traffic

**Maps to:** Acquisition.

### 4. Prioritization
**What's scored:** quick wins separated from high-impact changes, each with effort, ranked by expected effect on the primary goal.

**Score guide:**
- 0 = one undifferentiated list
- 2 = two lists without effort or ranking
- 4 = two lists with effort and a ranking
- 5 = two lists with effort, ranking, dependencies and no change that needs a redesign in the quick wins

**Maps to:** Activation.

### 5. Test ideas as hypotheses
**What's scored:** each test idea has a hypothesis with a reason, a variant, a primary metric and a source.

**Score guide:**
- 0 = no test ideas
- 2 = ideas without hypotheses or metrics
- 4 = hypotheses with variants and metrics
- 5 = hypotheses with variants, metrics and sources from `experiments.md` or `activeHypotheses`, routed to `artemis:ab-testing` for design

**Maps to:** Activation.

### 6. Copy alternatives in voice
**What's scored:** two or three alternatives per key element, in `brandVoice`, with rationale and only supported claims.

**Score guide:**
- 0 = none
- 2 = alternatives without rationale, or generic button copy such as "Submit"
- 4 = two or three alternatives with rationale in voice
- 5 = alternatives in voice with rationale, using `customerLanguage` and claims from `proofPoints`

**Maps to:** First Impression.

### 7. Objections and trust from context
**What's scored:** objection handling and trust signals draw on `objections`, `proofPoints` and research rather than generic advice.

**Score guide:**
- 0 = generic advice ("add testimonials")
- 2 = names an objection type without a source
- 4 = names objections from context and the page element that should answer each
- 5 = maps each context objection to a page element and a proof point, and flags objections the page leaves unanswered

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every finding has a quoted line or a metric and a basis label.
- Every quick win can be made without a redesign and names where on the page.
- Every test idea has a hypothesis, a variant and a primary metric.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Predicts a conversion lift without a cited source.
- Recommends a change to a page that the review never saw (no URL, screenshot or pasted copy).

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong diagnosis, thin test ideas"), and which one dimension to fix first.
