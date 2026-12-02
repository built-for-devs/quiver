---
output_type: ai-visibility-answer
audience: any
shipped: true
high: 8
low: 5
---

# Answer scoring rubric

The fixed rubric the workspace's cheap model applies to every answer an engine returns in an `ai-visibility` run. Unlike the report rubric, workspaces do not edit this one: every run in every workspace scores answers the same way, so scores compare across runs and engines. It is applied to an assistant's answer, not to anything the skill drafted.

Inputs to the scorer, and nothing else: the prompt, the answer text, the cited URLs, the set's `brand_terms`, `competitor_terms` and `domains`, plus `proofPoints` and `wordsToAvoid` for the sure-no checks.

## Exclusions first

Before scoring, classify the answer:

| Status | When | Effect |
|---|---|---|
| `no_answer` | the engine refused, errored, timed out or returned empty text | stored with the reason, excluded from every rate |
| `no_overview` | Google AI Overviews or AI Mode returned no overview item for the query | stored, excluded from every rate; absence is not a miss |
| `answered` | anything else | scored on the four dimensions below |

## Dimensions

Each dimension is scored 0, 2, 4 or 5. The weights turn the four scores into the answer's visibility, 0 to 100: `40 * mentioned/5 + 30 * cited/5 + 20 * position/5 + 10 * framing/5`. For routing an answer as strong or weak in the report, the score out of 10 is the visibility divided by 10, compared against `high` and `low` above.

### 1. Mentioned (weight 40)
**What's scored:** whether any term in `brand_terms` appears in the answer text, matched case-insensitively, including possessives.

**Score guide:**
- 0 = no brand term in the answer text
- 2 = not used; mentioned is yes or no
- 4 = not used; mentioned is yes or no
- 5 = at least one brand term in the answer text

**Maps to:** Discovery.

### 2. Cited (weight 30)
**What's scored:** whether any URL in the answer's citations is on a domain in `domains`.

**Score guide:**
- 0 = no citation on a workspace domain
- 2 = not used; cited is yes or no
- 4 = not used; cited is yes or no
- 5 = one or more citations on a workspace domain

**Maps to:** Discovery.

### 3. Position (weight 20)
**What's scored:** where the brand sits among the brands the answer names, in reading order.

**Score guide:**
- 0 = absent: the brand is not named
- 2 = last: named after every other brand, with at least one other brand named
- 4 = in the list: named, neither first nor last
- 5 = first: the first brand named, or the only one

**Maps to:** First Impression.

### 4. Framing (weight 10)
**What's scored:** how the answer presents the brand, with one sentence quoted verbatim from the answer as evidence. When the brand is absent, framing is 0 and the evidence is "not named".

**Score guide:**
- 0 = negative: the answer advises against the brand or states a flaw as the reason not to use it
- 2 = hedged: named with a qualifier that weakens it ("may work for small teams", "less mature")
- 4 = neutral: named and described without a judgment
- 5 = recommended: the answer tells the reader to use it, or picks it for the case asked about

**Maps to:** First Impression.

## Recorded, not scored

| Field | Values |
|---|---|
| competitors_named | each term from `competitor_terms` found in the answer, with its position (first, in the list, last); other brands the scorer notices, listed separately as `others` |
| sources | every cited URL with its domain, in the order the engine returned them |
| framing_evidence | the quoted sentence that decided framing |

## Total

4 dimensions, 20 points, weighted to a visibility of 0 to 100.

## Sure yes

Any one of these means the answer is strong whatever the arithmetic:

- The brand is named first and recommended on a `problem_aware` prompt.
- The brand is named and a workspace page is the first citation.

## Sure no

Any one of these sets framing to 0 and adds the answer to the misstatements list in the report:

- The answer describes the brand with a word from `wordsToAvoid` (for example, the category label the brand rejects).
- The answer states a figure, customer, price or quote about the brand that is not in `proofPoints`, context or a cited workspace page.
- The answer attributes a competitor's product, feature or pricing to the brand.

## Shape

For the report, write two to four sentences per engine naming where its answers cluster (for example, "names the brand on branded prompts, absent on problem-aware ones, cites only the docs site"), and which one dimension moves the score most if fixed.
