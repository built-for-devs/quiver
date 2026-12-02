---
output_type: newsletter
audience: any
shipped: true
high: 8
low: 5
---

# Newsletter rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the issue alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Subject and preview
**What's scored:** the subject is specific to the lead, short, and kept; the preview adds to it.

**Score guide:**
- 0 = generic ("Newsletter 15"), or a banned word
- 2 = specific but over 50 characters, or a preview that repeats the subject
- 4 = specific, short, preview adds; the options are close variants
- 5 = three distinct options, the recommended one names the lead's subject, preview adds a second reason to open

**Maps to:** First Impression.

### 2. Selection
**What's scored:** items are new in the period, relevant to the audience, linkable, and left-out items are listed with the failing test.

**Score guide:**
- 0 = items with no relation to the period or the audience
- 2 = filler items to reach a length
- 4 = every item passes the tests; the left-out table is incomplete
- 5 = every item passes, the lead is the highest-value item without the product, and left-out items are listed with reasons

**Maps to:** Retention.

### 3. Substance
**What's scored:** each item gives the reader something usable in the email itself.

**Score guide:**
- 0 = headlines and links only
- 2 = summaries that restate the linked post's title
- 4 = a usable point in most items; one is a teaser
- 5 = the lead and each item deliver a finding, procedure or answer in the text

**Maps to:** Adoption.

### 4. Voice and vocabulary
**What's scored:** `brandVoice`, `wordsToUse`, `customerLanguage`; no `wordsToAvoid`.

**Score guide:**
- 0 = a banned word
- 2 = marketing register throughout
- 4 = consistent; a few generic phrases
- 5 = reads as one person writing to the list

**Maps to:** Cross-cutting.

### 5. Claims
**What's scored:** every figure, name and comparison traces to a source in the table and is worded no stronger than it.

**Score guide:**
- 0 = an invented claim
- 2 = a claim not in the source it links
- 4 = all sourced; one strengthened in shortening
- 5 = all sourced and worded to their sources

**Maps to:** Cross-cutting.

### 6. Links and next steps
**What's scored:** one tracked link per item with complete UTMs, and a clear next step.

**Score guide:**
- 0 = untracked links
- 2 = tracked links, several per item
- 4 = one tracked link per item; the next step vague in one item
- 5 = one tracked link per item with all four parameters, and each item names the next step in its last sentence

**Maps to:** Acquisition.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every item passes the four selection tests and every claim has a source row.
- Every link has all four UTM parameters and the subject names the lead's subject.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Includes an item that is not from the period and is not labelled as a reference.
- Has more than one link in an item.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong lead, thin items"), and which one dimension to fix first.
