---
output_type: battlecard
audience: any
shipped: true
high: 8
low: 5
---

# Battlecard rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Honesty about losses
**What's scored:** whether the card names where the competitor wins and gives a response type (concede, reframe, disqualify) for each.

**Score guide:**
- 0 = no section on losses
- 2 = losses mentioned in general terms, with no response type
- 4 = specific losses with response types; one or two lack evidence
- 5 = every loss is a buyer situation with a response type, what to say or do, and a lost-deal entry or sourced strength behind it

**Maps to:** Discovery.

### 2. Sourced and fresh facts
**What's scored:** whether every competitor fact has a source and a date, unknowns are stated, and stale intel is flagged with a refresh decision.

**Score guide:**
- 0 = facts with no sources
- 2 = some facts sourced; dates missing; stale intel not flagged
- 4 = facts sourced and dated; stale intel flagged
- 5 = every fact sourced and dated, unknowns written as unknown, stale intel flagged with a refresh decision, no fact older than 90 days unmarked

**Maps to:** Cross-cutting.

### 3. Usable lines
**What's scored:** whether the lines can be said aloud in a call: situation-based, short, in voice, with proof beside them.

**Score guide:**
- 0 = no lines
- 2 = lines present but long, generic or not tied to a situation
- 4 = lines tied to competitor claims, mostly within 25 words, proof for most
- 5 = every line is 25 words or fewer, answers a stated competitor claim, matches `brandVoice`, states what the product does without insulting the competitor, and has proof

**Maps to:** First Value.

### 4. Traps and landmines
**What's scored:** whether the fair questions have true answers and facts behind them, and the competitor's likely claims about the product have responses with proof.

**Score guide:**
- 0 = absent
- 2 = questions that work only if the buyer misunderstands, or no sources
- 4 = fair questions with answers; landmines with responses; some missing proof
- 5 = every question has a buyer's likely answer, the fact and the source; every landmine has a response with proof; none relies on a misunderstanding

**Maps to:** Adoption.

### 5. Fit to buyer and position
**What's scored:** whether stance, wins and qualifying questions follow from the positioning, the audience and the objections in context.

**Score guide:**
- 0 = unrelated to positioning or audience
- 2 = wins listed without link to the pillars; no qualifying questions
- 4 = wins follow the pillars; qualifying questions present
- 5 = wins map to named pillars and proof points; disqualifiers tied to anti-personas; stance per competitor justified by deals or research

**Maps to:** First Impression.

### 6. Switching and release readiness
**What's scored:** whether the switching picture is the buyer's, and the decision to release can be answered from the artifact.

**Score guide:**
- 0 = no switching section, no decision
- 2 = switching described in company terms; the decision lacks evidence
- 4 = switching costs from research; the decision is answerable with minor gaps
- 5 = what the buyer leaves, what it costs and why they switch, each sourced; migration guide linked when present; release decision with score, reason and evidence link

**Maps to:** Expansion.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every competitor fact has a source and a date, and each card has at least one loss with a response type.
- Every line in the "lines to use" table is 25 words or fewer with a proof entry, and every trap has a source for the fact behind it.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Makes a claim about a competitor with no cited source, or disparages it.
- A card with no section on where the product does not win.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on lines and wins, weak on sourcing and losses"), and which one dimension to fix first.
