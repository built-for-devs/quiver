---
output_type: feedback-close-out
audience: any
shipped: true
high: 8
low: 5
---

# Feedback close-out rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Verified shipped
**What's scored:** whether each fix is checked against the tracker, the merge and a tagged release.

**Score guide:**
- 0 = shipped claimed from ticket status alone
- 2 = merge confirmed but not the release
- 4 = ticket, merge and release each confirmed with links
- 5 = also confirms the change matches the Problem and an acceptance outcome, and names partials

**Maps to:** Adoption.

### 2. Reply fit
**What's scored:** whether each reply answers what that developer said, with the change, the release and how to try it.

**Score guide:**
- 0 = a generic template reply
- 2 = a reply with the change and no link or no way to try it
- 4 = repeats the developer's problem, gives release link and how to get it
- 5 = also runnable commands as written, partial coverage stated, and an invitation to report if it does not fix their case

**Maps to:** Advocacy.

### 3. Privacy and credit
**What's scored:** whether replies respect each voice's credit and the channel they used.

**Score guide:**
- 0 = names a voice marked anonymous, or posts to a general channel
- 2 = credit respected but a reply goes to the wrong channel
- 4 = credit and channel respected; no-channel voices listed
- 5 = also lists each voice withheld and why

**Maps to:** Cross-cutting.

### 4. Honest limits
**What's scored:** whether partial fixes, declines and unreleased merges are reported as they are.

**Score guide:**
- 0 = partials called fixed, or unreleased merges called shipped
- 2 = partials noted but not described
- 4 = partials, declines and merges awaiting release each stated with what is and is not covered
- 5 = declines carry the owner's reason, and the records left open each have a reason

**Maps to:** Cross-cutting.

### 5. Voice and restraint
**What's scored:** whether replies use `brandVoice`, avoid `wordsToAvoid` and make no promises.

**Score guide:**
- 0 = hype, or a promise of other work
- 2 = neutral but with filler or exclamation
- 4 = in voice, 40 to 90 words, no promises
- 5 = in voice, uses `wordsToUse` where natural, and each reply could be posted without edit

**Maps to:** First Impression.

### 6. Write-back
**What's scored:** whether the record updates are exact and status values correct.

**Score guide:**
- 0 = records not updated, or marked closed before a reply
- 2 = outcome stated without the release and date, or written into `raw_notes`
- 4 = outcome, release, change link and verified date in the artifact; records changed through `product_note` only
- 5 = the record updates table matches what was written, and `status: closed` appears only after a posted reply

**Maps to:** Cross-cutting.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every reply row links a tagged release, repeats the developer's problem and carries its own decision.
- A run with no verified fix and no decline produced only the single silent line.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Calls a fix shipped with no tagged release behind it.
- Names or implies a voice marked `credit: no`.
- Contains a promise, or a date for work that has not shipped.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on verification, weak on reply fit"), and which one dimension to fix first.
