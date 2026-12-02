# Example: ASO audit for Cairnpad

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Cairnpad is an invented company that sells a crash-report viewer app for mobile engineers on call.

## Title block

# ASO audit: Cairnpad

Store: Apple App Store · URL: apps.example/cairnpad · Audit date: 2026-08-04 · Brand tier: Challenger, 3,400 ratings and rank 41 in Developer Tools · Overall score: 54.5/100, Grade C · Audience: mobile-engineers · Owner: Sana Velasquez (product marketing) · Quiver: artifact link added on save

## 1. Score card

| Dimension | Weight | Score (0 to 10) | Weighted points | Grade | Key issue |
|---|---|---|---|---|---|
| Title and Subtitle | 20% | 6 | 12.0 | C | Subtitle repeats the name's meaning |
| Description | 15% | 5 | 7.5 | C | First three lines open with the company, not the job |
| Visual Assets | 25% | 4 | 10.0 | D | Five screenshots show settings screens; no video |
| Ratings and Reviews | 20% | 7 | 14.0 | B | 4.6 average, no developer replies to 1-star reviews |
| Metadata and Freshness | 10% | 6 | 6.0 | C | Two locales; last update 71 days ago |
| Conversion Signals | 10% | 5 | 5.0 | C | Pro price shown only after tapping In-App Purchases |
| **Overall** | 100% | | **54.5** | **C** | |

No tier adjustment applied: Challenger apps are scored against the textbook criteria.

## 2. Top quick wins

| # | Change | Current text | Proposed text | Characters | Why it matters |
|---|---|---|---|---|---|
| 1 | Replace the subtitle | "Crash reports on your phone" (27) | "Triage crashes from your phone" (30) | 30 of 30 | "Triage" is the word in 9 of 12 interview quotes about on-call work, and the subtitle is indexed |
| 2 | Lead the first screenshot with the job | "Settings and alerts" | "See the crashing build, device and stack in one tap" | Not applicable | The first three screenshots carry most store-page conversion |
| 3 | Reply to the three newest 1-star reviews | No replies | Draft replies attached to the artifact | Not applicable | Developer replies are scored under Ratings and Reviews |

## 3. Detailed findings

**Title and Subtitle**

| Finding | Evidence | Platform | Fix |
|---|---|---|---|
| Name has no keyword | Name is "Cairnpad" (8 of 30 characters used) | Apple | Add "Crash Reports": "Cairnpad: Crash Reports" (23) |
| Subtitle restates the name | "Crash reports on your phone" | Apple | See quick win 1 |

**Visual Assets**

| Finding | Evidence | Platform | Fix |
|---|---|---|---|
| Screenshots show configuration, not the job | Screens 1 to 5 listing capture | Both | Reorder: crash list, stack view, alert, then settings |
| No preview video | Listing shows none | Apple | Record a 20-second triage clip after the screenshot reorder |

## 4. Keywords

| Keyword | Where it goes | Competitors using it | Reason | Volume |
|---|---|---|---|---|
| triage | Subtitle | Alpha Crash, Beta Alerts | Used by on-call engineers in 9 of 12 interview quotes | Not assessed |
| stack trace | Keyword field | Alpha Crash | Searched by the audience for lookups | Not assessed |
| on-call | Description first line | None | No competitor targets it | Not assessed |

## 5. Competitor comparison

| Dimension | Cairnpad | Alpha Crash | Beta Alerts |
|---|---|---|---|
| Title and Subtitle | 6 | 8 | 5 |
| Visual Assets | 4 | 7 | 6 |
| Ratings and Reviews | 7 | 8 | 6 |

## 6. Priority actions

| # | Action | Impact | Effort | Owner | Dimension |
|---|---|---|---|---|---|
| 1 | Subtitle and name change | High | Under 1 hour | Sana Velasquez | Title and Subtitle |
| 2 | Reorder and recaption screenshots | High | 1 day | Ibrahim Cole | Visual Assets |
| 3 | Reply to 1-star reviews | Medium | Under 1 hour | Sana Velasquez | Ratings and Reviews |
| 4 | Add a German locale | Low | 3 days | Not assigned | Metadata and Freshness |

Skipped: a promotional-text rewrite, because Apple does not index it and the three changes above cover the conversion gain. A price in the subtitle, because Apple prohibits pricing claims in that field.

## 7. Limitations

Not assessed without paid data: keyword search volume and difficulty, historical rankings, downloads and revenue, the Apple keyword field contents, install conversion rate and past experiments. Console exports would supply the last two. Treg would add keyword volume where a provider covers the store.

## Open decisions

1. Run the name change and the screenshot reorder in one release? Recommend: no, ship them as two releases, so the effect of each can be read.
2. Build the German locale? Recommend: no, 4% of installs come from German-speaking countries per the console export and the three-day effort is better spent on screenshots.
