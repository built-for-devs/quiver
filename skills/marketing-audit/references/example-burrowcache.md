# Example: Marketing audit for Burrowcache

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Burrowcache is an invented company: a remote build cache for Bazel, Nx and Turborepo monorepos, sold to platform teams. Owners from memory: website Jonah Feld, SEO Ana Brito, social Ruth Adeyemi. Connected: PostHog, Search Console, Typefully, Playwright local. Not connected: Treg.

## Title block

# Marketing audit: burrowcache.dev 2026-11-27

Audience: platform-teams · Full audit · Compared with: 2026-09-30 · Owner: Jonah Feld · Quiver: quivergtm.dev/a/art_9e22d1

## 1. Scorecard

Overall 52 (mean of website, SEO, AI visibility, social). AI readiness: passes 11 of 17.

| Channel | Score | Checks passed | Last audit | Change | Scored on |
|---|---|---|---|---|---|
| Website | 65 | 6 of 9 | 60 | +5 | 2026-11-27 |
| SEO | 65 | 4 of 6 run | 70 | -5 | 2026-11-27 |
| AI visibility | 24 | from run | 18 | +6 | 2026-11-24 |
| AI readiness | 11 of 17 | 11 of 17 | 9 of 17 | +2 | 2026-11-26 |
| Social | 55 | 6 of 11 run | 50 | +5 | 2026-11-27 |
| Paid | not running | none | not running | none | 2026-11-27 |

## 2. Website

65 of 100 points.

| Id | Check | Points | Result | Evidence |
|---|---|---|---|---|
| W1 | Says what and who | 15 | pass | "Burrowcache is a remote build cache for platform teams running Bazel, Nx or Turborepo monorepos." |
| W2 | One primary action above the fold | 10 | pass | "Start free" at 1440 px and 375 px |
| W3 | Pricing one click from home | 10 | pass | nav link /pricing, 200 |
| W4 | Messaging matches context | 15 | fail | /features uses "blazing" (`wordsToAvoid`); no pillar on /integrations |
| W5 | Proof traces to context | 10 | fail | hero "40% faster CI builds" not in `proofPoints`; nearest entry: "median cache hit rate 78% across beta teams" |
| W6 | Works on mobile | 10 | pass | 6 of 6 key pages at 375 px |
| W7 | Home page speed | 10 | fail | lab LCP 3.4 s; LCP element is the hero video poster |
| W8 | No broken internal links | 10 | pass | 0 of 212 |
| W9 | Signup event recorded | 10 | pass | `signup_completed`, 164 in 28 days |

## 3. SEO

55 of 85 points available = 65. S7 not run.

| Id | Check | Points | Result | Evidence |
|---|---|---|---|---|
| S1 | Indexed | 15 | pass | 118 of 124 sitemap URLs |
| S2 | Clicks holding | 15 | pass | 1,840 vs 1,710, +8% |
| S3 | Non-branded demand | 15 | fail | 22% (405 of 1,840) |
| S4 | Key pages rank | 15 | fail | /remote-cache best non-branded position 14, "monorepo build cache" |
| S5 | Titles and descriptions | 10 | pass | 6 of 6 unique |
| S6 | Technical basics | 15 | pass | no noindex, self-canonicals, sitemap submitted |
| S7 | Links holding (Treg) | 15 | not run | Treg not connected |

## 4. AI visibility

24, from the run of 2026-11-24 on set `monorepo-build-speed`: quivergtm.dev/a/art_77f310.

| Id | Reported | Value |
|---|---|---|
| V1 | Score and trend | 24.0; +2.1 on previous, +6.0 on four weeks back |
| V2 | Named in N of M | Perplexity 9 of 30, ChatGPT 7 of 30, Claude 5 of 30, Gemini 5 of 29 |
| V3 | Share of voice | Burrowcache 21%, Cachewell 58% |
| V4 | Gaps | 6; top: "how to speed up bazel builds in ci" |
| V5 | Citations | 3 own pages cited 14 times; fastest win buildnotes.dev/nx-caching |

## 5. AI readiness

Passes 11 of 17, audit of 2026-11-26: quivergtm.dev/a/art_77f9a4.

| # | Check | Decision raised by agent-readiness |
|---|---|---|
| 2 | llms.txt | D1 |
| 6 | Organization schema | D2 |
| 11 | Answer-first structure | D3 |
| 13 | Comparison pages | D4 |
| 14 | Pricing without JavaScript | D5 |
| 16 | Core Web Vitals | D6 |

## 6. Social

55: LinkedIn 90, X 19 (15 of 80 points).

| Id | Check | Points | LinkedIn | X | Evidence |
|---|---|---|---|---|---|
| SO1 | Profile says what and who | 15 | pass | fail | X bio: "Builds, but faster." |
| SO2 | Link with UTM | 10 | fail | fail | no `utm_source` on either |
| SO3 | Posting cadence | 20 | pass | fail | 11 and 3; target 8 from the content strategy of 2026-10-02 |
| SO4 | Engagement holding | 20 | pass | not run | Typefully exposes no X engagement |
| SO5 | Followers holding | 15 | pass | pass | snapshots: 2,410 to 2,488; 1,102 to 1,109 |
| SO6 | Social sends visitors | 20 | pass | fail | 312 sessions, 9 signups; 41 sessions, 0 signups |

## 7. Paid

Not running: no paid sessions in 28 days, no ads in the LinkedIn or Google public ad libraries.

## 8. Top fixes

| # | Fix | Check | Points lost | Owner | Due | Decision |
|---|---|---|---|---|---|---|
| 1 | Replace "blazing" on /features; add a pillar claim to /integrations | W4 | 15 | Jonah Feld | 2026-12-04 | D1 |
| 2 | Rewrite /remote-cache around "monorepo build cache" | S4 | 15 | Ana Brito | 2026-12-11 | D2 |
| 3 | Replace "40% faster CI builds" with the 78% cache hit rate | W5 | 10 | Jonah Feld | 2026-12-02 | D3 |
| 4 | Swap the hero video for a static image | W7 | 10 | Jonah Feld | 2026-12-09 | D4 |
| 5 | Post on X twice a week from the LinkedIn calendar | SO3 | 10 | Ruth Adeyemi | 2026-12-31 | D5 |

S4 ranks above S3 because ranking /remote-cache also moves non-branded clicks. Left out: S3 has open task T-212 (Ana Brito).

## 9. Coverage

Read: context, competitors, 56 days of metric snapshots, the visibility run of 2026-11-24, the AEO audit of 2026-11-26, the audit of 2026-09-30, open tasks. Treg would add backlinks, keyword difficulty and X engagement.

## Open decisions

- D1 | yes_no | marketing-audit | Create the task 'Fix messaging on /features and /integrations' for Jonah Feld, due 2026-12-04? | recommend: yes | reason: 15 points on W4 | score: 27/30 | evidence: https://burrowcache.dev/features | artifact: quivergtm.dev/a/art_9e22d1
- D2 | yes_no | marketing-audit | Create the task 'Rewrite /remote-cache' for Ana Brito, due 2026-12-11? | recommend: yes | reason: 15 points on S4, also moves S3 | score: 27/30 | evidence: Search Console, "monorepo build cache", position 14 | artifact: quivergtm.dev/a/art_9e22d1
- D3 | yes_no | marketing-audit | Create the task 'Replace the hero claim' for Jonah Feld, due 2026-12-02? | recommend: yes | reason: 10 points on W5, unsourced claim | score: 27/30 | evidence: https://burrowcache.dev/ | artifact: quivergtm.dev/a/art_9e22d1
- D4 | yes_no | marketing-audit | Create the task 'Swap the hero video' for Jonah Feld, due 2026-12-09? | recommend: yes | reason: 10 points on W7, LCP 3.4 s | score: 27/30 | evidence: https://burrowcache.dev/ | artifact: quivergtm.dev/a/art_9e22d1
- D5 | yes_no | marketing-audit | Create the task 'Post on X twice a week' for Ruth Adeyemi, due 2026-12-31? | recommend: no | reason: 10 points on SO3, but X sent 0 signups in 28 days | score: 27/30 | evidence: PostHog social sessions, 28 days | artifact: quivergtm.dev/a/art_9e22d1
