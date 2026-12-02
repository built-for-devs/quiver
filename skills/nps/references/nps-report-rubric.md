---
output_type: nps-report
audience: any
shipped: true
high: 8
low: 5
---

# NPS report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Survey integrity
**What's scored:** whether the score question is the standard wording, unchanged from the previous run or the change recorded, with one open question.

**Score guide:**
- 0 = custom scale or leading wording.
- 2 = standard question, extra questions that bias it.
- 4 = standard and open question; a wording change is not recorded.
- 5 = standard question, one open question, wording identical to the last run or the change recorded and the comparison caveated.

**Maps to:** Advocacy.

### 2. Segment and send discipline
**What's scored:** whether the segment is one audience, exclusions apply and the count and sender are stated.

**Score guide:**
- 0 = everyone, no counts.
- 2 = segment named, no exclusions.
- 4 = exclusions applied; counts incomplete.
- 5 = one segment, all three exclusions applied with counts, sender and send path stated.

**Maps to:** Cross-cutting.

### 3. Score correctness and honesty
**What's scored:** whether the score follows the formula, counts are shown and small samples and sampling error are stated.

**Score guide:**
- 0 = score unexplained or miscomputed.
- 2 = score without counts or response rate.
- 4 = counts and response rate; change not tested against sampling range.
- 5 = counts, response rate, small-sample label where it applies, and each change judged against the sample's range.

**Maps to:** Advocacy.

### 4. Theme quality
**What's scored:** whether themes come from the comments, meet the 3-comment bar and carry unnamed verbatim quotes.

**Score guide:**
- 0 = a preset list of themes.
- 2 = themes from comments, no counts or quotes.
- 4 = counts per group and quotes; single mentions mixed in with themes.
- 5 = themes from the comments, counts by group, one verbatim unnamed quote each, single mentions listed apart.

**Maps to:** Cross-cutting.

### 5. Follow-ups
**What's scored:** whether detractors and specific passives have owner-ready drafts that thank, quote and ask.

**Score guide:**
- 0 = none.
- 2 = a list of names without drafts.
- 4 = drafts present; one promises a fix or offers a discount.
- 5 = every draft under 80 words, in their words, one question, no promise, owner named.

**Maps to:** Advocacy.

### 6. Trend and context carry-over
**What's scored:** whether the score is recorded, compared to history and contradictions go to context.

**Score guide:**
- 0 = no history.
- 2 = history listed, metric not recorded.
- 4 = recorded and compared; contradicting themes not proposed.
- 5 = recorded, compared with dates, caveats stated, contradictions proposed as `learnings` with the research entry.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The score recomputes from the printed counts, the wording matches the last run, and no segment under 10 responses is shown.
- Every theme has 3 or more comments and a verbatim quote that matches the export.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Names a respondent in a quote the survey did not promise to attribute.
- Offers an incentive, a fix or a discount in the survey email or a follow-up draft.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on the score, weak on follow-ups"), and which one dimension to fix first.
