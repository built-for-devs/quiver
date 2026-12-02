# Method detail

The checks per channel, their points and the evidence each records. Points in each channel sum to 100. Channel score = points earned / points available x 100, rounded to a whole number. A check that is not run (adapter missing) leaves the available points and is named.

Worked example: SEO earns 55 of the 85 points available because the Treg check (15) was not run: 55 / 85 x 100 = 65.

## Website

Adapters: `browser` (home and key pages at desktop width and a 375 px viewport), `analytics`.

| Id | Check | Points | Passes when | Evidence |
|---|---|---|---|---|
| W1 | Says what and who | 15 | the first 50 words of the home page state what the product is and who it is for | the 50 words quoted |
| W2 | One primary action above the fold | 10 | one primary call to action visible without scrolling at both widths | screenshot reference and button text |
| W3 | Pricing one click from home | 10 | a link to pricing in the home page navigation or hero | the link and its target status |
| W4 | Messaging matches context | 15 | home and key pages each carry a claim from `messagingPillars` and no word from `wordsToAvoid` | the matched pillar per page, any avoided word found |
| W5 | Proof traces to context | 10 | every figure, logo or quote on the home page traces to `proofPoints` | each proof item and its source |
| W6 | Works on mobile | 10 | no horizontal scroll and no overlapping elements at 375 px on key pages | pages that fail |
| W7 | Home page speed | 10 | lab LCP at or under 2.5 s on a mobile profile | LCP value |
| W8 | No broken internal links | 10 | zero 4xx or 5xx internal links on key pages | broken URLs |
| W9 | Signup event recorded | 10 | analytics shows the signup event in the last 28 days | event name and count |

## SEO

Adapters: `search-console`, `analytics`, `treg` (optional).

| Id | Check | Points | Passes when | Evidence |
|---|---|---|---|---|
| S1 | Indexed | 15 | indexed pages are at least 90 percent of sitemap URLs | indexed count, sitemap count |
| S2 | Clicks holding | 15 | clicks over the last 28 days are not down more than 10 percent on the 28 days before | both values, change |
| S3 | Non-branded demand | 15 | non-branded clicks are at least 30 percent of clicks over 28 days | both shares |
| S4 | Key pages rank | 15 | each key page ranks in positions 1 to 10 for at least one non-branded query | page, query, position |
| S5 | Titles and descriptions | 10 | every key page has a unique title and meta description | duplicates or missing |
| S6 | Technical basics | 15 | no key page is noindexed, canonicals are self-referencing, the sitemap is submitted in Search Console | the failing item |
| S7 | Links holding (Treg) | 15 | referring domains are not down on 90 days back | both counts from Treg's backlink data |

S7 is not run without Treg; the coverage line says Treg would add backlinks and keyword difficulty.

## AI visibility

Source: the latest `ai-visibility` run per set (`get_visibility_history(set, runs: 1)`), or a fresh run.

The channel score is the set score from the run, weighted by answered prompts when there is more than one set. The checks behind the number are the run's rollups, reported, not re-scored:

| Id | Reported | Evidence |
|---|---|---|
| V1 | Score and trend | set score, vs previous run, vs four weeks back |
| V2 | Named in N of M per engine | the by-engine table row |
| V3 | Share of voice | brand share beside the top competitor's |
| V4 | Gaps | count, top three prompts |
| V5 | Citations | count of our pages cited, fastest wins |

## AI readiness

Source: the latest `agent-readiness` audit (`get_aeo_history(site)`), or a fresh audit. Reported as "passes N of M" with the list of fails. Never converted to 0 to 100 and never averaged into the overall.

## Social

Adapters: `social` (post and follower numbers where the tool exposes them), `browser` (public profile), `analytics`, `treg` (optional, follower data). One row per brand account; the channel score is the mean of the accounts.

| Id | Check | Points | Passes when | Evidence |
|---|---|---|---|---|
| SO1 | Profile says what and who | 15 | the bio states the category and the audience | bio quoted |
| SO2 | Link to the site with UTM | 10 | the profile link points at the site with `utm_source` set | the URL |
| SO3 | Posting cadence | 20 | posts in the last 28 days meet the cadence in the latest content strategy artifact, else at least 8 | count, target and its source |
| SO4 | Engagement holding | 20 | median engagements per post over the last 28 days are at or above the account's median over the 8 weeks before | both medians |
| SO5 | Followers holding | 15 | follower count over 28 days is flat or up | both counts |
| SO6 | Social sends visitors | 20 | analytics shows sessions and at least one signup from social sources in 28 days | sessions, signups |

## Paid

Adapters: `analytics`, `browser` (public ad libraries). Audited only when paid sessions or running ads exist; otherwise "not running".

| Id | Check | Points | Passes when | Evidence |
|---|---|---|---|---|
| P1 | Paid traffic tagged | 25 | every paid session carries `utm_source`, `utm_medium` and `utm_campaign` | untagged share |
| P2 | Ad and page agree | 25 | each running ad's headline claim appears in its landing page's H1 or first paragraph | ad text, page text |
| P3 | Conversion tracked | 25 | the signup or lead event fires on every paid landing page | pages without the event |
| P4 | Landing pages load | 25 | every paid landing page has lab LCP at or under 2.5 s and renders its main content without JavaScript | values per page |

Spend, bids and budgets are out of scope: the audit never reads or changes them.

## Overall

Mean of the channels scored 0 to 100. AI readiness beside it as N of M. Channels not scored (adapter missing) or not running are named and left out.

## Ranking fixes

1. Points lost by the failed check, high to low.
2. Number of other checks the fix also moves (W7 and P4 share a cause; fixing one moves both).
3. Channel order: website, SEO, social, paid.

At most five. A fix with an open task (`list_tasks`) or a pending decision is dropped. AI readiness fails are linked to the decisions `agent-readiness` raised, not raised again.

## Metric rows

```json
[
  { "source": "custom", "metric": "audit_website_score", "value": 70, "unit": "score", "period": "point", "captured_at": "2026-11-27T11:00:00Z", "run_id": "run_3be8f0" },
  { "source": "custom", "metric": "audit_seo_score", "value": 65, "unit": "score", "period": "point", "captured_at": "2026-11-27T11:00:00Z", "run_id": "run_3be8f0" }
]
```
