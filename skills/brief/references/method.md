# Brief method detail

## Sources and the fields used from each

| Section | Tool | Fields used | Fallback when the tool is missing |
|---|---|---|---|
| Due | `get_this_week` | overdue tasks, tasks due, content scheduled, `unavailable` | `list_tasks` filtered to open tasks due this week |
| Pending decisions | `list_decisions(status: "pending")`, `list_decisions(status: "answered")` | id, question, recommend, score, created_at | "Decisions: not available from this Quiver connector." |
| In review | `list_artifacts(status: "review")` | title, type, updated date, link | none needed; the tool exists in every workspace |
| Context proposals | `list_proposals(status: "pending")` | field, proposed change, source | none needed |
| Last agent runs | `spend(period: "7d")` and the per-job finding | job, `headline`, `line`, `noted`, `failed_step`, cost | "No agent runs in this workspace." |

## The finding record

The agent ends every run, including a failed one, with this record in run state. The brief reads the last one per job.

```json
{
  "headline": "0 unusual moves",
  "line": "The numbers held in their usual range, with 13 search clicks over 28 days.",
  "noted": [
    { "metric": "search impressions, 28d", "value": 1596, "delta": 21, "range": "usual" },
    { "metric": "average position", "value": 10.09, "delta": -5.86, "range": "not established" }
  ],
  "produced": [ { "kind": "decision", "id": "dec_41" } ],
  "delivered": [ "webhook" ],
  "cost_usd": 0.42,
  "failed_step": null
}
```

Print `headline` and `line` verbatim. Print a `noted` entry only when its `range` is `unusual`. Print `failed_step` whenever it is not null, and sort that job first.

## Caps

| Section | Cap | Over the cap |
|---|---|---|
| Due | 7 lines | "and <n> more in Quiver" with the Tasks link |
| Pending decisions | 10 lines | "and <n> more; run /artemis:decisions to see all" |
| In review | 5 lines | "and <n> more in review" |
| Context proposals | 5 lines | "and <n> more on the Context page" |
| Last agent runs | one line per job | no cap; jobs are few |

## Applying memory

Memory changes shape, never content. Examples that apply: "skip the runs section", "only my tasks", "decisions first". "Decisions first" moves the pending decisions section to the top for that person; the other sections keep their order. A memory that asks to hide pending decisions entirely is not applied; say so once and keep the section, because decisions block other people's work.
