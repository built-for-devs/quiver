# Example: Community health report for Mossgate

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Mossgate is a fully invented company: an open-source API gateway.

## Title block

# Community health: Mossgate forum

Audience: platform-engineers · 2026-11-16 to 2026-11-22 · As of 2026-11-23 · Reply target 24 hours · Owner: Priya Natarajan · Quiver: https://app.quiver.example/artifacts/a_e61b08

## 1. Measures

Read through the community adapter: 5 forum categories, 47 threads, 311 replies.

| Measure | This period | Previous period | Change | How counted |
|---|---|---|---|---|
| Threads opened | 47 | 39 | +8 | top-level posts in the period |
| Threads eligible | 45 | 39 | +6 | 2 threads opened in the last 24 hours excluded |
| Threads unanswered | 3 of 45 (6.7%) | 6 of 39 (15.4%) | -8.7 points | no reply after 24 hours |
| Median time to first reply | 3.2 hours | 4.1 hours | -0.9 hours | opened to first reply by anyone but the asker |
| Answered first by a member | 23 of 42 (54.8%) | 15 of 33 (45.5%) | +9.3 points | team list supplied by Priya |
| Active members | 63 | 58 | +5 | posted a thread or reply |
| New members who posted | 12 | no comparison | | first post in the period |
| Helpers who went quiet | 2 | 1 | +1 | 3 or more replies last period, none this period |

## 2. Unanswered threads

| Thread | Opened | Waiting (hours) | Topic | What it needs | Owner |
|---|---|---|---|---|---|
| Rate limit per consumer returns 429 for all (t/3381) | 2026-11-19 | 31 | rate limit configuration | docs answer plus one question | Priya Natarajan |
| Mossgate or Envoy for a small cluster? (t/3390) | 2026-11-20 | 27 | comparison | a factual answer, no reply from a competitor's side | Priya Natarajan |
| Auth plugin fails to load on arm64 (t/3402) | 2026-11-20 | 26 | errors | an engineer | Amira Haddad |

## 3. What is being asked

| Topic | Threads | Previous | Change | Answered share | Example thread |
|---|---|---|---|---|---|
| Rate limit configuration | 11 | 4 | +7 | 10 of 11 | t/3381 |
| Plugin install errors | 9 | 8 | +1 | 9 of 9 | t/3367 |
| Auth plugin how-to | 8 | 9 | -1 | 8 of 8 | t/3374 |
| Comparison with another gateway | 6 | 3 | +3 | 5 of 6 | t/3390 |
| Other | 13 | 15 | -2 | 12 of 13 | t/3359 |

## 4. Rising topics

| Topic | Count and previous | What it looks like | Evidence threads | Routed to |
|---|---|---|---|---|
| Rate limit configuration | 11, previous 4 | docs gap: 7 of 11 answers pointed to the same guide section on per-consumer limits | t/3381, t/3385, t/3396 | research entry RE-52; task for docs |
| Comparison with another gateway | 6, previous 3 | comparison: askers weigh Mossgate against Envoy for small clusters, and name operational overhead as the reason | t/3390, t/3398, t/3410 | research entry RE-53 |

## 5. Who is active

| Handle | Answers given to others | Threads started | Note |
|---|---|---|---|
| kiran_s | 9 | 1 | answered 4 of the 11 rate limit threads |
| lenox | 7 | 0 | |
| priya-d | 5 | 2 | |

Went quiet: two members who gave 3 or more answers last period and none this period. Noted for `artemis:ambassador-program`.

## 6. Reply drafts

### t/3381 Rate limit per consumer returns 429 for all

Link used: https://mossgate.example/docs/rate-limiting (content record c_31).

> That behaviour matches the default: a limit set without a consumer key applies to everyone. The "Per-consumer limits" section of the guide shows the key setting. Could you paste the plugin block from your config? That shows which key it uses.

### t/3390 Mossgate or Envoy for a small cluster?

Link used: https://mossgate.example/docs/deployment-sizes (content record c_38).

> The sizing page lists the resources Mossgate needs at 1, 3 and 10 nodes, which is the part most small clusters ask about. What do you run, and what is the part you want to avoid operating? That decides which comparison helps.

### t/3402 Auth plugin fails to load on arm64

Link used: https://mossgate.example/docs/plugins/install (content record c_33).

> Thanks for the log. The install guide lists the supported platforms, and arm64 is not marked on the auth plugin's row. Could you share the Mossgate version and the plugin version? The team will look at it.

Task created: "Reproduce the auth plugin load failure on arm64 from t/3402" for Amira Haddad, due 2026-11-25.

## 7. Routed

| Finding | Went to | Link |
|---|---|---|
| Rate limit rising topic | research entry and a docs task for Priya Natarajan | RE-52 |
| Comparison rising topic | research entry | RE-53 |
| arm64 load failure | task for Amira Haddad | T-418 |
| Helpers who went quiet | note for ambassador-program | none |

## Open decisions

1. The team list is Priya, Amira and Jonas. Confirm it is complete, since it sets the member-first share. Recommend: confirm.
