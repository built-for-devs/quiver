---
output_type: research-synthesis
audience: any
shipped: true
high: 8
low: 5
---

# Research synthesis rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Dimensions come from the method in `SKILL.md`: the extraction framework, the synthesis steps and the research quality guardrails.

## Dimensions

### 1. Evidence base
**What's scored:** whether the sources are counted, dated and independent, and whether any segment is judged on fewer than five data points.

**Score guide:**
- 0 = no source list, or conclusions drawn from one or two items
- 2 = sources listed without counts or dates, or segments with fewer than five data points still produce conclusions
- 4 = counts, types and dates stated; thin segments flagged; sources older than 12 months marked
- 5 = a reader can tell how many independent items stand behind each theme and which segments are too thin to use

**Maps to:** Cross-cutting.

### 2. Confidence labels
**What's scored:** that every insight carries High, Medium or Low confidence, applied by the stated criteria (independent sources, unprompted, consistent across segments).

**Score guide:**
- 0 = no confidence labels
- 2 = labels present but not tied to source counts, or everything is High
- 4 = labels follow the criteria with minor mismatches
- 5 = each label can be checked against the source count and the prompted or unprompted note beside it

**Maps to:** Cross-cutting.

### 3. Extraction completeness
**What's scored:** that each asset was read for jobs to be done (functional, emotional, social), pains, trigger events, desired outcomes, vocabulary and alternatives considered, including doing nothing.

**Score guide:**
- 0 = summary of what was said, no extraction categories
- 2 = pains and quotes only
- 4 = five of the six categories, each with evidence
- 5 = all six categories, with the trigger event and the alternatives named per segment

**Maps to:** Discovery.

### 4. Verbatim language
**What's scored:** exact customer words with source, URL or document, date and a profile signal.

**Score guide:**
- 0 = paraphrase only
- 2 = quotes present but cleaned up, or missing source or date
- 4 = exact quotes with source and date, missing a profile signal on some
- 5 = every quote is exact, traceable to a URL or document, dated and tagged by role or segment

**Maps to:** First Impression.

### 5. Synthesis and segmentation
**What's scored:** themes clustered and ranked by frequency times intensity, split by customer profile, with contradictions between words and behavior flagged.

**Score guide:**
- 0 = a list of observations in the order they were read
- 2 = themes named, no ranking, no segment split
- 4 = ranked themes, segment differences noted, contradictions listed
- 5 = ranking shows the arithmetic, segments change the conclusion where they should, churn or loss reasons are split by cause rather than averaged

**Maps to:** Adoption.

### 6. Bias and gaps
**What's scored:** that source bias is named (reviewers, tickets, forums) and that the gap list says what to ask or read next, with a method and an owner.

**Score guide:**
- 0 = no bias statement, no gaps
- 2 = generic caveats ("sample is small")
- 4 = source-specific bias named and a gap list with methods
- 5 = each gap has a method, a segment to recruit or a source to mine, and an owner; bias is applied to the conclusions, not only stated

**Maps to:** Cross-cutting.

### 7. Implications and context routing
**What's scored:** that each theme states what it means for messaging, product or positioning, and that supported changes become context proposals with complete values.

**Score guide:**
- 0 = no implications
- 2 = implications stated as general advice
- 4 = implications per theme; proposals for context fields with evidence
- 5 = every proposal cites a research entry or quote, repeats no existing item, and excludes Low-confidence themes

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every theme has a confidence label, a source count and at least two exact dated quotes.
- Every context proposal cites a research entry and is built from Medium or High themes only.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A persona is built from fewer than five independent data points without being marked provisional.
- A quote is paraphrased or given without a source.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on verbatim language, weak on segmentation"), and which one dimension to fix first.
