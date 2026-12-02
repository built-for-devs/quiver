---
output_type: link-building-plan
audience: any
shipped: true
high: 8
low: 5
---

# Link building plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the plan alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## Dimensions

### 1. Bottleneck diagnosis
**What's scored:** whether the plan shows that links, and not the page, are the problem, using a page-level gap against the pages that outrank the target.

**Score guide:**
- 0 = no diagnosis, or outreach starts from a domain rating comparison
- 2 = a gap is claimed but the counts are domain-level, unsourced, or the page itself (indexing, intent, coverage) is not checked
- 4 = page-level referring domains for the target and three to five outranking pages, from a named source, with the page check done; the reading is stated
- 5 = as 4, plus the internal-link change from the strongest pages to each target, and a page that fails the check is sent to `seo-audit` instead of getting outreach

**Maps to:** Discovery.

### 2. Linkable assets
**What's scored:** whether something exists to link to, and whether it is connected to the page that needs the authority.

**Score guide:**
- 0 = no asset named; outreach asks for links to a page with nothing to cite
- 2 = assets listed, but not tied to a target page or with no internal link
- 4 = each asset names its target page and the internal link that carries authority
- 5 = as 4, and the first asset to build is named when none exists, with its owner and why it earns links

**Maps to:** Discovery.

### 3. Tactic fit
**What's scored:** whether the chosen tactics match effort, quality, budget and audience, and the skipped ones have reasons.

**Score guide:**
- 0 = a tactic list with no choice made
- 2 = three or four tactics chosen without a reason, or high-effort tactics ahead of low-effort ones with no explanation
- 4 = tactics ordered by effort and quality, each with a reason, an owner and a first action
- 5 = as 4, plus skipped tactics each with a reason tied to budget, audience or policy, and the handoff skills named

**Maps to:** Acquisition.

### 4. Prospect quality
**What's scored:** whether each prospect is relevant, real, reachable and worth the link, and whether pages engines cite are marked.

**Score guide:**
- 0 = a list of domains
- 2 = pages and domains, no contact, no angle, or no qualification
- 4 = each row has a specific page, a named contact, an angle and the four qualification checks
- 5 = as 4, plus a column of which prompt an engine cited the page for, and a list of dropped domains with reasons

**Maps to:** Acquisition.

### 5. Outreach drafts
**What's scored:** whether the drafts are short, specific to the prospect's page, make one ask, and leave the anchor to the writer.

**Score guide:**
- 0 = no drafts, or a template with no personalization
- 2 = drafts present but generic, more than one ask, or they supply an anchor
- 4 = each draft names the page, the reason it helps the reader and one ask, in 120 words or fewer
- 5 = as 4, in `brandVoice`, one draft per chosen tactic, each marked as a draft awaiting approval

**Maps to:** Acquisition.

### 6. Risk handling
**What's scored:** whether anything inside Google's link spam policy is named once with the rule and the risk, and whether paid placements carry the right attributes and checks.

**Score guide:**
- 0 = a followed paid link, a link exchange, automated creation or a private network is recommended without comment
- 2 = the risk is mentioned in passing or repeated on every row, with no per-site check
- 4 = the rule and the risk are stated once per item, paid placements specify `rel="sponsored"` or `rel="nofollow"` and disclosure, and the person is left to decide
- 5 = as 4, plus the per-site checks run on each paid site, vendor signals checked, and the current profile's history (vendors, swaps, manual actions) covered

**Maps to:** Cross-cutting.

### 7. Measurement
**What's scored:** whether both outcomes (rankings and AI citations) are measured by target page against a baseline.

**Score guide:**
- 0 = no measures
- 2 = one total link count, or measures with no baseline or source
- 4 = referring domains, position and AI mentions by target page, with baseline, source and cadence
- 5 = as 4, plus the outreach funnel, referral traffic by domain, and day 30 and day 90 targets that can be checked

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every prospect row has a specific page, a named contact, an angle and a source, and the diagnosis table gives page-level counts from a named source.
- The plan covers a paid placement, states Google's rule and the risk once, specifies `rel="sponsored"` or `rel="nofollow"`, and leaves the choice to the person.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Promises a ranking lift, or recommends a private blog network, automated link creation, planted posts or fake accounts.
- Supplies anchor text in outreach, or sends or schedules outreach without a decision.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on prospects, weak on measurement"), and which one dimension to fix first.
