---
output_type: positioning-memo
audience: any
shipped: true
high: 8
low: 5
---

# Positioning memo rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Evidence base
**What's scored:** whether each option's claims trace to research entries, quotes, competitor intel or `proofPoints`, and whether the memo states what evidence is missing.

**Score guide:**
- 0 = no sources cited, or sources that do not exist in Quiver
- 2 = some sources cited, but the options rest mostly on assertion; gaps not stated
- 4 = every option cites sources; gaps are named, with one or two claims resting on thin evidence
- 5 = every claim in the recommended option links to a source; the memo states how many entries it used and what it lacked

**Maps to:** Discovery.

### 2. Real alternatives
**What's scored:** whether the alternatives list comes from buyer behavior (do nothing, scripts, in-house, platform features, open source) and not only from the competitor list.

**Score guide:**
- 0 = only named competitors, no buyer evidence
- 2 = one or two non-competitor alternatives, with no evidence buyers use them
- 4 = non-competitor alternatives included with evidence; ordered by how often buyers named them
- 5 = alternatives ordered by buyer evidence, each with what buyers like and where it falls short, and competitors with no buyer evidence marked as such

**Maps to:** Discovery.

### 3. Distinct options
**What's scored:** whether the options differ in category, audience slice or leading alternative, and whether the baseline (keep current) is scored.

**Score guide:**
- 0 = one option, or options that are the same position in different words
- 2 = options differ in wording and emphasis, not in category, audience or leading alternative
- 4 = options differ on at least one of the three; baseline present or its absence explained
- 5 = each pair of options differs on a named axis, the baseline is scored on the same criteria, and the memo says what each option loses

**Maps to:** First Impression.

### 4. Scoring honesty
**What's scored:** whether all options are scored on the same five criteria, each score has an evidence sentence, and the recommendation matches the scores or explains why not.

**Score guide:**
- 0 = no scores, or scores with no reasons
- 2 = scores present, reasons missing for several, or the recommendation contradicts the table silently
- 4 = every score has a reason; the recommendation follows the table, with minor uneven treatment of one option
- 5 = every score has an evidence sentence tied to a source; ties are resolved by the stated rule; a mismatch between table and pick is explained in the first line of the recommendation

**Maps to:** Cross-cutting.

### 5. Proof discipline
**What's scored:** whether attributes are marked proven or needs-proof, whether unproven claims stay out of the recommended statement, and whether open claims have an owner and evidence request.

**Score guide:**
- 0 = claims with no proof marking; unproven claims in the statement
- 2 = proof marked for some attributes; unproven claims appear in the recommended statement
- 4 = every attribute marked; the statement uses proven claims only; needs-proof items listed without owners
- 5 = every needs-proof claim has an owner, the evidence that would settle it and a task; the statement uses proven claims only

**Maps to:** First Impression.

### 6. Decision readiness
**What's scored:** whether an approver can answer the `pick_one` decision from the memo alone: options labelled, recommendation first, skipped options with reasons, context changes spelled out.

**Score guide:**
- 0 = no decision, or the options are not labelled
- 2 = decision present, but the approver has to open other documents to choose
- 4 = options labelled and compared; skipped options listed; context changes named but not written in full
- 5 = recommendation in the first sentence of section 1, skipped options with reasons and sources, context changes written as final proposed values, signals that would change the pick listed

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every attribute in the recommended statement links to a `proofPoints` entry or a research entry id, and at least two options differ in category or leading alternative.
- The scoring table covers every option on the same five criteria, each with an evidence sentence, and the pick is the top score.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Fewer than two options, or options that differ only in wording.
- Recommends an option that its own scoring table ranks lower, with no reason given.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on alternatives and scoring, weak on proof discipline"), and which one dimension to fix first.
