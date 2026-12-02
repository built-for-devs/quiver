---
output_type: research-entry
audience: any
shipped: true
high: 8
low: 5
---

# Research entry rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the entry alone, checked against the source. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Quote fidelity
**What's scored:** whether every quote is verbatim, attributed to a role and located in the source.

**Score guide:**
- 0 = quotes are paraphrased or unattributed
- 2 = most quotes are verbatim; some lack a role or location
- 4 = all verbatim and attributed; locations missing on a few
- 5 = every quote verbatim, with role and location, and checkable against the source

**Maps to:** Cross-cutting.

### 2. Theme quality
**What's scored:** whether themes describe jobs and pains in the speakers' words, with evidence and honest status.

**Score guide:**
- 0 = themes are topic labels with no evidence
- 2 = themes have evidence but are named in the team's words, not the speakers'
- 4 = themes tied to quote ids; one single-source theme unmarked
- 5 = every theme in the speaker's vocabulary, tied to quotes, with repeated or single source marked correctly

**Maps to:** Discovery.

### 3. Hypothesis honesty
**What's scored:** whether each active hypothesis gets supports, contradicts or silent, with contradictions given equal weight.

**Score guide:**
- 0 = hypotheses ignored
- 2 = only supporting signals listed
- 4 = all hypotheses covered; one signal stretched
- 5 = every hypothesis covered, contradictions first, silent rows kept

**Maps to:** Cross-cutting.

### 4. Threshold discipline
**What's scored:** whether context proposals clear the promotion threshold (two independent sources, or a first-hand contradiction) and cite entries.

**Score guide:**
- 0 = proposals from a single weak source
- 2 = proposals cite evidence but do not clear the threshold
- 4 = proposals clear the threshold; the rationale omits one entry link
- 5 = every proposal clears the threshold with links and complete values, or the entry states none cleared it

**Maps to:** Cross-cutting.

### 5. Privacy and attribution
**What's scored:** whether speakers are roles, not names, and private details are absent.

**Score guide:**
- 0 = names, emails or private company details present
- 2 = one identifying detail present
- 4 = roles only; one context detail unnecessarily specific
- 5 = roles only, with the stack and company size needed for weighting

**Maps to:** Cross-cutting.

### 6. Gaps and follow-ups
**What's scored:** whether the entry says what the source did not answer and turns it into concrete tasks.

**Score guide:**
- 0 = no gaps listed
- 2 = vague gaps ("learn more")
- 4 = specific gaps; tasks missing an owner or person to ask
- 5 = specific gaps with who could answer and a task created

**Maps to:** First Impression.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every quote matches the source word for word and carries a role and location.
- Every context proposal cites two or more independent entries, or one first-hand contradiction.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- A quote that does not appear in the source.
- A speaker's name or email stored without permission.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on quotes, weak on hypothesis coverage"), and which one dimension to fix first.
