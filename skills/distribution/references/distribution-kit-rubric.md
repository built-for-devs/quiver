---
output_type: distribution-kit
audience: any
shipped: true
high: 8
low: 5
---

# Distribution kit rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the kit alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Channel fit
**What's scored:** each kept channel is justified by evidence the audience reads there; skipped channels are listed with reasons.

**Score guide:**
- 0 = channels chosen with no reasons
- 2 = reasons are "standard" or "popular"
- 4 = reasons cite the audience entry or research; one channel unjustified
- 5 = every kept channel cites evidence and every skipped one has a reason

**Maps to:** Discovery.

### 2. Native, not duplicated
**What's scored:** each draft follows its channel's format and differs from the others in angle and wording.

**Score guide:**
- 0 = the same text on several channels
- 2 = the same text with the opening changed
- 4 = distinct drafts in the right formats; two share an angle
- 5 = each draft would read as written for its channel and none repeats another's angle

**Maps to:** Acquisition.

### 3. Finding first
**What's scored:** each draft leads with the post's finding or a concrete detail from it, not with the product.

**Score guide:**
- 0 = drafts open with the company or "we're excited"
- 2 = the finding appears in the second half
- 4 = finding first in most drafts; one opens on context
- 5 = every draft's first line is something a reader would repeat

**Maps to:** First Impression.

### 4. Tracked links
**What's scored:** one link per draft, with complete, lowercase, consistent UTMs listed in the table.

**Score guide:**
- 0 = no UTMs
- 2 = UTMs on some drafts; inconsistent values
- 4 = every link tracked; the campaign value is the post slug when a campaign exists
- 5 = every link tracked, values consistent with the campaign record, table matches the draft text exactly

**Maps to:** Cross-cutting.

### 5. Claims and voice
**What's scored:** claims limited to the post's evidence and `proofPoints`; voice from `brandVoice`; no `wordsToAvoid`.

**Score guide:**
- 0 = a banned word or an invented claim
- 2 = a claim in a draft that the post does not make
- 4 = all claims in the post; voice mostly consistent
- 5 = all claims traceable to the post's evidence ids and the voice fits each account

**Maps to:** Cross-cutting.

### 6. Disclosure and rules
**What's scored:** community drafts disclose affiliation and respect the community's rules; accounts are named.

**Score guide:**
- 0 = a community draft that hides affiliation
- 2 = affiliation disclosed; rules not mentioned
- 4 = disclosed, link placement fits the rules on record; one account unnamed
- 5 = disclosed, rules cited or marked unchecked, every draft names the posting account

**Maps to:** Advocacy.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every draft's first line is the post's finding and every link carries all four UTM parameters.
- Every claim in every draft has an evidence id from the post.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Two drafts share identical text.
- A community draft does not disclose that the poster works at the company.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on native formats, weak on channel justification"), and which one dimension to fix first.
