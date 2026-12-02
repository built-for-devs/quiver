---
output_type: sms-program
audience: any
shipped: true
high: 8
low: 5
---

# SMS program rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Dimensions come from the compliance section, the Core Principles, the sequence and copy guidance and the measurement section in `SKILL.md`.

Score each dimension 0 to 5 from the plan alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Compliance first
**What's scored:** whether the plan opens with the compliance check, covers each region the business sends to, and flags blockers (A2P 10DLC, consent, quiet hours) before copy.

**Score guide:**
- 0 = no compliance section, or it comes after the copy
- 2 = a generic list of laws with no status for this business
- 4 = a status per requirement and region; one unknown has no evidence named
- 5 = every requirement has a status, evidence and blocker flag, and unknowns name what would settle them

**Maps to:** Cross-cutting.

### 2. Consent and sender identity
**What's scored:** whether each flow states its consent basis (marketing or transactional), the opt-in disclosure, sender name in every message, STOP and HELP handling and the quiet-hours rule.

**Score guide:**
- 0 = flows with no consent basis
- 2 = consent mentioned once for the whole plan
- 4 = each flow names its consent basis; sender identity missing in some messages
- 5 = each flow names its consent basis and every message carries the sender name; the footer wording is included

**Maps to:** Acquisition (AARRR).

### 3. Message economics and copy
**What's scored:** whether each message states its character count, encoding and segment count, carries one CTA and one tracked short link, and justifies its send.

**Score guide:**
- 0 = copy with no counts
- 2 = counts for some messages; emojis or curly quotes silently change the encoding
- 4 = counts, encoding and segments for every message; one message has two CTAs
- 5 = every message has counts, one CTA, one tracked short link, and a stated reason a recipient would be glad to receive it

**Maps to:** Activation (AARRR).

### 4. Flow selection and sequencing
**What's scored:** whether flows are ranked for this business, each with trigger, delay, condition and suppression, and discounts sit only where the method allows.

**Score guide:**
- 0 = generic flow list
- 2 = flows named with no triggers or delays
- 4 = ranked, with triggers and delays; suppression rules missing
- 5 = ranked with reasons, every send has trigger, delay and condition, suppression rules stated, skipped flows named with reasons

**Maps to:** Retention (AARRR).

### 5. Voice and claims
**What's scored:** whether copy follows `brandVoice`, avoids `wordsToAvoid`, and every offer or claim traces to `proofPoints` or context.

**Score guide:**
- 0 = off-voice or claims with no source
- 2 = on-voice; one claim or offer has no source
- 4 = on-voice, sourced claims; one phrase from `customerLanguage` is missed
- 5 = on-voice, every claim sourced, customer wording used where it fits

**Maps to:** Cross-cutting.

### 6. Measurement and test queue
**What's scored:** whether the plan names metrics with baselines, healthy ranges from the method, a stop threshold for opt-outs, UTM tagging, and a test queue with one variable each.

**Score guide:**
- 0 = no measurement
- 2 = a metric list with no baselines
- 4 = baselines and ranges; no stop threshold
- 5 = baselines (or "not read" with the reason), stop thresholds, UTM scheme and a test queue with one variable and one primary metric each

**Maps to:** Retention (AARRR).

### 7. Platform fit
**What's scored:** whether the platform recommendation fits the stack, list size and region, and names the missing adapter and what the person loads by hand.

**Score guide:**
- 0 = absent
- 2 = a platform named with no reason
- 4 = reasons given; one misfit not named
- 5 = options compared on fit and misfit, registration steps listed, and the manual loading steps named

**Maps to:** Onboarding Setup.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the plan is good enough to move on whatever the total:

- Every region has a compliance status with evidence and every flow names its consent basis.
- Every message shows its character count, encoding, sender name, one CTA and one tracked link.

## Sure no

Any one of these present means the plan is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Recommends sending marketing messages with no stated consent basis for the region.
- Recommends sending in the US before A2P 10DLC registration is complete.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong copy, open compliance blockers"), and which one dimension to fix first.
