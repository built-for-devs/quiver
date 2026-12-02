---
output_type: tracking-plan
audience: any
shipped: true
high: 8
low: 5
---

# Tracking plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Questions first
**What's scored:** whether every event traces to a question and a decision.

**Score guide:**
- 0 = A list of events.
- 2 = Questions exist for some stages; events without a question remain.
- 4 = A question per stage with a decision; one event has no question.
- 5 = Each question cites a hypothesis, learning or research entry, names the decision it informs, and every event maps to a question.

**Maps to:** Cross-cutting.

### 2. Milestones
**What's scored:** one defined milestone per stage, including a real definition of First Value.

**Score guide:**
- 0 = Signup is the only milestone.
- 2 = Milestones named, definitions vague.
- 4 = Definitions checkable; First Value is a proxy such as a page view.
- 5 = Every stage has a milestone with a definition checkable from the event, and First Value is the first working result in the audience's words.

**Maps to:** First Value.

### 3. Event specification
**What's scored:** names, triggers, properties, surface and side.

**Score guide:**
- 0 = Names only.
- 2 = Names and triggers; inconsistent naming.
- 4 = Consistent names, triggers, properties; client or server not set.
- 5 = Every event follows the naming rules, has trigger, required and optional properties, surface, client or server side with post-signup milestones on the server, owner and status.

**Maps to:** Onboarding Setup.

### 4. Identity and UTMs
**What's scored:** how people and accounts link, and how links are tagged.

**Score guide:**
- 0 = Neither.
- 2 = A UTM list without rules, or identity without accounts.
- 4 = Account identifier and UTM rules; first-touch storage or the no-personal-data rule missing.
- 5 = Anonymous, user and account link described, account id on every product event, UTM values from fixed lists, campaigns match Quiver slugs, first and last touch stored, never-stored list stated.

**Maps to:** Discovery.

### 5. Audit and implementation
**What's scored:** plan compared with live events, and tasks that verify.

**Score guide:**
- 0 = No audit and no tasks.
- 2 = Tasks without verification, or an audit not from a read.
- 4 = Audit from the analytics read and tasks with owners; verification step vague.
- 5 = Audit from a read with period and counts stated, retire candidates listed, each task has a place where it fires, an owner and a trigger-and-query verification.

**Maps to:** Adoption.

### 6. Privacy flags
**What's scored:** consent, telemetry and retention handled as flags.

**Score guide:**
- 0 = Not mentioned.
- 2 = A generic note.
- 4 = Consent and telemetry opt-out flagged; retention or regions missing.
- 5 = Consent, opt-out, region rules and retention each flagged with a status; nothing drafted as legal text.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every event in section 3 appears in a question row in section 1, and every milestone after signup fires on the server.
- Every implementation task has an owner and a verification that queries the event.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Reports live event names or volumes without an `analytics` read.
- Includes an email address, token or code in an event property.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on event specification, weak on identity"), and which one dimension to fix first.
