# Method detail

## Tile format

| Field | Rule |
|---|---|
| Question | the role's question, in their words |
| Metric slug | from `get_metrics` or the strategy; a new one is lowercase snake case with the period, such as `signups_28d` |
| Definition | event name, filter, aggregation (count, unique, median), window |
| Source | analytics, search_console, social, crm, email, visibility or custom |
| Where | `analytics tool` for analytics data; `Quiver Analytics page` for other sources |
| Chart | line for a trend, bar for a comparison across groups, number for a single reading, funnel for stage conversion, table for a ranked list |
| Benchmark | own usual range, strategy target, external benchmark with source and date, or "no external benchmark" |

A question with no event: "needs tracking", with the event to add. Eight tiles at most per dashboard.

## Benchmarks

1. **Own usual range.** Sort the metric's last eight readings, drop the highest and the lowest, take the lowest and highest of the six that remain. With fewer than eight readings: "not established".
2. **Strategy target.** The target in the latest Strategy artifact for that slug; blank when none.
3. **External.** Only when the person gives a source URL and the date it was read. The cell shows the figure, source and date.

Worked example: `signups_28d` has eight readings: 190, 195, 200, 205, 210, 214, 220, 238. Drop 190 and 238. Usual range 195 to 220. The strategy target is 260. External: no external benchmark.

## Alerts

| Field | Rule |
|---|---|
| Metric | slug |
| Condition | outside usual range, or crosses target, evaluated at the metric's reading cadence |
| Owner | a named person |
| Action | the first thing the owner does, in one line |
| Notify | the workspace's notification webhook, or the analytics tool's alert, naming the recipient |

An alert with no action is removed and the measure stays a chart. At most five alerts per role.

## Roles and typical questions

These prompt the interview; the person's own questions replace them.

| Role | Cadence | Questions to draw out |
|---|---|---|
| Founder or leader | weekly | Are the key results moving? Is pipeline building? Where do new developers come from? |
| Marketing lead | daily | What moved against its usual range? Which content is being read? Which channels bring activated accounts? |
| Content | weekly | Which posts are read to the end? Which rank? What needs a refresh? |
| DevRel and community | weekly | Where do questions go unanswered? Which docs pages do new developers stall on? |
| Growth or product | daily | Where does the journey leak? How long to first value? |
| Partnerships | monthly | Which partners' integrations are used? Partner-sourced signups? |

## Build checks

| Check | Result recorded |
|---|---|
| Tool can create a dashboard | yes, no, or unknown |
| Tool can create tiles from events | yes, no, or unknown |
| Tool can create alerts | yes, no, or unknown |
| Existing dashboards found | names listed, never modified |

"Unknown" is resolved by trying on a yes; a failure is reported by name.
