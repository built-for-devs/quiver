---
output_type: decision-record
audience: any
shipped: true
high: 8
low: 5
---

# Decision record rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the record alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Framing
**What's scored:** whether the decision is stated as a choice between named options, with stakes, reversibility and a deadline.

**Score guide:**
- 0 = a topic, not a decision ("pricing")
- 2 = a decision stated, but stakes, reversibility or deadline missing
- 4 = one sentence naming the options, with all four title-block fields filled
- 5 = as 4, plus the reversibility judged honestly (a one-way door called one) and the facts table sourced

**Maps to:** Cross-cutting.

### 2. Question triage
**What's scored:** whether the questions applied fit the decision's type, and stay within six to eight.

**Score guide:**
- 0 = all 38 asked, or none
- 2 = the default five only, when the type called for more (a money decision without Q38, Q36 or Q39)
- 4 = six to eight questions, the default five plus the additions the method's table names for this type, and the reason for the picks stated
- 5 = as 4, plus a question dropped from the defaults with a stated reason when it plainly did not apply

**Maps to:** Cross-cutting.

### 3. First instinct and verbatim answers
**What's scored:** whether Q9 was captured before analysis and answers are the person's own words.

**Score guide:**
- 0 = no first instinct, and answers paraphrased into generic language
- 2 = first instinct captured after the analysis, or answers summarized
- 4 = first instinct captured first, answers verbatim
- 5 = as 4, and where the call differs from the first instinct the rationale names why

**Maps to:** Cross-cutting.

### 4. The call
**What's scored:** whether the record states one clear call of the five kinds the method allows.

**Score guide:**
- 0 = no call, or "it depends"
- 2 = a hedged call ("lean toward", "probably")
- 4 = one clear call of the five kinds, with its content (the choice, the pieces, what would change it, or who decides)
- 5 = as 4, plus the rationale ties the call to two or more named answers

**Maps to:** Cross-cutting.

### 5. Revisit and expected outcome
**What's scored:** whether the record can be checked against reality.

**Score guide:**
- 0 = no revisit date and no expected outcome
- 2 = a date without what to look for, or an outcome that cannot be observed
- 4 = a date that follows the method's guide, an observable expected outcome, and a Quiver task created for the revisit
- 5 = as 4, plus the expected outcome names a metric or event already tracked in Quiver

**Maps to:** Cross-cutting.

### 6. Use of context
**What's scored:** whether facts come from Quiver, earlier records and the person, not from the skill's imagination.

**Score guide:**
- 0 = invented figures, customers or history
- 2 = facts used but unsourced, or an earlier record on the same decision ignored
- 4 = every fact sourced; earlier decision records on the same question read and cited for Q11
- 5 = as 4, plus a fact the call settles about the product or market raised as a context proposal

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- First instinct captured before analysis, one clear call, an observable expected outcome and a revisit task in Quiver.

## Sure no

Any one of these present means the output is an automatic low:

- No call, or a hedged call.
- States a figure, customer or event not in context, research, an earlier record or the person's answers.
- In an attended run, the first instinct is missing.
- The record is written to a local file instead of Quiver.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on triage, weak on the expected outcome"), and which one dimension to fix first.
