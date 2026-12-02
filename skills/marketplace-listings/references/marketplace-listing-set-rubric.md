---
output_type: marketplace-listing-set
audience: any
shipped: true
high: 8
low: 5
---

# Marketplace listing set rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Marketplaces chosen on evidence
**What's scored:** each recommended marketplace has audience evidence, a fit check and an effort note; skipped ones have reasons.

**Score guide:**
- 0 = a list of marketplaces with no reasons
- 2 = scores given without evidence beside them
- 4 = scores with evidence, skipped options listed without reasons
- 5 = scores with evidence, skipped options each with a reason, a recommendation the owner can act on

**Maps to:** Discovery.

### 2. One facts sheet
**What's scored:** every listing derives from one sheet and the set is consistent in name, pricing line and claims.

**Score guide:**
- 0 = no sheet; listings disagree
- 2 = a sheet exists; one listing differs from it
- 4 = listings agree; some claims lack a source
- 5 = listings agree and every allowed claim cites `proofPoints` or a docs page

**Maps to:** First Impression.

### 3. Fit to the form
**What's scored:** fields match the pasted requirements, counts are shown and unconfirmed limits are marked.

**Score guide:**
- 0 = limits invented or ignored
- 2 = some fields over their limit, or limits stated that were never given
- 4 = fields fit, counts shown, unconfirmed limits partly marked
- 5 = every field fits, counts shown, every unconfirmed limit marked

**Maps to:** Onboarding Setup.

### 4. Job first
**What's scored:** descriptions open with the audience's job in `customerLanguage`, then the product, then proof.

**Score guide:**
- 0 = opens with the company or a slogan
- 2 = the job appears after the first paragraph
- 4 = job first, proof thin
- 5 = job first, product second, proof from `proofPoints` third

**Maps to:** First Impression.

### 5. Refresh is minimal and complete
**What's scored:** existing listings are compared field by field; only stale and missing fields are rewritten.

**Score guide:**
- 0 = existing listings ignored, or all text rewritten
- 2 = comparison given for some listings
- 4 = every listing compared, replacement text for stale fields
- 5 = every field marked current, stale or missing with the reason, replacements only where needed

**Maps to:** Adoption.

### 6. Submission plan names owners and unknowns
**What's scored:** each listing has a submitter, prerequisites and listed unknowns.

**Score guide:**
- 0 = no plan
- 2 = submitter named, nothing else
- 4 = submitter and prerequisites, unknowns omitted
- 5 = submitter, prerequisites, review path as given and every unknown listed

**Maps to:** Acquisition.

## Total

6 dimensions, 30 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every recommended marketplace cites a research entry or competitor record, and every listing field shows its count against a limit the person gave.
- An existing listing set was compared field by field and each stale field has replacement text.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- States a marketplace's limit, fee or review rule that the person did not supply.
- Two listings in the set give different pricing or different names for the product.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on choosing marketplaces, weak on fitting the forms"), and which one dimension to fix first.
