---
output_type: ai-visibility-prompt-set
audience: any
shipped: true
high: 8
low: 5
---

# AI visibility prompt set rubric

Scores the prompt set draft that `write-set` saves (`prompt-set-template.md`). A run's report is scored with `ai-visibility-report-rubric.md`. Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the draft alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Problem-aware weight
**What's scored:** whether about half the set is problem-aware prompts in the audience's words, with no brand or competitor term.

**Score guide:**
- 0 = no problem-aware prompts, or brand terms in them
- 2 = problem-aware prompts present but a minority, or written in the brand's words
- 4 = about half the set, every one free of brand and competitor terms
- 5 = as 4, plus each prompt names the `coreProblem` phrase, `customerLanguage` entry or research quote it came from

**Maps to:** Discovery.

### 2. Match lists traced
**What's scored:** whether brand terms, competitor terms and domains come from context and `list_competitors`.

**Score guide:**
- 0 = an invented competitor or a missing brand term
- 2 = lists present without sources
- 4 = every term traced to its context field or `list_competitors`
- 5 = as 4, plus the spellings an assistant might use for the brand

**Maps to:** Cross-cutting.

### 3. Comparison and branded coverage
**What's scored:** whether every listed competitor has a comparison prompt and the branded prompts are neutral.

**Score guide:**
- 0 = no comparison or branded prompts
- 2 = some competitors missing, or leading branded prompts
- 4 = one comparison prompt per competitor; neutral branded prompts
- 5 = as 4, plus comparison prompts phrased the way a buyer asks

**Maps to:** Discovery.

### 4. Run plan
**What's scored:** whether the approver can see what a run costs and which engines it reaches.

**Score guide:**
- 0 = no run plan
- 2 = engines listed with no call counts
- 4 = calls per run for each path, skipped engines with reasons
- 5 = as 4, plus a count that matches prompts times engines plus one scoring call per answer

**Maps to:** Cross-cutting.

## Total

4 dimensions, 20 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- About half the set is problem-aware with no brand or competitor term, and every match-list term is traced.

## Sure no

Any one of these present means the output is an automatic low:

- A brand or competitor term in a problem-aware prompt.
- A competitor term not in `list_competitors`.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "well traced, light on problem-aware prompts"), and the one dimension to fix.
