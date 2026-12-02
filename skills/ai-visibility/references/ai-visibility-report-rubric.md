---
output_type: ai-visibility-report
audience: any
shipped: true
high: 8
low: 5
---

# AI visibility report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

This scores the report the skill writes, not the brand's visibility. A run where the brand is absent everywhere can still produce a 5 on every dimension. Score each dimension 0 to 5 from the report alone, checked against the recorded run. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Numbers trace to the run
**What's scored:** whether every score, rate and count in the report matches what `record_visibility_run` stored for this run.

**Score guide:**
- 0 = figures that do not appear in the recorded run, or no link to the run
- 2 = headline score matches; one or more per-engine or per-group figures do not
- 4 = all figures match; one rate shown without its N of M
- 5 = every figure matches the run and every rate carries its N of M

**Maps to:** Cross-cutting.

### 2. Exclusions handled
**What's scored:** whether `no_answer` and `no_overview` answers are left out of the rates and counted separately, and skipped engines are named with the reason.

**Score guide:**
- 0 = excluded answers counted as misses, or skipped engines not mentioned
- 2 = exclusions applied but not counted in the report
- 4 = exclusions applied and counted; one skipped engine's reason missing
- 5 = exclusions applied and counted per engine; every skipped engine named with its reason

**Maps to:** Cross-cutting.

### 3. Trend is honest
**What's scored:** whether each headline figure is compared with the previous run and the run four weeks back, on the same engines.

**Score guide:**
- 0 = no comparison, or a comparison across different engine lists without saying so
- 2 = compared with the previous run only
- 4 = both comparisons; engine changes noted but not recomputed
- 5 = both comparisons over common engines, with added or dropped engines named

**Maps to:** Discovery.

### 4. Gaps are ranked with evidence
**What's scored:** whether gaps are problem-aware prompts with the brand absent and a competitor named, ranked by engines agreeing, each with the engines and competitors as evidence.

**Score guide:**
- 0 = no gaps section, or gaps include branded prompts
- 2 = gaps listed without engine counts or competitor names
- 4 = ranked with evidence; repeat gaps not marked
- 5 = ranked by engines agreeing, each with competitors named, repeats marked, gaps with an existing slot or pending decision left out

**Maps to:** Discovery.

### 5. Citations lead to action
**What's scored:** whether cited domains and pages are split into ours, competitors' and third party, with the third-party pages that never mention the brand listed as the fastest wins.

**Score guide:**
- 0 = no citations section
- 2 = domains listed, not split
- 4 = split three ways; fastest wins not identified
- 5 = split three ways, ranked by frequency, fastest wins listed with the prompts that cited them

**Maps to:** Discovery.

### 6. Decisions are answerable
**What's scored:** whether each gap carries one `yes_no` decision phrased so a person can answer without opening anything, with the evidence in the line.

**Score guide:**
- 0 = no decisions on a report with gaps, or decisions that bundle several gaps
- 2 = one per gap, phrased as instructions ("consider a page")
- 4 = one per gap, answerable; evidence missing on one
- 5 = one per gap, each "Draft a page for '<prompt>'?" with engines and competitors as evidence

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the report is good enough to move on whatever the total:

- Every figure matches the recorded run, both trend comparisons are present, and every gap has a decision with engine evidence.
- A report with zero gaps whose five sections match the run and whose coverage line names every skipped engine.

## Sure no

Any one of these present means the report is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research, the recorded run or a cited source.
- Counts `no_answer` or `no_overview` as a miss.
- Lists a branded or comparison prompt as a gap.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "accurate on scores, thin on what to do about citations"), and which one dimension to fix first.
