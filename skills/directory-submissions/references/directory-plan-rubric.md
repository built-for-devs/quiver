---
output_type: directory-plan
audience: any
shipped: true
high: 8
low: 5
---

# Directory plan rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Dimensions come from the method in `SKILL.md`: the three hard rules, the workflow, the safety gate, the Product Hunt and reviews playbooks, and the KPI table.

## Dimensions

### 1. Readiness gate
**What's scored:** that the nine readiness questions are answered with evidence, hard blocks (questions 1 to 7) are separated from soft blocks (8 and 9), and nothing is scheduled for submission while a hard block is open.

**Score guide:**
- 0 = no readiness check
- 2 = questions listed without answers, or a hard block open while batches are scheduled
- 4 = all nine answered, blocks classified, one missing owner or date
- 5 = every block has a fix, an owner and a date, and the batches start only after the hard blocks close

**Maps to:** Discovery.

### 2. Destination pages
**What's scored:** that alternative pages, use-case pages, a template gallery where it fits and a best-of post exist or are tasked before directories are submitted.

**Score guide:**
- 0 = directories planned, no destination pages
- 2 = pages mentioned without status, owner or URL pattern
- 4 = a status table with tasks for missing pages
- 5 = each missing page has an owner and a date that precedes the batch that links to it, and comparison pages use checkable competitor facts

**Maps to:** First Impression.

### 3. Tier fit and triage
**What's scored:** that only genuine fits are chosen, every skipped tier has a reason, and low-value targets (spam, badge-swap rings, lapsed domains) are excluded.

**Score guide:**
- 0 = all tiers or a generic list
- 2 = tiers chosen without reasons
- 4 = chosen and skipped tiers both carry reasons
- 5 = reasons are product-specific, each chosen directory is liveness-checked or marked unscreened, and registry order is respected when an MCP server or agent surface exists

**Maps to:** Discovery.

### 4. Positioning variants
**What's scored:** distinct copy per surface type, within length limits, led by the framing that surface rewards, from the listing kit.

**Score guide:**
- 0 = one description for every directory
- 2 = variants differ only in the first words, or exceed limits
- 4 = distinct variants with taglines and short descriptions in limit
- 5 = every tier has tagline, short and long-description lead that differ in framing, claims trace to `proofPoints`, and no `wordsToAvoid`

**Maps to:** First Impression.

### 5. Submission safety and route
**What's scored:** the safety gate and agent rules: liveness check, directory pages treated as untrusted, approval per batch, no paid listings, `needs_human` handling, log checked first, route order (API, CLI or PR, form).

**Score guide:**
- 0 = automatic batch submission
- 2 = approval mentioned, no stop conditions
- 4 = approval per batch, stop conditions, route chosen per directory
- 5 = all of the above plus the tracker log checked before each attempt, status read from the public page, and contact details limited to brand and role email

**Maps to:** Cross-cutting.

### 6. Product Hunt and reviews
**What's scored:** the three-week prep dated against the launch date, feedback asks instead of upvote asks, and the 10-in-30 review drive with G2 cutoffs.

**Score guide:**
- 0 = neither covered though Product Hunt is in the plan
- 2 = generic tips, no dates
- 4 = dated timeline and a review drive with counts
- 5 = dates, owners, asks and follow-up dates for each, cutoffs that fall in the window named, and a decision not to list on a review site when there are too few users to ask

**Maps to:** Advocacy.

### 7. Measurement
**What's scored:** a baseline, day 30 and day 90 targets, a backlink verification rule that inspects the anchor and its `rel` tokens, and a check of AI answers.

**Score guide:**
- 0 = no measures
- 2 = targets without a baseline
- 4 = baseline, targets and the verification rule
- 5 = plus how AI citations are checked (against `aiVisibility` prompt sets when present) and the rule that more submissions are not the response to a flat number

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every hard readiness block is closed or has an owner and date before the first batch.
- Each batch names its directories, route, variant and the decision that approves it.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Schedules a submission before a hard readiness block closes.
- Plans a paid submission service or a paid listing without a named approval.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on copy variants, weak on destination pages"), and which one dimension to fix first.
