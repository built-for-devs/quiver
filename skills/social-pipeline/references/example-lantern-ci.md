# Example: Social week for Lantern CI

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Lantern CI is an invented company that detects and quarantines flaky tests in CI pipelines. Its audience is staff engineers who own the CI system.

## Title block

# Social week: ci-owners 2026-12-07

Platforms: LinkedIn, X · 3 posts each · timezone UTC · Owner: Mara Okafor · Quiver: artifact art_41c9e2 · Rubric score: 31/35 (8.9 of 10)

## 1. Week plan

Two of six posts promote the product, which is the limit for six posts (ceil(3 / 3) per platform).

| Post id | Day and time | Platform | Type | Angle | Source | Hypothesis tested |
|---|---|---|---|---|---|---|
| p1 | Tue 8 Dec 09:00 | LinkedIn | report | Median rerun rate across customer pipelines | proofPoints: rerun-rate-q3 | none |
| p2 | Tue 8 Dec 14:00 | X | report | Same number, one sentence and the chart | proofPoints: rerun-rate-q3 | none |
| p3 | Wed 9 Dec 09:30 | LinkedIn | ask | Do you rerun a red build before reading the log? | hypothesis H-3 (engineers rerun before they read) | H-3 |
| p4 | Wed 9 Dec 15:00 | X | ask | Same question, poll format | hypothesis H-3 | H-3 |
| p5 | Thu 10 Dec 09:00 | LinkedIn | announce | Quarantine rules now accept path globs | content: changelog-2026-12-03 | none |
| p6 | Thu 10 Dec 13:00 | X | show | Screenshot of a glob rule and the three tests it caught | content: changelog-2026-12-03 | none |

## 2. Drafts

### p1 · LinkedIn · Tue 8 Dec 09:00 UTC

> At the median customer, 14% of CI jobs are reruns of a job that already failed once.
>
> That is across 212 pipelines in Q3. On a team running 400 jobs a day, it is about 56 jobs nobody asked for, each one a person waiting or a runner burning minutes.
>
> The reruns cluster on a small set of tests. In most pipelines, fewer than ten tests cause more than half of them.
>
> The method and the full breakdown are here: https://lantern.example/blog/rerun-rate?utm_source=linkedin&utm_medium=social&utm_campaign=rerun-rate-q4&utm_content=p1

| Claim | Source |
|---|---|
| 14% of jobs are reruns at the median customer | proofPoints: rerun-rate-q3 (212 pipelines, Q3) |
| Fewer than ten tests cause more than half of reruns in most pipelines | proofPoints: rerun-rate-q3, section 2 |

### p2 · X · Tue 8 Dec 14:00 UTC

> 14% of CI jobs at the median Lantern customer are reruns of a job that already failed. Fewer than ten tests cause most of them. 212 pipelines, Q3. https://lantern.example/blog/rerun-rate?utm_source=x&utm_medium=social&utm_campaign=rerun-rate-q4&utm_content=p2

| Claim | Source |
|---|---|
| 14% reruns, fewer than ten tests, 212 pipelines | proofPoints: rerun-rate-q3 |

### p3 · LinkedIn · Wed 9 Dec 09:30 UTC

> When a build goes red, what do you do first: read the log, or hit rerun?
>
> We hear both from CI owners and we do not know the split. Reply with which one is true on your team, and whether it depends on the repo.

No link. No claims table rows: the post states no fact about the product.

### p5 · LinkedIn · Thu 10 Dec 09:00 UTC

> Quarantine rules in Lantern now take path globs. One rule such as `services/payments/**/*_integration_test.go` quarantines every matching test that crosses your flake threshold, so you stop adding tests to a list by name.
>
> Existing name-based rules keep working. Release note: https://lantern.example/changelog/2026-12-03?utm_source=linkedin&utm_medium=social&utm_campaign=quarantine-globs&utm_content=p5

| Claim | Source |
|---|---|
| Quarantine rules accept path globs | content: changelog-2026-12-03 |
| Name-based rules keep working | content: changelog-2026-12-03 |

Drafts for p4 and p6 follow the same form in the artifact.

## 3. Skipped options

| Option | Reason skipped | Evidence |
|---|---|---|
| Customer story about Brightwell's 40% cut in reruns | The quote's permission covers the case study page only, not social | proofPoints: brightwell-quote, "use: case study" |
| "Flaky tests are a tax" opinion post | Learning L-14 records two opinion posts on this theme with no replies in Q3 | learnings L-14 |
| A fourth LinkedIn post on Friday | Calendar has no Friday social slot; filler is not drafted | content calendar, week of 7 Dec |

## 4. Coverage

Read: context (positioning, ci-owners audience, voice, proofPoints, hypotheses, learnings), calendar for the week, 9 content items, 6 quotes, social metrics for 90 days. Missing: X impressions before 1 Oct, so p2, p4 and p6 slots are marked "proposed, no history".

## Open decisions

1. Post p1 to LinkedIn on Tue 8 Dec 09:00 UTC as drafted? Recommend: yes.
2. Post p3 to LinkedIn on Wed 9 Dec 09:30 UTC as drafted? Recommend: yes, it tests H-3 in public.
3. Post p5 to LinkedIn on Thu 10 Dec 09:00 UTC as drafted? Recommend: yes.
4. The X posts p2, p4 and p6 use slots with no history. Recommend: approve p2 and p6, hold p4 and check the poll format against the X account type first.
