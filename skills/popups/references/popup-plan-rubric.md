---
output_type: popup-plan
audience: any
shipped: true
high: 8
low: 5
---

# Popup plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Purpose and baseline
**What's scored:** one stated goal per popup, and a measured or labelled baseline to compare against.

**Score guide:**
- 0 = no goal, or "grow the list" with no number.
- 2 = a goal is stated but the baseline is missing or unlabelled.
- 4 = goal and baseline are present; one source is unnamed.
- 5 = every popup has a goal, and every baseline names its source and date.

**Maps to:** Acquisition.

### 2. Trigger logic
**What's scored:** whether each trigger matches the visitor's intent on that page, and whether the skipped alternative is named.

**Score guide:**
- 0 = triggers are defaults (show on load) or missing.
- 2 = triggers are reasonable but not tied to page or intent.
- 4 = each trigger is tied to a page type and intent; alternatives are named for most.
- 5 = each trigger names the visitor signal it responds to and the alternative it beat, with a reason.

**Maps to:** Discovery.

### 3. Offer and copy
**What's scored:** the benefit is specific and relevant to the page, the CTA is specific, the decline is neutral, and the copy follows `brandVoice`.

**Score guide:**
- 0 = generic ("Subscribe"), or a shaming decline.
- 2 = a benefit is stated but vague; CTA generic.
- 4 = specific benefit and CTA; voice mostly followed.
- 5 = benefit uses customer language, CTA names the deliverable, decline is neutral, no `wordsToAvoid`.

**Maps to:** First Impression.

### 4. Respect for the visitor
**What's scored:** frequency caps, exclusions, visible close controls and the rule for when two popups qualify.

**Score guide:**
- 0 = no cap, no exclusions.
- 2 = a session cap only.
- 4 = session and multi-day caps and exclusions for converted and dismissed visitors.
- 5 = all of the above plus a conflict rule and exclusion of checkout and conversion flows.

**Maps to:** Cross-cutting.

### 5. Mobile, accessibility and search safety
**What's scored:** a mobile format per popup, a keyboard and focus path, and avoidance of intrusive interstitials.

**Score guide:**
- 0 = desktop only.
- 2 = mobile mentioned, no format.
- 4 = mobile format per popup; accessibility partly covered.
- 5 = mobile format, keyboard path, focus trap, contrast, consent and interstitial rules all stated.

**Maps to:** First Impression.

### 6. Measurement and tests
**What's scored:** the events to log and a test list where each test has a metric, an expected range and a sample size.

**Score guide:**
- 0 = no measurement.
- 2 = metrics listed, no tests.
- 4 = tests have a metric and a hypothesis; sample size missing.
- 5 = every test has a metric, a ranged expectation with its basis and a sample size.

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every popup row names its trigger, audience, frequency and excluded pages, and each baseline cites a source.
- Each hypothesis names a primary metric and a visitor count per arm.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Specifies a full-screen overlay on mobile or a decline link that shames the visitor.
- Gives no frequency cap for any popup.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on copy, weak on measurement"), and which one dimension to fix first.
