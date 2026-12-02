---
output_type: cold-email-sequence
audience: any
shipped: true
high: 8
low: 5
---

# Cold email sequence rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Dimensions come from the principles, structure, follow-up and "Before You Send" sections of `SKILL.md`.

## Dimensions

### 1. Peer voice
**What's scored:** whether the emails read like a colleague who noticed something relevant, in `brandVoice`, calibrated to the reader's seniority.

**Score guide:**
- 0 = reads as a pitch deck in paragraph form, or a template with fields swapped
- 2 = mostly peer tone, with vendor phrases ("leading provider", "leverage") or I and we outnumbering you and your
- 4 = peer tone throughout, minor stiffness in one line
- 5 = read aloud it sounds like one person writing to one person, and you and your lead every email

**Maps to:** First Impression.

### 2. Personalization connected to the problem
**What's scored:** whether the opening observation leads into why the sender is writing, and whether its source is named.

**Score guide:**
- 0 = no personalization, or only a swapped first name
- 2 = a personal detail that could be deleted without changing the email
- 4 = the observation leads into the problem; the source is named in section 2
- 5 = the removal test fails for every first email (deleting the opening breaks the logic), and each signal is dated and sourced

**Maps to:** Discovery.

### 3. One ask, brevity and structure
**What's scored:** one interest-based ask per email, short bodies, a named framework or a flowing freeform body, one proof point instead of a feature list.

**Score guide:**
- 0 = several asks, or a 30-minute call requested on first touch
- 2 = one ask but bodies over 120 words or a feature dump
- 4 = one low-friction ask, bodies within range, one proof point
- 5 = every sentence moves the reader toward replying, and the proof point comes from `proofPoints`

**Maps to:** Acquisition.

### 4. Subject lines
**What's scored:** 2 to 4 words, lowercase, internal-looking, no pitch, urgency, emoji, first name or fake Re: and Fwd:.

**Score guide:**
- 0 = pitch or fake reply subjects
- 2 = short but promotional or capitalized
- 4 = all variants within the rule
- 5 = all variants within the rule and each tied to the segment's own vocabulary from `customerLanguage`

**Maps to:** Discovery.

### 5. Follow-up value
**What's scored:** three to five touches with growing gaps, each adding a new angle, proof or resource, a breakup email last.

**Score guide:**
- 0 = repeats of the first email or "just checking in"
- 2 = new wording, same angle
- 4 = every step has a named new angle; a breakup email closes
- 5 = angles rotate by objection or proof from `objections` and `proofPoints`, bodies shorten, each step stands alone

**Maps to:** Acquisition.

### 6. AI tells and vendor language
**What's scored:** absence of contrast reveals, "no X, no Y, no Z" lists, self-answered questions, stock openers, em dashes and the other tells listed in `SKILL.md`.

**Score guide:**
- 0 = three or more tells
- 2 = one or two tells
- 4 = none in the first email, one mild tell in a follow-up
- 5 = none anywhere

**Maps to:** First Impression.

### 7. Send readiness
**What's scored:** section 5 is complete with evidence: secondary domain, authentication, warmup, verification, tracking off, opt-out, postal address and the EU and UK check.

**Score guide:**
- 0 = absent, or sending from the primary domain
- 2 = listed with most rows unchecked and no plan to check them
- 4 = every row has a status; fails or unchecked rows name the step that fixes them
- 5 = every row passes with evidence, or names the adapter that would confirm it

**Maps to:** Cross-cutting.

### 8. Reply and stop handling
**What's scored:** a reply table covering all seven reply types, speed targets, a booking path, and a stop rule across channels.

**Score guide:**
- 0 = no reply plan
- 2 = positive replies covered, others missing, no stop rule
- 4 = all types covered, stop rule stated
- 5 = all types with owner and time limit, booking with two times and a link, the rule that a reply on any channel stops all channels, and what an agent may answer alone

**Maps to:** Cross-cutting.

## Total

8 dimensions, 40 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every first email fails the personalization removal test and carries exactly one ask.
- Section 5 has no fail rows and every pass row has evidence.
- Every follow-up has a named new angle and the last is a breakup email.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Any email contains "just checking in", "just bumping", "I hope this email finds you well", more than one link, HTML or a tracking pixel.
- The send plan uses the primary domain or leaves open tracking on.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong copy, weak send readiness"), and which one dimension to fix first.
