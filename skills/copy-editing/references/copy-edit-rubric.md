---
output_type: copy-edit
audience: any
shipped: true
high: 8
low: 5
---

# Copy edit rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file. Derived from the edit modes, the Seven Sweeps, the AI-Tell Check and the Expert Panel Scoring in `SKILL.md`, and the QA list in `checklist.md`.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Mode and scope discipline
**What's scored:** whether the input was diagnosed (rebuild, restore a real voice, or point edit) and the edit stayed inside what the mode allows.

**Score guide:**
- 0 = no diagnosis; a point edit came back as a seven-sweep report, or a real voice was rewritten in house style
- 2 = mode named; the edit still touched lines it was not asked to
- 4 = mode named and honored; one unrequested change
- 5 = mode named with the reason, only the requested lines changed plus the minimum around them, everything else left as written

**Maps to:** First Impression.

### 2. Sweep coverage
**What's scored:** the seven sweeps run in order (Clarity, Voice and Tone, So What, Prove It, Specificity, Heightened Emotion, Zero Risk), with a loop back to earlier sweeps after the last edit. A point edit is scored on whether it correctly skipped the sweeps.

**Score guide:**
- 0 = no sweep structure
- 2 = some sweeps run; order or loop-back missing
- 4 = all seven run and reported; loop-back stated without detail
- 5 = all seven run in order, each with findings or "clean", and the loop-back shown to have caught a regression

**Maps to:** Cross-cutting.

### 3. Reasons per edit
**What's scored:** whether every change names its sweep or check and gives a one-sentence reason, quoting the before text exactly.

**Score guide:**
- 0 = no change list
- 2 = changes listed without reasons
- 4 = reasons given; one change unquoted or unattributed to a sweep
- 5 = every change quoted, attributed and justified, and no change listed that was not made

**Maps to:** Cross-cutting.

### 4. Voice and vocabulary
**What's scored:** whether the edit keeps the author's voice and `brandVoice`, uses `wordsToUse` and `customerLanguage`, and avoids `wordsToAvoid`.

**Score guide:**
- 0 = a `wordsToAvoid` word appears, or the voice is replaced
- 2 = voice mostly kept; jargon or company-language remains where `customerLanguage` exists
- 4 = voice kept; one vocabulary miss
- 5 = voice kept, customer language used, no avoided word, and the author's strongest lines untouched

**Maps to:** Adoption.

### 5. Claims and proof
**What's scored:** whether each claim in the edited copy traces to `proofPoints`, context or a cited source, and unsupported claims are cut or listed with the evidence that would unlock them.

**Score guide:**
- 0 = an invented number, customer or quote appears
- 2 = claims left unchecked
- 4 = claims checked; unsupported ones softened without listing what would unlock them
- 5 = every claim sourced or listed with its unlock, none invented

**Maps to:** Discovery.

### 6. AI-tell removal
**What's scored:** whether contrast reveals, negation lists, trailing comma clauses, self-answered questions, stock openers and em dashes are removed, and no new ones are introduced.

**Score guide:**
- 0 = tells remain, or the rewrite adds them
- 2 = the obvious tells removed; one pattern introduced or missed
- 4 = all named patterns removed; rewrites rebuilt from the facts
- 5 = all removed, nothing legitimate flagged (a fact-adding comma clause, a real three-feature list, FAQ questions), rewrites introduce nothing new

**Maps to:** Cross-cutting.

### 7. Quality gate
**What's scored:** whether the Expert Panel was run when the copy is high-stakes and skipped when it is not, with critiques fixed and scores re-taken.

**Score guide:**
- 0 = panel run on a one-line edit, or skipped on launch copy
- 2 = panel run; scores without critiques
- 4 = panel run, critiques fixed; re-score missing
- 5 = panel used or skipped correctly, and when run every persona scored 7 or higher with an average of 8 or higher after revision

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- A point edit that returns only the changed lines with one reason each and changes nothing else.
- A mode B edit that keeps the author's argument and words, removes only the named tells, and invents no fact.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Rewrites lines the author asked to leave alone.
- Introduces a contrast reveal, a negation list or a trailing pile-on that the original did not have.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on reasons per edit, weak on claims and proof"), and which one dimension to fix first.
