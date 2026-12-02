# Example: Paid ads plan for Quillmesh

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Quillmesh is an invented company that sells an API mocking service for backend teams.

## Title block

# Paid ads plan: Google Search, account Quillmesh-Search-01

Audience: backend-engineers · 2026-05-12 · Owner: Tomas Eriksen (growth marketer) · Period: 28 days to 2026-05-10 against the 28 days before · Call: INVESTIGATE · Quiver: artifact link added on save

## 1. Targets and economics

| Item | Value | Source |
|---|---|---|
| Objective | Trial starts | Last plan, 2026-03-03 |
| Conversion definition | Trial started with a workspace created | Last plan |
| Target CPA | $90 per trial start | Last plan |
| Trial-to-paid rate | 22% | Billing export, supplied by Tomas |
| Average revenue per paying account | $120 per month at 80% gross margin | Billing export |
| Cost per paying account at target CPA | $409 ($90 / 0.22) | Computed |
| Gross-margin payback | 4.3 months ($409 / $96 monthly margin) | Computed |
| Monthly budget | $6,000 | Last plan |
| Brand and non-brand split | $900 and $5,100 | Account export |

Payback sits inside the 3 to 12 month planning range, so the channel is affordable at target. Break-even CPA is MISSING: churn after month three was not supplied.

## 2. Facts

| Layer | Metric | Previous period | This period | Source and date range |
|---|---|---|---|---|
| Spend | Total | $6,000 | $6,000 | Google Ads export, 28 days each |
| Traffic | Clicks | 2,240 | 1,980 | Same export |
| Traffic | Cost per click | $2.68 | $3.03 | Computed |
| Conversions | Trial starts, all | 71 | 51 | Same export, 30-day click window |
| Conversions | Brand trial starts | 21 ($43 each) | 22 ($41 each) | Same export |
| Conversions | Non-brand trial starts | 50 ($102 each) | 29 ($176 each) | Same export |
| Creative | Top headline CTR | 7.1% | 6.8% | Asset report |
| Landing page | Trial-start rate per click | 3.2% | 2.6% | Computed |
| Tracking | Conversion event firing | Not checked | Not checked | MISSING |

Change history: bidding moved from Maximize Conversions to a target CPA of $90 on 2026-04-30, 10 days before the period ended. No landing page or creative edits are logged. Search terms: disclosed terms cover 61% of clicks; 39% are withheld.

## 3. The call

**INVESTIGATE**

**Why:** non-brand cost per trial start rose from $102 to $176 while brand held, and the bid strategy changed inside the period. With 39% of search terms withheld and no second source for conversions, the cause cannot be placed between the bid change, query mix and tracking.
**What would change it:** a GA4 comparison that shows the same drop, which moves the call to FIX on the bid strategy; or a search-terms report showing off-topic queries, which moves it to FIX on negatives.

## 4. Proposed changes

| # | Current state | Change | Expected effect | Rollback | Evidence |
|---|---|---|---|---|---|
| 1 | Target CPA bidding at $90 on the non-brand campaign | None proposed | None | Not applicable | Cause not established |

No changes are proposed. Pausing non-brand now would remove 29 trial starts a month on a cause nobody has confirmed.

## 5. Hypotheses

| Hypothesis | Metric | Comparison | Expected direction | Test or data needed |
|---|---|---|---|---|
| The target CPA of $90 narrowed delivery to fewer, pricier auctions | Non-brand clicks and CPC | 14 days before and after 2026-04-30 | Clicks down, CPC up | Daily export by campaign |
| Query mix shifted toward generic "mock server" terms | Share of clicks by search term | Search-terms report, both periods | Share of generic terms higher | Full search-terms report |

## 6. Missing data

| Input | Why it matters | How to get it | Owner |
|---|---|---|---|
| Conversion event verification | Confirms the drop is real, not a tag fault | Fire a test trial start and watch the event | Mateo Ruiz |
| GA4 trial starts by source | A second source against the platform count | Read from the analytics adapter | Tomas Eriksen |
| Full search-terms report | Needed before any negative keyword is named | Download from Google Ads | Tomas Eriksen |
| Churn after month three | Break-even CPA | Billing export | Tomas Eriksen |

## Open decisions

1. Hold bidding unchanged while the four data requests are filled? Recommend: yes, because the evidence cannot separate the three causes.
2. Move $900 of brand budget to non-brand? Recommend: no, brand holds at $41 per start and the move would not test any hypothesis here.
