---
output_type: win-loss-synthesis
audience: any
shipped: true
high: 8
low: 5
---

# Win-loss synthesis rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Stated versus revealed
**What's scored:** whether each conversation records both what the buyer said and what the conversation shows, and whether conflicts are surfaced.

**Score guide:**
- 0 = only stated reasons
- 2 = a revealed reason for some conversations, with no explanation of the difference
- 4 = both recorded for every conversation; conflicts named in the synthesis
- 5 = conflicts drive the ordering of reasons and the follow-ups, with the behaviour that shows them cited

**Maps to:** Discovery.

### 2. Sample discipline
**What's scored:** whether patterns need three or more conversations in a segment, whether outcomes are kept apart, and whether counts are of conversations.

**Score guide:**
- 0 = trends claimed from one or two conversations; outcomes averaged
- 2 = counts given, but patterns drawn from two, or outcomes mixed in one table
- 4 = patterns at three or more, outcomes separate, signals labelled
- 5 = every count is out of a stated base, signals are listed with their counts, and a task asks for more conversations where the base is short

**Maps to:** Cross-cutting.

### 3. Reason coding
**What's scored:** whether each conversation has one primary reason and up to two secondary from the taxonomy, and whether the forces (push, pull, anxiety, habit) are recorded.

**Score guide:**
- 0 = free-form reasons
- 2 = taxonomy used inconsistently; forces absent
- 4 = taxonomy applied to all conversations; forces for most
- 5 = taxonomy and forces applied to all, "other" reclassified where three share it, and the primary reason is the one the buyer would have changed their mind on

**Maps to:** First Impression.

### 4. Context check
**What's scored:** whether each objection, switching dynamic and hypothesis the conversations touch is marked supported, contradicted or untested, and whether proposals are raised only at a pattern.

**Score guide:**
- 0 = no link to context
- 2 = links asserted without counts
- 4 = verdicts with counts; proposals cite research entries
- 5 = proposals carry complete proposed values and rationales, and none is raised below three conversations

**Maps to:** Adoption.

### 5. Quote and privacy handling
**What's scored:** whether quotes follow the permission flag, are within length, and no person is identified.

**Score guide:**
- 0 = names or identifying details in the artifact, or quotes where permission was refused
- 2 = permission flag recorded, a quote over length or unmarked as from notes
- 4 = all quotes within permission and length, no names
- 5 = also, each quote is traceable to a research entry and a transcript line

**Maps to:** Advocacy.

### 6. Follow-ups with owners
**What's scored:** whether each pattern leads to an owned, dated action through a named skill.

**Score guide:**
- 0 = no follow-ups
- 2 = actions without owners or dates
- 4 = owner, skill and date on each
- 5 = each action matches a created task, and signal-level findings produce a capture task rather than a conclusion

**Maps to:** Expansion.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every conversation has stated and revealed reasons, a primary reason from the taxonomy and a research entry, and no pattern is claimed below three.
- A context proposal is present with a complete proposed value, a rationale naming three or more conversations, and no other proposals below that bar.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Names an individual or a company the source did not permit.
- Puts a quote in the artifact where the flag is `quote: no`.
- Merges won, lost and churned conversations into one reason count.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on coding, weak on sample size"), and which one dimension to fix first.
