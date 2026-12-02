---
output_type: content-draft
audience: any
shipped: true
high: 8
low: 5
---

# Content draft rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the draft alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Thesis and reader
**What's scored:** whether the piece makes one arguable claim for one named reader and answers a question that reader asks.

**Score guide:**
- 0 = no claim, or the piece addresses everyone
- 2 = a topic stated as a claim; the reader is a role with no question
- 4 = one clear claim and reader; the question is paraphrased, not in the reader's words
- 5 = a claim a reasonable reader could dispute, and the reader's question in `customerLanguage` is answered by the end

**Maps to:** Discovery.

### 2. Specificity
**What's scored:** concrete examples, commands, names and numbers in place of general statements.

**Score guide:**
- 0 = general statements only
- 2 = one example, generic
- 4 = a worked example the reader could reproduce, with minor gaps
- 5 = a worked example with commands or data that run or check as written, and each section carries something only this product's team would know

**Maps to:** First Impression.

### 3. Claims sourced
**What's scored:** every figure, name, date, comparison and product behaviour traces to a source.

**Score guide:**
- 0 = most claims unsourced
- 2 = several claims with no row in the evidence table
- 4 = every claim sourced; one source supports a weaker claim than the sentence makes
- 5 = every claim sourced and worded no stronger than its source

**Maps to:** Cross-cutting.

### 4. Voice and vocabulary
**What's scored:** fit to `brandVoice`, use of `wordsToUse` and `customerLanguage`, absence of `wordsToAvoid`.

**Score guide:**
- 0 = a banned word, or a register the voice rules out
- 2 = voice drifts between sections; wordsToUse absent
- 4 = consistent voice; one or two phrases a reader would call generic
- 5 = indistinguishable from the workspace's best published posts; the audience's own phrases appear

**Maps to:** Cross-cutting.

### 5. Structure and scanability
**What's scored:** the reader can find the answer from headings and first sentences, and the format's shape is followed.

**Score guide:**
- 0 = one block of text, or the format's shape absent
- 2 = headings exist but say little ("Overview", "Conclusion")
- 4 = headings state the point; one section runs long
- 5 = reading only headings and first sentences gives the argument

**Maps to:** First Impression.

### 6. Next step
**What's scored:** one action, matched to the journey stage, with one link.

**Score guide:**
- 0 = no next step, or five
- 2 = a generic "learn more"
- 4 = one step matched to the stage; link text vague
- 5 = one step the reader can take in a minute, with a link that lands where the text says

**Maps to:** Acquisition.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every claim has a row in the evidence table and the thesis is one sentence a reader could disagree with.
- Every code block runs as written and the post states the expected result.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Contains a placeholder such as "[stat here]" or "TBD".
- Describes the product's behaviour with no documentation or proof point behind it.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on specificity, weak on the next step"), and which one dimension to fix first.
