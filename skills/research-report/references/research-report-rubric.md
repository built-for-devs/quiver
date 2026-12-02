---
output_type: research-report
audience: any
shipped: true
high: 8
low: 5
---

# Research report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the report alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Question and fit
**What's scored:** one question the audience cares about, and findings that answer it.

**Score guide:**
- 0 = no question
- 2 = a topic, not a question; findings wander
- 4 = a clear question; one finding is off it
- 5 = a question in the audience's words, every finding answers part of it

**Maps to:** Discovery.

### 2. Data and sample honesty
**What's scored:** n, recruitment, field dates, exclusions and who is missing are stated.

**Score guide:**
- 0 = no n
- 2 = n and a source, no recruitment or exclusions
- 4 = all fields but "not in the sample"
- 5 = every field in the data table, and the limits section repeats the sample's weaknesses in plain words

**Maps to:** Cross-cutting.

### 3. Numbers
**What's scored:** figures computed from rows, with n and intervals; subgroups of 30 or more; no causal words.

**Score guide:**
- 0 = figures without n, or any causal claim from a cross-tab
- 2 = n present; no intervals; a small subgroup reported
- 4 = intervals on every proportion; one comparison made without checking overlap
- 5 = every figure has count, n, percent and interval, every comparison checked, every figure traceable in Sources

**Maps to:** Cross-cutting.

### 4. Findings and charts
**What's scored:** each finding is a claim with a number, a chart spec and a meaning for the reader.

**Score guide:**
- 0 = observations with no numbers
- 2 = numbers with no chart specs
- 4 = chart specs with minor gaps (no source line, bars not from zero)
- 5 = every finding opens with its number, has a complete chart table, and says what it means for the audience

**Maps to:** First Value.

### 5. Candour
**What's scored:** results that cut against the company's position are reported and raised as context proposals.

**Score guide:**
- 0 = contradicting data omitted
- 2 = mentioned in the limits only
- 4 = reported; no context proposal
- 5 = reported as plainly as the favourable findings, with a proposal citing the evidence

**Maps to:** Cross-cutting.

### 6. Landing page and launch plan
**What's scored:** the page copy and the ordered plan are usable by the people who build and run them.

**Score guide:**
- 0 = neither
- 2 = a headline and a list of channels
- 4 = complete page copy; plan lacks owners or skills
- 5 = a page built from the table, a plan with an owner, asset, skill and tracked link for each step

**Maps to:** Acquisition.

### 7. Voice and vocabulary
**What's scored:** `brandVoice`, `wordsToUse`, `customerLanguage`; no `wordsToAvoid`.

**Score guide:**
- 0 = a banned word
- 2 = marketing register around the numbers
- 4 = consistent; a few generic phrases
- 5 = plain statements of fact in the workspace's voice

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every figure has count, n, percent and interval, and a row in Sources.
- The report contains a finding that contradicts a company position and a context proposal for it.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Reports a percentage with no n, or a subgroup under 30 as a finding.
- Quotes a respondent whose entry is not marked publishable.
- Uses a causal word for an association.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "numbers are sound, the page and plan are thin"), and which one dimension to fix first.
