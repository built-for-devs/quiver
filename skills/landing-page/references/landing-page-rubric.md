---
output_type: landing-page
audience: any
shipped: true
high: 8
low: 5
---

# Landing page rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. One job and message match
**What's scored:** one audience, one primary action, and a first screen that continues the promise of the traffic source.

**Score guide:**
- 0 = two or more equal goals, or no traffic source stated.
- 2 = one goal, but the first screen makes a different promise than the source.
- 4 = one goal and a matching first screen; the source is paraphrased rather than quoted.
- 5 = one goal, the source's promise quoted in the brief, and the headline continues it in the same words.

**Maps to:** First Impression.

### 2. Visitor language
**What's scored:** headline, problem and objections use the audience's own words from `customerLanguage`, research or quotes.

**Score guide:**
- 0 = headline describes the product's features in category terms.
- 2 = one line in the visitor's words; the rest is product language.
- 4 = headline and problem in the visitor's words; some sections drift.
- 5 = every section uses phrases traceable to research or quotes, and the objections table cites them.

**Maps to:** Discovery.

### 3. Objection coverage
**What's scored:** ranked objections, each answered with a section and a source; gaps are named.

**Score guide:**
- 0 = no objections section on a long page.
- 2 = objections listed without answers, or answers without evidence.
- 4 = top objections answered with evidence; the ranking is not justified.
- 5 = ranked by evidence, each answered with a source, gaps labelled as gaps, and honest limits stated.

**Maps to:** Onboarding Setup.

### 4. Proof honesty
**What's scored:** every figure, quote and logo traces to `proofPoints`, quotes or a cited source with permission for this use; gaps are labelled and tasked.

**Score guide:**
- 0 = an invented or unsourced proof element.
- 2 = sourced, but a quote or figure is used beyond its permitted use.
- 4 = all sourced and permitted; a gap has no task.
- 5 = all sourced and permitted, each gap labelled with what fills it and a task created.

**Maps to:** Cross-cutting.

### 5. Call to action clarity
**What's scored:** the primary action is a verb plus what the visitor gets, repeated, with no competing exits.

**Score guide:**
- 0 = no clear action, or "Submit".
- 2 = one action, but competing links of equal weight.
- 4 = clear action, repeated; the secondary action is not subordinate.
- 5 = clear verb plus outcome, repeated on the first screen and the end, one subordinate secondary link at most.

**Maps to:** Onboarding Setup.

### 6. Developer credibility
**What's scored:** the page shows the real thing early (command, code, screenshot), samples are marked verified or unverified, and limits are stated plainly.

**Score guide:**
- 0 = no artifact of the product; claims only.
- 2 = a sample that is not from docs and is not marked.
- 4 = a sample from docs, marked; limits stated once.
- 5 = a sample from docs marked verified, shown above the fold or in step one, with limits stated where they apply.

**Maps to:** First Value.

### 7. Find-ability and tracking
**What's scored:** title and meta within limits, a standalone offer sentence, events defined, a baseline cited or "no baseline".

**Score guide:**
- 0 = absent.
- 2 = metadata present, no events.
- 4 = metadata and events; baseline missing without saying so.
- 5 = metadata within limits, a standalone sentence, three events, UTM handling and a cited baseline or "no baseline".

**Maps to:** Acquisition.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- One goal, the traffic source quoted, every proof slot filled with a permitted source, and no open gap.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A proof element is invented to fill a slot.
- The page asks for two equal actions.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on message match, weak on proof"), and which one dimension to fix first.
