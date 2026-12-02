# Example: Weekly report for Quillmark

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Quillmark is an invented SDK generator for API teams.

## Title block

# Weekly report: 2026-11-16 to 2026-11-22

Compared with 2026-11-09 to 2026-11-15 · timezone Europe/Dublin · Quiver: artifact "Weekly report: 2026-11-16 to 2026-11-22"

## 1. Headline

1 unusual move.

Search clicks over 28 days were 612, above their usual range of 430 to 500.

## 2. Scorecard

| Measure | Slug | This week | Last week | Change | Usual range | Range check | Source |
|---|---|---|---|---|---|---|---|
| Search clicks, 28d | `search_clicks_28d` | 612 | 520 | +92 (+18%) | 430 to 500 | outside usual | search-console |
| Sessions, 28d | `sessions_28d` | 3,140 | 3,185 | -45 (-1%) | 2,900 to 3,300 | usual | analytics |
| Signups, 28d | `signups_28d` | 214 | 209 | +5 (+2%) | 190 to 225 | usual | analytics |
| Open pipeline, USD | `pipeline_open` | not available | not available | not available | not established | not established | crm (not connected) |

Measures come from the Strategy artifact "Strategy: Quillmark, Q4 2026-09-30".

## 3. AI visibility

| Set | Run date | Score | Change vs previous run | Change vs four weeks back | Named in | Engines | Top gap |
|---|---|---|---|---|---|---|---|
| backend-docs | 2026-11-17 | 34 | +4 | +9 | 11 of 30 | 5 | "generate typed SDKs from OpenAPI": absent on 4 of 5 engines, a competitor named on all 4 |
| comparison | 2026-11-17 | 21 | -2 | +1 | 6 of 24 | 4 | "Quillmark vs OpenAPI Generator": not named on 3 of 4 engines |

The comparison set ran on 4 engines; the previous run used 5. Its change is not like for like. Engines in the latest run: chatgpt, claude, gemini, perplexity. Previous run adds copilot.

## 4. Signals from the week's runs

| Signal | Count | Detail link |
|---|---|---|
| Decisions created | 6 | quillmark.quivergtm.dev/decisions?since=2026-11-16 |
| Decisions answered | 4 | same |
| Decisions completed | 3 | same |
| Content published of planned | 2 of 3 | quillmark.quivergtm.dev/calendar |
| Tasks completed | 5 | quillmark.quivergtm.dev/tasks |
| Tasks overdue | 2 | quillmark.quivergtm.dev/tasks?overdue=1 |
| Spend | USD 3.12 | run state |
| Failed or silent runs | 1 | listening, silent: nothing above threshold |

## 5. What moved

- Search clicks, 28d: 612, +92, usual range 430 to 500. Recorded event: the post "Typed SDKs from an OpenAPI file" published 2026-11-12, link in the calendar. The post ranks for 3 queries in the search console export; whether it explains the whole change is not established.

## 6. Open work

| Item | Kind | Age in days | Link |
|---|---|---|---|
| Publish "Quillmark vs OpenAPI Generator" as drafted? | decision | 5 | quillmark.quivergtm.dev/decisions/d-2291 |
| Reply to the three unanswered threads from last week | task | 9 | quillmark.quivergtm.dev/tasks/t-884 |
| Update the pricing page screenshot | task | 4 | quillmark.quivergtm.dev/tasks/t-901 |

## Open decisions

None.

## Run finding

```json
{
  "headline": "1 unusual move",
  "line": "Search clicks over 28 days were 612, above their usual range of 430 to 500.",
  "noted": [
    { "metric": "search_clicks_28d", "value": 612, "delta": 92, "range": "outside usual" },
    { "metric": "sessions_28d", "value": 3140, "delta": -45, "range": "usual" },
    { "metric": "signups_28d", "value": 214, "delta": 5, "range": "usual" },
    { "metric": "ai_visibility_score_backend-docs", "value": 34, "delta": 4, "range": "usual" },
    { "metric": "ai_visibility_score_comparison", "value": 21, "delta": -2, "range": "not established" }
  ],
  "produced": [ { "kind": "artifact", "url": "https://quillmark.quivergtm.dev/artifacts/weekly-2026-11-16" } ],
  "delivered": [ "webhook" ],
  "cost_usd": 0.31,
  "failed_step": null
}
```
