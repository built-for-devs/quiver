# Example: Signal report for Tern Metrics

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Tern Metrics is an invented company that hosts OpenTelemetry collectors for small teams.

## Title block

# Signal report: how do small teams decide what to sample in traces?

Audience: sre · Period 2025-01-01 to 2025-06-30 · 2025-07-02 · Adapters: Treg connected, listening not connected · Quiver: artifacts/sm-0063

## 1. Question and method

Question: when a team runs its own collector, how does it decide which traces to drop?

| Source | Query or filter | Found | Kept | Dropped |
|---|---|---|---|---|
| Hacker News | "tail sampling", "trace costs", "otel collector" | 38 | 11 | 27 (questions, vendor posts) |
| Reddit r/devops, r/sre | "sampling" with "we", "our" | 29 | 9 | 20 (hypotheticals) |
| GitHub issues, two collector repos | label `question`, "sampling" sorted by reactions | 22 | 8 | 14 (duplicates) |
| G2 | competitor pages, "cost" in review | 12 | 3 | 9 (no detail) |
| Job posts | "observability engineer", "otel" | 40 | 0 | skipped: show stack, not decisions |

## 2. Patterns

| Pattern | Authors | Sources | Sentiment | Alternatives | Quotes |
|---|---|---|---|---|---|
| "Sample by error first, keep the rest at one percent" | 7 | HN, Reddit, GitHub | mixed | vendor head sampling | Q1, Q2 |
| "We sample by what finance complained about" | 4 | HN, Reddit | negative | none | Q3 |
| "Tail sampling needs memory we don't have" | 5 | GitHub, Reddit | negative | switching to head sampling | Q4 |

## 3. Weak signals

| Signal | Authors | Source | What would confirm it |
|---|---|---|---|
| Teams adopt hosted collectors after a bill spike | 2 | G2 | two interviews with teams that switched |

## 4. Quotes

1. "Errors first, one percent of the rest, and we revisit when the bill arrives." Q1 | unstated | Hacker News | https://news.example.com/item/101 | 2025-03-14
2. "Honestly, our sampling rule is whatever the last outage taught us." Q2 | SRE | Reddit | https://forum.example.com/t/204 | 2025-04-02
3. "Finance asked why traces cost more than the app." Q3 | unstated | Hacker News | https://news.example.com/item/187 | 2025-05-09
4. "Tail sampling OOMs our collector on 2 GB." Q4 | platform engineer | GitHub | https://git.example.com/otel/issues/812 | 2025-02-20

## 5. Bias and limits

- Hacker News and Reddit skew to engineers at larger or more technical companies than the audience.
- G2 reviews were few; two mention an incentive.
- The sample cannot say how many teams never sample at all.

## 6. Hypotheses and context

| Hypothesis or field | Signal | Evidence | Research needed |
|---|---|---|---|
| H1: small teams do not tune sampling | contradicts | Patterns 1 and 3, 11 authors | none |
| coreProblem | possible addition: cost surprises drive sampling changes | Pattern 2 | two interviews with SREs at teams under 50 people |

## 7. Filed and follow-ups

| Item | Type | Link |
|---|---|---|
| Pattern 1 | research entry | research/0518 |
| Pattern 3 | research entry | research/0519 |
| Ask two SREs at small teams about cost-driven sampling changes | task | tasks/1311 |

## Open decisions

1. Run the same question on GitHub discussions of two further collectors? Recommend: yes, because Pattern 3 rests on three repos only.
