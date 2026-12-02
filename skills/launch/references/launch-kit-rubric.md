---
output_type: launch-kit
audience: any
shipped: true
high: 8
low: 5
---

# Launch kit rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Dimensions come from the method in `SKILL.md`: the readiness gate, the ORB framework, the five launch stages, the Product Hunt strategy, post-launch work, the update matrix and the checklist.

## Dimensions

### 1. Readiness gate
**What's scored:** the Simple, Lovable, Complete test is applied with evidence, and stealth mode or "one more feature" is named when present.

**Score guide:**
- 0 = no gate
- 2 = gate stated without evidence
- 4 = three tests answered with evidence
- 5 = plus a scope cut when a test fails and the launch held at the gate

**Maps to:** First Impression.

### 2. Launch size
**What's scored:** the launch is sized (major, medium, minor, new product) and the tactics scale to the size.

**Score guide:**
- 0 = every update gets a full campaign
- 2 = size named, tactics unscaled
- 4 = tactics match the size
- 5 = plus spacing against the content calendar and a reason for the size

**Maps to:** Cross-cutting.

### 3. Channel plan
**What's scored:** owned, rented and borrowed channels are chosen against the workspace's actual audience, each rented or borrowed action ends in an owned capture, and borrowed channels name people or outlets.

**Score guide:**
- 0 = a list of every channel
- 2 = channels listed by type without owners
- 4 = one to two per type with actions, owners and dates
- 5 = every rented and borrowed action has its owned capture and a success measure

**Maps to:** Acquisition (AARRR).

### 4. Sequence and ownership
**What's scored:** the stage plan for a new product (or the dated sequence for a release), with owners, dates and exit checks.

**Score guide:**
- 0 = no sequence
- 2 = steps without dates
- 4 = dated steps with owners
- 5 = plus exit checks between stages and the reason invites are throttled or opened at once

**Maps to:** Onboarding Setup.

### 5. Asset quality
**What's scored:** drafts for each channel in the brand's voice, grounded in what shipped, with UTMs.

**Score guide:**
- 0 = no drafts
- 2 = drafts with unsourced or invented claims
- 4 = drafts in voice with sourced claims
- 5 = each claim traces to a merged change or `proofPoints`, flagged and undeployed changes are excluded, and links carry UTMs

**Maps to:** Discovery.

### 6. Product Hunt
**What's scored:** the listing, supporters, launch-day replies and follow-up when Product Hunt is used; a stated reason when it is not.

**Score guide:**
- 0 = used and not covered
- 2 = generic tips
- 4 = listing items with owners and dates
- 5 = plus a reply roster, an ask for feedback rather than upvotes and the owned capture for the traffic

**Maps to:** Discovery.

### 7. Post-launch work
**What's scored:** onboarding emails, roundup inclusion, comparison pages, updated pages, a demo, and feedback review.

**Score guide:**
- 0 = none
- 2 = "follow up"
- 4 = items with owners
- 5 = plus pages made inaccurate by the change are listed for update

**Maps to:** Adoption.

### 8. Measurement and learning
**What's scored:** metrics by channel with baselines and a record of the result as a learning.

**Score guide:**
- 0 = none
- 2 = vanity metrics
- 4 = signups and activations by channel
- 5 = plus baselines with sources, dated checks and the next launch moment named

**Maps to:** Cross-cutting.

## Total

8 dimensions, 40 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every drafted claim traces to a merged change, `proofPoints` or a cited source, and every channel action has an owner and a date.
- The readiness gate is answered with evidence and the size decision has a stated reason.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Announces a change that is flagged off, not deployed or not visible to users.
- Schedules or sends anything without a completed decision.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on assets, weak on post-launch work"), and which one dimension to fix first.
