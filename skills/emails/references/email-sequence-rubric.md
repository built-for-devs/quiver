---
output_type: email-sequence
audience: any
shipped: true
high: 8
low: 5
---

# Email sequence rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Dimensions come from the method in `SKILL.md`: the four core principles, the sequence strategy, the copy guidelines and the "No AI Tells" list.

## Dimensions

### 1. One email, one job
**What's scored:** each email has a single purpose and a single primary CTA, and the job is named in the map.

**Score guide:**
- 0 = emails carry several asks or no stated purpose
- 2 = purposes stated but at least two emails carry two CTAs
- 4 = one job and one CTA per email, with one overlap between emails
- 5 = every email has a distinct named job, one CTA, and the map shows no two emails doing the same work

**Maps to:** Onboarding Setup.

### 2. Arc and value before ask
**What's scored:** sequence length and order fit the type (welcome, nurture, re-engagement, onboarding), usefulness comes before the sell, and the commitment asked for rises gradually.

**Score guide:**
- 0 = a pitch repeated in each email
- 2 = order follows a template with no link to this audience
- 4 = value-first order, the ask placed at the end, length within the range for the type
- 5 = the order follows this audience's objections and switching dynamics from context, and a reason is given for the length

**Maps to:** First Value.

### 3. Timing, triggers and exits
**What's scored:** delays, send windows, time-zone rule, behavior triggers with time fallbacks, and exit conditions.

**Score guide:**
- 0 = no timing
- 2 = delays only
- 4 = delays, send window and exit conditions
- 5 = plus behavior triggers with time fallbacks, a rule for weekends or time zones, and suppression against other messages

**Maps to:** Adoption.

### 4. Subject lines and preview text
**What's scored:** clear over clever, specific, 40 to 60 characters, preview text that adds to the subject, nothing that baits.

**Score guide:**
- 0 = vague or bait subjects ("Quick question", fake "Re:")
- 2 = specific subjects, preview repeats the subject or is missing
- 4 = specific subjects within length and complementary previews
- 5 = each subject holds up as the only line read, previews run about 90 to 140 characters, no em dashes, and a test is proposed for the first email

**Maps to:** Discovery.

### 5. Copy craft
**What's scored:** hook, context, value, CTA and sign-off; length by email type; short paragraphs; voice from `brandVoice` and `customerLanguage`.

**Score guide:**
- 0 = no structure, generic voice
- 2 = structure present, length or voice off in several emails
- 4 = structure and length right, voice consistent
- 5 = reads aloud like one person, uses customer words from research, and each email ends with one specific action

**Maps to:** First Impression.

### 6. No AI tells
**What's scored:** absence of contrast reveals, negation lists, trailing pile-ons, self-answered questions, stock phrases, stock openers, sign-off filler and subject-line bait.

**Score guide:**
- 0 = four or more kinds present
- 2 = two or three kinds present
- 4 = one instance in the whole sequence
- 5 = none, checked line by line

**Maps to:** Cross-cutting.

### 7. Grounding and coordination
**What's scored:** claims trace to `proofPoints`, objections come from context or research, `learnings` are respected, and overlap with in-app onboarding and other emails is handled.

**Score guide:**
- 0 = unsourced claims, no coordination
- 2 = claims sourced, no coordination notes
- 4 = claims sourced and overlaps listed
- 5 = each overlap has a rule, tested angles from `learnings` are not repeated, and gaps found become tasks

**Maps to:** Adoption.

### 8. Metrics plan
**What's scored:** metrics tied to the goal, a baseline with its source, cited benchmarks, a first test.

**Score guide:**
- 0 = no plan
- 2 = metrics listed without baselines
- 4 = baselines and benchmarks with sources
- 5 = plus a dated first check and a single-element test with a hypothesis

**Maps to:** Cross-cutting.

## Total

8 dimensions, 40 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every email has one named job, one CTA and a specific subject within length, and none uses a listed AI tell.
- Entry trigger, goal and exit conditions are each one checkable sentence.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A subject line uses a fake "Re:" or "Fwd:" prefix, or promises something the email does not deliver.
- Two or more emails carry a primary CTA that differs from the sequence goal without a stated reason.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on subject lines, weak on timing and exits"), and which one dimension to fix first.
