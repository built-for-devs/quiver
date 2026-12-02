---
name: analytics-posthog
description: "Adapter: PostHog for the analytics interface. Load when an Artemis skill needs analytics and the workspace's integrations config names PostHog. Not for direct use."
metadata:
  artemis-adapter-category: "analytics"
  artemis-adapter-tool: "posthog"
  artemis-adapter-operations: "query_events, funnel, page_results_by_utm"
  artemis-adapter-connector: "PostHog Query API, https://us.posthog.com/api/projects/{project_id}/query/ (host from the workspace mapping)"
---

# PostHog adapter for analytics

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `analytics` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `query_events` | `event`, `from`, `to`, `interval` (optional: `day`, `week`, `month`), `breakdown` (optional property name), `filters` (optional list of `{ property, op, value }`, `op` one of `eq`, `neq`, `contains`) | `{ rows: [ { period, breakdown, events, users } ], total_events, total_users }` |
| `funnel` | `steps` (ordered list of 2 to 10 event names), `from`, `to`, `window_days` (default 14) | `{ steps: [ { event, users, from_previous, from_first } ] }`, rates 0 to 1 |
| `page_results_by_utm` | `from`, `to`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` (each optional), `goal_event` (optional) | `{ rows: [ { page, utm_source, utm_medium, utm_campaign, utm_content, sessions, users, goal_events } ] }` |

Dates are ISO 8601 calendar days (`2026-11-01`). `from` is inclusive and `to` is inclusive of its whole day. Empty results are empty lists, never guesses.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.analytics.posthog`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "PostHog is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `host` | `https://us.posthog.com` or `https://eu.posthog.com`, or the self-hosted domain. Private endpoints use this host, not the `i.` ingestion host | all operations |
| `project_id` | The numeric PostHog project id | all operations |
| `pageview_event` | Event name that records a page view. PostHog's web library names it `$pageview` | `page_results_by_utm` |
| `page_property` | Event property that holds the page path. PostHog documents `$pathname` for the path and `$current_url` for the full URL | `page_results_by_utm` |
| `session_property` | Event property that holds the session id. PostHog's web library and mobile SDKs set `$session_id` | `page_results_by_utm` |
| `utm_properties` | Map of `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` to the event property names. PostHog documents `$utm_source`, `$utm_medium`, `$utm_campaign`, `$utm_content` | `page_results_by_utm` |
| `event_aliases` | Optional map of names callers use to the workspace's event names | `query_events`, `funnel`, `page_results_by_utm` |
| `exclude_test_accounts` | Optional boolean. When true, funnel queries set `filterTestAccounts` | `funnel` |

## Calls

Every operation is `POST {host}/api/projects/{project_id}/query/` with `Content-Type: application/json`. Include a descriptive `name` in each body; PostHog records it in its `query_log` table.

### Auth

A personal API key with the `query:read` scope, sent as `Authorization: Bearer $POSTHOG_PERSONAL_API_KEY`. The env var is `$POSTHOG_PERSONAL_API_KEY`. OAuth access tokens use the same header. The adapter never uses the project token that is used for event capture.

Docs: https://posthog.com/docs/api and https://posthog.com/docs/api/query

### How HogQL calls are built

`query_events` and `page_results_by_utm` send a `HogQLQuery`:

```json
{ "name": "events by day", "query": { "kind": "HogQLQuery", "query": "SELECT count() FROM events WHERE timestamp >= now() - INTERVAL 7 DAY" } }
```

The response carries `results` (a list of rows) and `columns`, `types` and `hasMore`. The adapter selects columns in a fixed order and reads each row by position in that order. Rows are positional arrays that line up with `columns`. A HogQL query returns at most 100 rows unless it sets its own `LIMIT`, and at most 50,000 rows per query; the adapter always sets a `LIMIT`.

Rules the adapter follows when it writes HogQL:

- Dates become `timestamp >= toDateTime('2026-11-01') AND timestamp < toDateTime('2026-11-30') + INTERVAL 1 DAY`.
- A string value is written as a single-quoted literal with backslash and single quote escaped. An event name or property name must match `^[A-Za-z_$][A-Za-z0-9_$]*$` or the call stops. Property access is `properties.name` (documented with `properties.$current_url`).
- `OFFSET` is rejected with HTTP 400 for personal API keys. The adapter never uses it.
- Every query has a time range, because PostHog documents long ranges as the main cost driver.

Docs: https://posthog.com/docs/api/queries

### `query_events`

Read only.

1. Resolve `event` through `event_aliases`.
2. Build the period expression from `interval`: `day` uses `toStartOfDay(timestamp)`, `week` uses `toStartOfWeek(timestamp)`, `month` uses `toStartOfMonth(timestamp)`. With no `interval`, the query has no period column and `period` is null in each row.
3. Build the breakdown expression `toString(properties.<breakdown>)` when `breakdown` is set, else no breakdown column and `breakdown` is null.
4. Map `filters` to `AND` conditions on `properties.<property>`: `eq` to `=`, `neq` to `!=`, `contains` to `like '%value%'`.
5. Send the grouped query:

   ```sql
   SELECT toStartOfDay(timestamp) AS period, count() AS events, count(DISTINCT person_id) AS users
   FROM events
   WHERE event = 'signed_up' AND timestamp >= toDateTime('2026-11-01') AND timestamp < toDateTime('2026-11-30') + INTERVAL 1 DAY
   GROUP BY period ORDER BY period LIMIT 10000
   ```

6. Send a second ungrouped query with the same `WHERE` for `total_events` and `total_users`, because distinct users across the range cannot be summed from per-period rows.
7. Return rows as `{ period, breakdown, events, users }` with `period` as an ISO 8601 date. A range with no events returns `{ rows: [], total_events: 0, total_users: 0 }`.

Docs: https://posthog.com/docs/api/queries and https://posthog.com/docs/sql/expressions

### `funnel`

Read only. The adapter sends PostHog's `FunnelsQuery`, not HogQL.

1. Body:

   ```json
   {
     "name": "signup to subscription funnel",
     "query": {
       "kind": "FunnelsQuery",
       "dateRange": { "date_from": "2026-11-01", "date_to": "2026-11-30" },
       "series": [ { "kind": "EventsNode", "event": "signed_up" }, { "kind": "EventsNode", "event": "subscription_started" } ],
       "funnelsFilter": { "funnelWindowInterval": 14, "funnelWindowIntervalUnit": "day" }
     }
   }
   ```

   `series` has one `EventsNode` per entry in `steps`, in order, with names resolved through `event_aliases`. `funnelWindowInterval` is `window_days`. When `exclude_test_accounts` is true, add `"filterTestAccounts": true` to the query.
2. With the default `steps` visualization, `results` is one object per step in series order, each with `name`, `order` and `count` (users who reached that step).
3. PostHog returns counts only. The adapter computes `from_previous` as `count / previous count` and `from_first` as `count / first count`, each rounded to four decimals. The first step has both at 1 when its count is above 0. A zero denominator yields 0.
4. Return `{ steps: [ { event: name, users: count, from_previous, from_first } ] }`.

Docs: https://posthog.com/docs/api/queries (section "Funnel queries")

### `page_results_by_utm`

Read only.

1. Group by session. In the subquery, each session takes the page and the four UTM values from its earliest page view, and counts the goal events it contained. In the outer query, group by page and UTM values.
2. Column names come from the mapping: the session id from `session_property`, the page from `page_property`, each UTM from `utm_properties`. With `pageview_event` `$pageview`, `page_property` `$pathname`, the default session and UTM properties, and `goal_event` `signed_up`:

   ```sql
   SELECT page, utm_source, utm_medium, utm_campaign, utm_content,
          count() AS sessions, count(DISTINCT person_id) AS users, sum(goals) AS goal_events
   FROM (
     SELECT properties.$session_id AS session,
            any(person_id) AS person_id,
            argMinIf(properties.$pathname, timestamp, event = '$pageview') AS page,
            argMinIf(properties.$utm_source, timestamp, event = '$pageview') AS utm_source,
            argMinIf(properties.$utm_medium, timestamp, event = '$pageview') AS utm_medium,
            argMinIf(properties.$utm_campaign, timestamp, event = '$pageview') AS utm_campaign,
            argMinIf(properties.$utm_content, timestamp, event = '$pageview') AS utm_content,
            countIf(event = 'signed_up') AS goals
     FROM events
     WHERE (event = '$pageview' OR event = 'signed_up')
       AND timestamp >= toDateTime('2026-11-01') AND timestamp < toDateTime('2026-11-30') + INTERVAL 1 DAY
       AND properties.$session_id IS NOT NULL
     GROUP BY session
   )
   WHERE utm_source = 'newsletter'
   GROUP BY page, utm_source, utm_medium, utm_campaign, utm_content
   ORDER BY sessions DESC LIMIT 100
   ```

3. Each optional `utm_*` input adds an equality condition in the outer `WHERE`. With no `goal_event`, the adapter drops the goal event from the inner `WHERE` and from `countIf`, and returns `goal_events` as null.
4. A session counts toward the page it entered on. `users` is distinct people among those sessions.
5. Return rows as `{ page, utm_source, utm_medium, utm_campaign, utm_content, sessions, users, goal_events }`.

Docs: https://posthog.com/docs/data/events (the UTM and `$pathname` properties), https://posthog.com/docs/data/sessions (`$session_id`) and https://posthog.com/docs/sql/aggregations (`argMinIf`, `countIf`)

## Rate limits

PostHog documents these project-level limits for the query endpoint: 2,400 requests per hour, 240 per minute, 3 queries running concurrently, 60 threads per query and 10 seconds of maximum execution time. The vendor states the limits are fixed. Queries made with a personal API key also draw from an hourly read budget; when it is exhausted the API returns 429 with the code `api_queries_budget_exceeded` and a `Retry-After` header. Responses carry `X-PostHog-Query-Bytes-Read` and `X-PostHog-Query-Budget-Remaining-Bytes`. The adapter stops at a limit and reports it with the `Retry-After` value. The endpoint is for analysis, not export; the adapter does not page through large event sets.

Docs: https://posthog.com/docs/api/queries (section "Rate limits") and https://posthog.com/docs/api

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **400:** PostHog's error body has `type`, `code`, `detail` and `attr` (for example `{ "type": "validation_error", "code": "invalid_project", "detail": "Invalid Project ID.", "attr": "project_id" }`). A rejected `OFFSET` also returns 400. Report `detail`; do not retry with changed values.
- **403 with a scope message:** the personal API key lacks `query:read`. Say so.

Docs: https://posthog.com/docs/api

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns counts, rates and page paths only. It never returns person ids, distinct ids, emails or person properties, and never writes the HogQL result set to an artifact, a log or memory beyond the interface fields.
