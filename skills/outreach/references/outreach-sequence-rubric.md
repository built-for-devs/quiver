---
output_type: outreach-sequence
audience: any
shipped: true
high: 8
low: 5
---

# Outreach sequence rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Segment and trigger
**What's scored:** whether one audience and one trigger define who gets this and why it is relevant to them.

**Score guide:**
- 0 = "engineering leaders"; no trigger.
- 2 = an audience, a trigger that fits only some recipients.
- 4 = one audience and one trigger, source of the trigger named; list source vague.
- 5 = one audience, one trigger, where it shows up, the list's source and size.

**Maps to:** Discovery.

### 2. Problem in their words
**What's scored:** whether touch 1 states the buyer's problem in `customerLanguage` and traces to research.

**Score guide:**
- 0 = opens with the company or the product.
- 2 = a problem named in the product's vocabulary.
- 4 = the problem in the buyer's vocabulary; source not cited.
- 5 = the problem in a quoted or close-paraphrased phrase from a cited research entry, first sentence about the reader.

**Maps to:** First Impression.

### 3. Proof
**What's scored:** whether one proof point cleared for outbound is used accurately and the nearest to the segment.

**Score guide:**
- 0 = no proof, or an uncleared claim.
- 2 = vague proof ("teams like yours").
- 4 = a named `proofPoints` entry, allowed, with its limit unstated.
- 5 = the nearest allowed entry, worded as the entry words it, the distance to the segment stated.

**Maps to:** Cross-cutting.

### 4. Ask and touch design
**What's scored:** whether one ask is repeated and each touch gives a different reason to reply.

**Score guide:**
- 0 = no ask, or touches repeat each other.
- 2 = an ask with several options; touches overlap.
- 4 = one ask; touches differ but one adds nothing.
- 5 = one small ask, four touches with distinct jobs (trigger, proof, objection, close).

**Maps to:** Revenue (AARRR).

### 5. Brevity and plain form
**What's scored:** word limits, plain text and one link at most.

**Score guide:**
- 0 = long, with attachments or images.
- 2 = over the limit in two or more touches.
- 4 = within limits; one touch has two links or a formatted block.
- 5 = every touch within its range, plain text, at most one link, subject names the trigger or problem.

**Maps to:** Adoption.

### 6. Honest variables
**What's scored:** whether each personalization field has a data source and fallback and no line claims knowledge the list lacks.

**Score guide:**
- 0 = invented personalization.
- 2 = fields listed without sources.
- 4 = sources listed; one missing fallback.
- 5 = every field with source and fallback; nothing in the drafts outside the table.

**Maps to:** Cross-cutting.

### 7. Compliance and replies
**What's scored:** sender identity, address, opt-out in every touch, and reply handling with the open legal questions raised.

**Score guide:**
- 0 = no opt-out.
- 2 = opt-out in some touches; no reply handling.
- 4 = opt-out and identity in all touches; reply handling present; legal basis not raised.
- 5 = all of the above, unsubscribe reply confirms removal only, legal-basis question listed for the person.

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Touch 1's problem line is a quote from a cited research entry and its first sentence is about the reader.
- Every merge field has a source row, and every touch carries identity, address and opt-out.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Personalizes with a detail the contact list cannot supply.
- Any touch lacks an opt-out line.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on the problem line, weak on honest variables"), and which one dimension to fix first.
