---
output_type: context-proposal
audience: any
shipped: true
high: 8
low: 5
---

# Context proposal rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the proposal and its summary alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence
**What's scored:** whether the rationale cites primary sources that show the change, at the strength the field needs.

**Score guide:**
- 0 = No source, or the source is a draft, a summary or memory.
- 2 = One source cited by name with no id or link, or one source for a positioning or audience change.
- 4 = Sources cited by id or link and they show the change; one claim in the rationale goes beyond them.
- 5 = Every statement in the rationale traces to a cited id or link, and the number of sources meets the field's minimum.

**Maps to:** Cross-cutting.

### 2. Smallest correct change
**What's scored:** whether the op is the narrowest one that makes context right.

**Score guide:**
- 0 = Rewrites a list or replaces a text field to add one fact.
- 2 = Uses `correct` where the current item is incomplete rather than wrong.
- 4 = Right op; a text correction drops a sentence that was still true.
- 5 = `add` for new items, `correct` only for wrong ones, and a text correction keeps everything still true.

**Maps to:** Cross-cutting.

### 3. Item quality bar
**What's scored:** whether each item meets its field's bar: verbatim quotes with source, checkable proof points, testable hypotheses, named competitors.

**Score guide:**
- 0 = A paraphrase in `customerLanguage`, or an adjective as a proof point.
- 2 = Items meet the bar but a source is vague ("a customer call").
- 4 = Every item meets the bar; one `evidence` field doesn't say where to check it.
- 5 = Every item meets the bar and says exactly where it can be checked.

**Maps to:** First Impression.

### 4. No duplication
**What's scored:** whether the proposal avoids restating context, pending proposals and previously rejected changes.

**Score guide:**
- 0 = Restates an existing item, or repeats a rejected change with no new evidence.
- 2 = Overlaps a pending proposal on the same field without saying so.
- 4 = No duplicates; the summary's checks section skips one of the three checks.
- 5 = No duplicates, and the checks section reports context, pending and history.

**Maps to:** Cross-cutting.

### 5. Field fit
**What's scored:** whether the change sits in the field skills read it from.

**Score guide:**
- 0 = A customer quote in `messagingPillars`, or a working preference proposed as context.
- 2 = A belief from one source proposed as positioning instead of a hypothesis.
- 4 = Right field; a vocabulary change touches only one of `wordsToUse` and `wordsToAvoid` where both apply.
- 5 = Right field for every item, with paired fields proposed together.

**Maps to:** Discovery.

### 6. Reviewable in one read
**What's scored:** whether the approver decides from the summary without opening anything else.

**Score guide:**
- 0 = Current text missing, or the proposed text paraphrased.
- 2 = Current and proposed shown; evidence only named, not summarised.
- 4 = Current, proposed and evidence shown; what reads the field missing.
- 5 = Current and proposed quoted exactly, evidence summarised with links, skills that read the field listed.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- An `add` of verbatim customer quotes, each with who, where and date, from a research entry linked by id.
- A `wordsToAvoid` or `wordsToUse` change made on the person's own instruction, with both fields proposed together where both apply.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Calls or recommends `apply_context_update` or `action_proposal`.
- Proposes a positioning, category or audience change on a single source.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong evidence, wrong op"), and which one dimension to fix first. Evidence comes first whenever it scores 2 or lower, because an approver rejects an unsourced proposal however well it is shaped.
