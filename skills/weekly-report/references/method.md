# Method detail

## Usual range

A measure's usual range comes from its own last eight weekly readings before the current week, taken at the same weekday and hour as the report's week end.

1. Sort the eight readings.
2. Drop the highest and the lowest.
3. The usual range is the lowest and highest of the remaining six.
4. A current reading inside that range is "usual"; above or below it is "outside usual".
5. With fewer than eight earlier readings the range is "not established" and the row shows no band.

Worked example: eight earlier weekly readings of `search_clicks_28d` are 410, 430, 445, 450, 470, 485, 500, 520. Drop 410 and 520. The remaining six are 430, 445, 450, 470, 485 and 500, so the usual range is 430 to 500.

## Delta

Delta is the absolute change in the measure's own unit from the last week's reading: `current - previous`. A percentage appears only in the scorecard's change column, beside the absolute number. For `average_position`, a negative delta means the position number fell, which is a better ranking; the row says "lower number" so the sign is not misread.

## AI visibility comparison

For each set the report needs three runs: the latest, the one before it, and the run closest to four weeks before the latest.

| Field | Source |
|---|---|
| Date | the run's `finished_at` |
| Score | the run's `score` |
| Named in | the run's `named_in` as N of M |
| Engines | the run's `engines` |
| Top gap | first item of the run's `gaps` |
| Comparable | true when the engine lists of the two runs match |

When Comparable is false, the report prints the two engine lists and says the change is not like for like.

## Finding record

| Field | Rule |
|---|---|
| `headline` | "<n> unusual moves" or "1 unusual move"; n counts `noted` rows with range "outside usual" |
| `line` | one sentence, one number from `noted`, no verdict words |
| `noted` | one row per scorecard measure with a reading and per AI visibility set with a run: `metric`, `value`, `delta`, `range` |
| `range` | "usual", "outside usual" or "not established" |
| `produced` | each artifact or decision written, as `{ "kind", "url" }` or `{ "kind", "id" }` |
| `delivered` | channels the runner confirms; `[]` in a session |
| `cost_usd` | the run's cost when the host reports one (the runner); `0` otherwise |
| `failed_step` | null, or the name of the failing step |

## Signals

| Signal | Source | Shown as |
|---|---|---|
| Decisions created, answered, completed | `list_decisions(since)` | three counts with the oldest pending link |
| Content published against calendar | `get_content_calendar`, `list_content` | published of planned |
| Tasks completed and overdue | `list_tasks` | two counts with links to the oldest overdue |
| Spend | `spend(period)` | one number |
| Failed or silent runs | performance log, decisions | count with links |
