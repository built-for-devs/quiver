---
name: analytics-plausible
description: "Adapter: Plausible Analytics for the analytics interface. Load when an Artemis skill needs analytics and the workspace's integrations config names Plausible. Not for direct use."
metadata:
  artemis-adapter-category: "analytics"
  artemis-adapter-tool: "plausible"
  artemis-adapter-operations: "query_events, funnel, page_results_by_utm"
  artemis-adapter-connector: "Plausible Stats API v2, https://plausible.io/api/v2/query"
---

# Plausible adapter for analytics

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `analytics` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `query_events` | `event`, `from`, `to`, `interval` (optional: `day`, `week`, `month`), `breakdown` (optional property name), `filters` (optional list of `{ property, op, value }`, `op` one of `eq`, `neq`, `contains`) | `{ rows: [ { period, breakdown, events, users } ], total_events, total_users }` |
| `funnel` | `steps` (ordered list of 2 to 10 event names), `from`, `to`, `window_days` (default 14) | `{ steps: [ { event, users, from_previous, from_first } ] }`, rates 0 to 1 |
| `page_results_by_utm` | `from`, `to`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` (each optional), `goal_event` (optional) | `{ rows: [ { page, utm_source, utm_medium, utm_campaign, utm_content, sessions, users, goal_events } ] }` |

Dates are ISO 8601 (`YYYY-MM-DD`). Empty results are empty lists, never guesses.

An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step and says what would unlock it.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.analytics.plausible`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Plausible is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `api_base_url` | The Plausible host, `https://plausible.io` unless the workspace sets another. The query path is `/api/v2/query`. | every call |
| `site_id` | The site's domain exactly as added to Plausible. | every call |
| `event_goals` | Map from an interface `event` to the Plausible goal name. An event with no entry is sent as written. Plausible's API addresses events through the `event:goal` dimension. | `query_events`, `page_results_by_utm` |
| `property_dimensions` | Map from an interface property name (used in `breakdown` and `filters`) to the Plausible dimension, for example a custom property written `event:props:<name>` or a visit dimension such as `visit:country_name`. A property with no entry stops the call with the property named. | `query_events` |
| `goal_event` | The goal name used when the caller passes no `goal_event`. Optional. | `page_results_by_utm` |

Docs: https://plausible.io/docs/stats-api

## Calls

### Auth

Send `Authorization: Bearer $PLAUSIBLE_API_KEY` and `Content-Type: application/json` on every call. The key is a Stats API key. It reaches only the sites owned by the team that was selected when the key was created, and only Owner, Admin, Editor and Billing roles can create one.

Docs: https://plausible.io/docs/stats-api

### Shared request parts

Every call is `POST {api_base_url}/api/v2/query` with a JSON body.

- `site_id` (required), `metrics` (required list), `date_range` (required), `dimensions` (list, default empty), `filters` (list, default empty), `order_by` (list of `[name, "asc" or "desc"]`), `include` (`imports`, `time_labels`, `total_rows`, each default false), `pagination` (`{ "limit": 10000, "offset": 0 }` by default).
- `date_range` as `["<from>", "<to>"]` with `YYYY-MM-DD` values.
- A filter is `[operator, dimension, [clauses]]`; a row matches when any clause matches. Operators: `is`, `is_not`, `contains`, `contains_not`, `matches`, `matches_not`. Top-level filters combine with an implicit `and`. Only `is` and `contains` work with `event:goal`.
- A response is `{ "results": [ { "dimensions": [ ... ], "metrics": [ ... ] } ], "meta": { ... }, "query": { ... } }`. In each result, `dimensions` and `metrics` follow the order of the request's `dimensions` and `metrics`.
- Set `include.total_rows` to `true` and read `meta.total_rows` to page: raise `pagination.offset` by `limit` while the rows received so far are below `meta.total_rows`.
- `meta.metric_warnings` lists metrics Plausible could not calculate; the adapter does not request revenue metrics.

Docs: https://plausible.io/docs/stats-api

### query_events

Two calls, both with `date_range` `[from, to]` and `metrics` `["events", "visitors"]`.

Rows call:

- `dimensions`: the period dimension when `interval` is set, then the breakdown dimension when `breakdown` is set. Period dimension by interval: `day` is `time:day`, `week` is `time:week`, `month` is `time:month`.
- `filters`: `["is", "event:goal", ["<mapped goal>"]]`, plus one entry per caller filter on the mapped dimension: `eq` is `is`, `neq` is `is_not`, `contains` is `contains`.

Totals call: the same `filters`, no `dimensions`. Plausible counts visitors per query, so the user total cannot be summed from the rows.

Return mapping: each result becomes `{ period, breakdown, events, users }`. `period` is the value Plausible returns for the time dimension, passed through; with no `interval` it is `<from>/<to>`. `breakdown` is the breakdown dimension's value, or null. `events` is the `events` metric, `users` is the `visitors` metric. `total_events` and `total_users` come from the single result of the totals call, 0 when `results` is empty.

Time dimensions are reported in the site's Reporting Timezone, and `time` cannot be used in a filter.

Docs: https://plausible.io/docs/stats-api

### funnel

No verified endpoint: the Stats API v2 reference at https://plausible.io/docs/stats-api documents no funnel query, no funnel dimension and no funnel filter. Funnels exist in the Plausible dashboard, but the API reference gives no way to read them.

Return `{ "error": "unsupported", "detail": "Plausible's Stats API documents no funnel query; read the funnel in the Plausible dashboard or connect GA4 or PostHog" }`.

The calling skill may run `query_events` once per step to get each step's event count and visitors, and must label those numbers as per-event counts, not as a funnel. The adapter itself never builds a funnel from separate queries.

### page_results_by_utm

One call for sessions and visitors, and a second when a goal applies.

Sessions call, body:

- `date_range`: `[from, to]`.
- `metrics`: `["visits", "visitors"]`.
- `dimensions`: `["visit:entry_page", "visit:utm_source", "visit:utm_medium", "visit:utm_campaign", "visit:utm_content"]`.
- `filters`: one `["is", "visit:utm_source", ["<value>"]]`-style entry per `utm_source`, `utm_medium`, `utm_campaign` and `utm_content` the caller sent (dimensions `visit:utm_source`, `visit:utm_medium`, `visit:utm_campaign`, `visit:utm_content`). Empty when the caller sent none.

Goal call, only when the caller sent `goal_event` or the config has `goal_event`: the same body with `metrics` `["events"]` and an extra filter `["is", "event:goal", ["<mapped goal>"]]`.

Return mapping: `page` is `visit:entry_page` (the entry page of the visit, taken from the first pageview), and the four UTM fields are the four visit dimensions. `sessions` is `visits`, `users` is `visitors`. `goal_events` is the `events` value from the goal call for the same five-dimension tuple, 0 when the tuple is absent, and null when no goal applies.

The docs checked do not state how a missing UTM value is returned; pass back whatever Plausible returns.

Docs: https://plausible.io/docs/stats-api

## Rate limits

Plausible documents a shared team limit of 600 requests per hour across all API keys and MCP tool calls on Business plans. Higher limits require contacting Plausible. The reference documents no rate-limit response headers.

Docs: https://plausible.io/docs/stats-api

`query_events` and `page_results_by_utm` make up to two requests each. Run them in sequence.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). A key only reaches sites of the team it was created for; name `site_id` in the message.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Plausible documents no reset time, so report only the 600 per hour limit.
- **Not found:** return an empty result, never a guessed one. An empty `results` is an empty list, not an error.
- **Other 4xx:** the reference documents no error status codes or error body shape. Stop and return the HTTP status and the response body text as the error detail.
- **Imported data:** when `meta.imports_skip_reason` is present in a response, imported data was left out; give that reason to the calling skill for its coverage line.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns aggregate counts only. It never writes the API key to a log or to memory.
