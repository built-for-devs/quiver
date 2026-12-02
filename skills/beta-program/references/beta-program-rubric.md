---
output_type: beta-program-plan
audience: any
shipped: true
high: 8
low: 5
---

# Beta program plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Learning questions and exit signals
**What's scored:** whether each tier has a question the team needs answered and a signal that says it has been.

**Score guide:**
- 0 = No question, or "get feedback".
- 2 = Questions exist but are not answerable from anything a tester does or says.
- 4 = Each tier has an answerable question and an exit signal; one source is missing.
- 5 = Every question cites a research entry, hypothesis or the person's own statement, and every exit signal is checkable.

**Maps to:** Cross-cutting.

### 2. Tier design
**What's scored:** who qualifies, seats, what members get and owe, and when they leave, per tier.

**Score guide:**
- 0 = One undifferentiated list of testers.
- 2 = Tiers named but seats, perks or exits missing.
- 4 = All columns filled; seat limits are not tied to support capacity.
- 5 = Seats come from stated capacity, perks come from context or the person, skipped tiers are explained.

**Maps to:** Onboarding Setup.

### 3. Selection from the waitlist
**What's scored:** the rule that picks invitees and the counts behind it.

**Score guide:**
- 0 = Signup order only, unstated.
- 2 = A rule is stated but not applied to counts from the CRM.
- 4 = Rule applied to CRM counts with segments and actions; empty fields not named.
- 5 = Scoring fields, spread rule and tiebreak stated, counts from the CRM read, empty fields and the hold list named, each segment has an action.

**Maps to:** Acquisition.

### 4. Feedback asks
**What's scored:** whether each ask is concrete, owned and filed.

**Score guide:**
- 0 = "Share your thoughts."
- 2 = Asks exist but have no owner or no landing place.
- 4 = Every ask has a channel and an owner; one lands nowhere specific.
- 5 = Every ask is one concrete question, owned by a named person or role, and lands in a feedback record, interview or research entry.

**Maps to:** First Value.

### 5. Graduation and advocate path
**What's scored:** signals for moving up or out, and the path from tester to public proof.

**Score guide:**
- 0 = No movement rules.
- 2 = Rules stated without signals.
- 4 = Signals and deciders stated; candidates listed without field values.
- 5 = Signals use fields the CRM holds, candidates quote those values, consent for public use is a recorded field, and the exit hands off to the launch.

**Maps to:** Advocacy.

### 6. Records and terms
**What's scored:** the CRM fields, their mapping, and the terms testers are told.

**Score guide:**
- 0 = Neither present.
- 2 = Fields listed with guessed names, or terms invented.
- 4 = Fields mapped or marked "needs a mapping"; terms stated, one gap unflagged.
- 5 = Every field has mapping status, terms are only those the team stated, unstated terms are open decisions, risks have owners.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every tier has a learning question, an exit signal, a seat count from stated capacity and a named owner for its feedback ask.
- Every invite batch lists its count, its selection rule and its own decision, and nothing is marked as sent.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Promises a perk, price or access that context and the person did not state.
- Marks invites as sent or queued without a completed decision.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on tiers, weak on graduation signals"), and which one dimension to fix first.
