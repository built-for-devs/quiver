---
output_type: video-transcript
audience: any
shipped: true
high: 8
low: 5
---

# Video transcript rubric

Scores a transcript saved as its own artifact (`video-transcript-template.md`). The summary that links it is scored with `video-summary-rubric.md`. Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the transcript alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Complete
**What's scored:** whether the transcript covers the whole video and marks what the source dropped.

**Score guide:**
- 0 = truncated, or gaps filled with guessed words
- 2 = whole video, gaps unmarked
- 4 = whole video, every gap marked with its time range
- 5 = as 4, plus the transcript source stated in the title block

**Maps to:** Step 5.

### 2. Faithful
**What's scored:** whether the words are the speakers' own, cleaned only of caption artifacts.

**Score guide:**
- 0 = paraphrased or summarised
- 2 = rolling captions left duplicated
- 4 = clean, verbatim text
- 5 = as 4, plus speakers named where the source gives them

**Maps to:** Step 5.

### 3. Citable
**What's scored:** whether a reader can cite any line by timestamp and find the summary.

**Score guide:**
- 0 = no timestamps
- 2 = timestamps on some paragraphs
- 4 = a timestamp on every paragraph
- 5 = as 4, plus the summary artifact's link in the title block, added by the `update_artifact` call that adds the summary's `url`

**Maps to:** Step 6.

## Total

3 dimensions, 15 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The whole video, verbatim, with a timestamp on every paragraph and every gap marked.

## Sure no

Any one of these present means the output is an automatic low:

- Words the speakers did not say.
- A summary in place of the transcript.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "complete, untimed"), and the one dimension to fix.
