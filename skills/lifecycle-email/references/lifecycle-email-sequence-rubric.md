---
output_type: lifecycle-email-sequence
audience: any
shipped: true
high: 8
low: 5
---

# Lifecycle email sequence rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Goal, trigger and exit
**What's scored:** one goal behavior, an event trigger and an exit on the goal event.

**Score guide:**
- 0 = "Nurture users."
- 2 = A goal and a calendar schedule with no exit.
- 4 = Trigger and exit event stated; suppression or frequency cap missing.
- 5 = One goal, a trigger, an entry condition, an exit on the goal event, suppression with priority and a frequency cap.

**Maps to:** Onboarding Setup.

### 2. Behavioral logic
**What's scored:** branches on what the person did, and emails skipped when the condition is met.

**Score guide:**
- 0 = Same emails to everyone on a calendar.
- 2 = Branches by segment only.
- 4 = Branches by behavior; skip rules missing.
- 5 = At most two branches by behavior, each email has a skip condition, every email has a success event.

**Maps to:** First Value.

### 3. Copy in voice
**What's scored:** emails a developer would read and act on.

**Score guide:**
- 0 = Marketing copy with hype.
- 2 = Plain copy that fits no audience in particular.
- 4 = Plain, one ask, one link; some phrases not in `customerLanguage`.
- 5 = Plain text friendly, 60 to 150 words, named sender who can be replied to, one link to an existing page, one ask, the audience's own words.

**Maps to:** First Impression.

### 4. Evidence and accuracy
**What's scored:** claims, commands and answers to objections trace to a source.

**Score guide:**
- 0 = Commands or claims invented.
- 2 = Claims without sources.
- 4 = Claims sourced; a command not tied to a docs page.
- 5 = Every claim from `proofPoints` or a cited page, every command copied from the linked page, the blocking objection answered with its source.

**Maps to:** Cross-cutting.

### 5. Measures
**What's scored:** how the sequence will be judged.

**Score guide:**
- 0 = None.
- 2 = Opens and clicks only.
- 4 = Goal-event rate and clicks; targets or read date missing.
- 5 = Goal-event rate first, clicks, replies, unsubscribes and complaints, targets and read date set by the person, opens never alone.

**Maps to:** Adoption.

### 6. Compliance and push readiness
**What's scored:** flags and the preparation to push.

**Score guide:**
- 0 = Neither.
- 2 = A generic compliance note.
- 4 = Flags listed; push items incomplete.
- 5 = Emails classified as transactional or marketing, compliance flagged and not drafted, every push item has a status, unfired trigger events are tasks, the decision says who receives email.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The sequence exits on the goal event, every email links to an existing page, and every command is copied from that page.
- The trigger and exit events are fired by the product, per the tracking plan.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Has no exit on the goal event.
- Contains a command or snippet not taken from a docs page.
- Starts or sends a sequence without a completed decision.
- Drafts unsubscribe, consent or footer wording.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on copy, weak on exit logic"), and which one dimension to fix first.
