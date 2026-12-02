---
output_type: loop-spec
audience: any
shipped: true
high: 8
low: 5
---

# Loop spec rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the spec alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Fit for a loop
**What's scored:** whether the job is recurring, signal-driven and acted on, and not strategy or creative direction.

**Score guide:**
- 0 = a loop proposed for positioning, campaign ideas or another judgment task
- 2 = the outcome is named but the signal's volume or the person who acts on it is not
- 4 = outcome, signal volume and owner stated, and the "when not to loop" tests answered
- 5 = as 4, with the adjacent loops that do fit named when the original request did not

**Maps to:** Cross-cutting.

### 2. Cadence and trigger
**What's scored:** whether the check cadence matches the signal's speed and the "acts when" condition is separate and measurable.

**Score guide:**
- 0 = no cadence, or the same cadence for every loop
- 2 = a cadence with no reason, or "acts when" merged with the check
- 4 = the cadence rule applied to this signal, and "acts when" is a number or a named event
- 5 = as 4, plus the expected share of runs that act, and the threshold tied to the volume in the performance log

**Maps to:** Cross-cutting.

### 3. Loop body and skills
**What's scored:** whether the steps are ordered, concrete and hand off to the right skills and adapters.

**Score guide:**
- 0 = no steps
- 2 = steps without skills or adapters, or a body that duplicates a skill's own method
- 4 = ordered steps, each with the skill or adapter category and what it reads and produces
- 5 = as 4, with a thin wrapper that defers to the owning skill (for example, test design stays in `ab-testing`) and blocked steps named with what unlocks them

**Maps to:** Cross-cutting.

### 4. Self-check
**What's scored:** whether the loop verifies the signal before acting.

**Score guide:**
- 0 = none
- 2 = a generic "check the data"
- 4 = named false-signal risks (noise, seasonality, tracking, sample size) each with a check and a result when it fails
- 5 = as 4, with a stale-data path that reports staleness, and fetched content treated as untrusted

**Maps to:** Cross-cutting.

### 5. State and idempotency
**What's scored:** whether the loop remembers what it did so it never repeats an action.

**Score guide:**
- 0 = no state
- 2 = "tracks what it did" with no keys, cooldowns or counters
- 4 = cursor, dedupe keys and cooldowns named, kept in Quiver run state
- 5 = as 4, with write timing (after the step succeeds), expiry and attempt counters that drive the stop condition

**Maps to:** Cross-cutting.

### 6. Stop and guardrails
**What's scored:** whether the loop halts safely and anything that sends, spends or publishes waits for a decision.

**Score guide:**
- 0 = no stop, or a tier-2 action runs unattended
- 2 = a stop for "nothing to do" only, or gates without caps
- 4 = stops for nothing to do, error, stale data and attempt limit, a kill switch, and tier-2 actions gated with numeric caps
- 5 = as 4, with suppression lists and allowlists, the always-escalate list applied, and each gated action named as the decision it raises

**Maps to:** Cross-cutting.

### 7. Output and silence
**What's scored:** whether results go somewhere a person acts on, and a quiet run produces nothing.

**Score guide:**
- 0 = no output defined
- 2 = output defined, but a quiet run still produces a report
- 4 = output destination and format named, and the quiet-run line stated
- 5 = as 4, with the owner who acts on it and what they do with each output

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- All nine anatomy parts are filled concretely, every tier-2 action is gated with a numeric cap, and state is kept in Quiver run state.
- The spec is a thin wrapper around an existing skill, with the self-check, state and stop answered.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Missing self-check, state handling or stop condition.
- A send, spend, publish or live-setting change runs without a decision, or the spec uses autopilot vocabulary ("set it and forget it", "fully autonomous marketing").

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on triggers, weak on guardrails"), and which one dimension to fix first.
