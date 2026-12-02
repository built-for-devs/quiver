---
output_type: audience-profile
audience: any
shipped: true
high: 8
low: 5
---

# Audience profile rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence and grading
**What's scored:** whether each statement carries an evidence grade, sources are counted as people, and ungraded or hypothesis claims are kept out of the proposal.

**Score guide:**
- 0 = no sources, or statements with no grades
- 2 = sources listed, but several statements ungraded, or two notes from one person counted as two sources
- 4 = every statement graded and linked; grade C items separated; one or two sources not clearly independent
- 5 = sources counted as independent people, every statement graded and linked, grade C items in the validation table with tasks

**Maps to:** Discovery.

### 2. Specificity of who they are
**What's scored:** whether role, seniority, stack, company size, team shape and how they find tools are concrete and observed.

**Score guide:**
- 0 = generic ("developers who value quality")
- 2 = role and company size only
- 4 = role, stack, company size and team shape, with sources for most
- 5 = all six fields concrete, each with a source, and a reader could spot a member of the audience in a list of accounts

**Maps to:** Discovery.

### 3. Their words
**What's scored:** whether the phrases are verbatim, linked to sources and seen in more than one source where possible.

**Score guide:**
- 0 = no phrases, or company paraphrases
- 2 = a few phrases, not linked, or mixed with paraphrase
- 4 = five or more verbatim phrases with links; counts of sources shown
- 5 = verbatim phrases for the problem, the alternatives and the outcome, each linked, with the count of independent sources

**Maps to:** First Impression.

### 4. Jobs, triggers and switching
**What's scored:** whether triggers are events, the job is stated, and what the buyer leaves and what it costs are the buyer's own.

**Score guide:**
- 0 = absent
- 2 = jobs stated, triggers and switching costs missing or generic
- 4 = triggers and jobs stated with sources; switching costs partly in the buyer's terms
- 5 = each trigger is an event with a source; leave, cost and reason-to-switch in the buyer's terms; consistent with `switchingDynamics`

**Maps to:** Onboarding Setup.

### 5. Segmentation judgment
**What's scored:** whether create, revise, split or merge is justified by words, job and decider, and anti-personas are defined by value gap, not dislike.

**Score guide:**
- 0 = no reasoning for the job; anti-personas missing
- 2 = job stated without evidence; anti-personas listed without signals
- 4 = job justified on at least two of words, job and decider; anti-personas with distinguishing signals
- 5 = job justified on all three tests; anti-personas each with signal, objection link and evidence; effect on other audiences stated

**Maps to:** Cross-cutting.

### 6. Proposal precision
**What's scored:** whether the proposed block is complete, valid, consistent with existing entries and limited to graded statements.

**Score guide:**
- 0 = no block
- 2 = block described, not written, or invalid
- 4 = valid block with keys matching existing entries; minor gaps in the diff
- 5 = valid JSON; keys match existing entries; the complete map is specified; the diff lists every field with current, proposed and evidence; grade C items excluded

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every statement in the proposed block is grade A or B with a linked source, and the JSON block parses.
- The profile's phrases section has five or more verbatim phrases, each with a link, and grade C claims are all in the validation table.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A grade C statement appears in the proposed context block.
- The proposal changes only one entry of a multi-entry `audiences` map and presents it as the complete value.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on their words and anti-personas, weak on how they evaluate"), and which one dimension to fix first.
