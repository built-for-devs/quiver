---
output_type: community-health-report
audience: any
shipped: true
high: 8
low: 5
---

# Community health report rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Measures with denominators
**What's scored:** whether every measure shows its count, denominator and previous period, and says what was read.

**Score guide:**
- 0 = no counts
- 2 = counts with no denominators or no comparison
- 4 = denominators and comparison present; one measure vague
- 5 = every measure has count, denominator, previous value and a stated definition, and unreadable channels are named

**Maps to:** Adoption.

### 2. Classification from the threads
**What's scored:** whether topics and statuses come from reading the threads, with example threads linked.

**Score guide:**
- 0 = topics asserted with no threads
- 2 = topics listed, few links
- 4 = every topic has an example thread; "other" under control
- 5 = every topic has linked threads, answered share and the community's own wording

**Maps to:** Adoption.

### 3. Unanswered threads handled
**What's scored:** whether each unanswered thread has the wait time, what it needs, an owner and a draft or task.

**Score guide:**
- 0 = none listed
- 2 = listed with no owner or draft
- 4 = listed with owner and draft; one need unclear
- 5 = each has wait time, need, owner, draft or engineer task

**Maps to:** Adoption.

### 4. Reply draft quality
**What's scored:** whether drafts are under 90 words, in voice, link one source from Quiver or the person, answer from known facts and promise nothing.

**Score guide:**
- 0 = drafts invent product behaviour or promise a fix
- 2 = drafts accurate but long, with two links or off-voice
- 4 = drafts accurate and in voice; one link unsourced
- 5 = every draft within length, one sourced link, answers or asks the one missing question

**Maps to:** Adoption.

### 5. Rising topics and routing
**What's scored:** whether the rising-topic rule is applied, causes are argued from threads, and findings are routed to research, tasks or context.

**Score guide:**
- 0 = no rising analysis
- 2 = rising topics named with no rule or evidence
- 4 = rule applied with counts; routing partial
- 5 = rule applied, cause argued from named threads, each finding routed with a link

**Maps to:** Advocacy.

### 6. People and privacy
**What's scored:** whether activity is by answers given, handles are public, and no scores or guesses about individuals appear.

**Score guide:**
- 0 = individuals ranked or profiled
- 2 = by message count, or a private channel quoted
- 4 = by answers given, public handles; one note too personal
- 5 = by answers given, public handles only, quiet helpers noted without judgment

**Maps to:** Advocacy.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every unanswered thread has an owner and a draft under 90 words with one sourced link, and every measure shows its denominator.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A reply draft promises a fix, a date or a feature not in context.
- A private channel or message is quoted.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on measures, weak on drafts"), and which one dimension to fix first.
