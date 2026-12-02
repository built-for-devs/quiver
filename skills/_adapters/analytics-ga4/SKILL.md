---
name: analytics-ga4
description: "Adapter: Google Analytics 4 for the analytics interface. Load when an Artemis skill needs analytics and the workspace's integrations config names GA4. Not for direct use."
metadata:
  artemis-adapter-category: "analytics"
  artemis-adapter-tool: "ga4"
  artemis-adapter-operations: "query_events, funnel, page_results_by_utm"
  artemis-adapter-connector: "Google Analytics Data API, https://analyticsdata.googleapis.com (v1beta runReport, v1alpha runFunnelReport)"
---

# GA4 adapter for analytics

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `analytics` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `query_events` | `event`, `from`, `to`, `interval` (optional: `day`, `week`, `month`), `breakdown` (optional property name), `filters` (optional list of `{ property, op, value }`, `op` one of `eq`, `neq`, `contains`) | `{ rows: [ { period, breakdown, events, users } ], total_events, total_users }` |
| `funnel` | `steps` (ordered list of 2 to 10 event names), `from`, `to`, `window_days` (default 14) | `{ steps: [ { event, users, from_previous, from_first } ] }`, rates 0 to 1 |
| `page_results_by_utm` | `from`, `to`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` (each optional), `goal_event` (optional) | `{ rows: [ { page, utm_source, utm_medium, utm_campaign, utm_content, sessions, users, goal_events } ] }` |

Dates are ISO 8601 (`YYYY-MM-DD`). Empty results are empty lists, never guesses.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.analytics.ga4`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "GA4 is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `property_id` | The numeric GA4 property id. The path segment is `properties/{property_id}`. | every call |
| `event_names` | Map from an interface `event` to the GA4 `eventName` value. An event with no entry is sent as written. | `query_events`, `funnel` |
| `property_dimensions` | Map from an interface property name (used in `breakdown` and `filters`) to the GA4 API dimension name, for example an event-scoped custom dimension written `customEvent:<parameter_name>`. A property with no entry stops the call with the property named. | `query_events` |
| `goal_event` | The GA4 event name used as the goal when the caller passes no `goal_event`. Optional. | `page_results_by_utm` |

An event-scoped custom dimension works in a request only when the property has registered it; GA4 fails the request otherwise. A dimension registered before October 2020 is written `customEvent:<parameter_name>[<event_name>]`; put that exact string in `property_dimensions`.

Docs: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema

## Calls

### Auth

Send `Authorization: Bearer $GA4_ACCESS_TOKEN` and `Content-Type: application/json` on every call. The token is an OAuth 2.0 access token for a Google account or service account that has access to the property. Either scope works: `https://www.googleapis.com/auth/analytics.readonly` (read only, the one the adapter needs) or `https://www.googleapis.com/auth/analytics`.

Docs: https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport

### Shared request parts

- Date range: `"dateRanges": [ { "startDate": "<from>", "endDate": "<to>" } ]`. Both ends are inclusive and accept `YYYY-MM-DD`.
- Every value in a response is a string, in `rows[].dimensionValues[].value` and `rows[].metricValues[].value`, in the order the request listed its dimensions and metrics. Convert metric values to numbers.
- Filters use the `FilterExpression` shape: `{ "filter": { "fieldName": "<dimension>", "stringFilter": { "matchType": "EXACT", "value": "<value>" } } }`. Combine with `{ "andGroup": { "expressions": [ <FilterExpression> ] } }`. Negate with `{ "notExpression": <FilterExpression> }`. `matchType` is one of `EXACT`, `BEGINS_WITH`, `ENDS_WITH`, `CONTAINS`, `FULL_REGEXP`, `PARTIAL_REGEXP`. Dimension filters go in `dimensionFilter`; metrics cannot appear there.
- Paging: `limit` defaults to 10,000 and the API returns at most 250,000 rows per request. `offset` is the zero-based first row. The response `rowCount` is the total regardless of `limit` and `offset`. Keep paging while `offset` plus the rows received is below `rowCount`.

Docs: https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/FilterExpression

### query_events

Two `POST https://analyticsdata.googleapis.com/v1beta/properties/{property_id}:runReport` calls.

Rows call, body:

- `dateRanges`: the shared range.
- `dimensions`: the period dimension when `interval` is set, then the breakdown dimension when `breakdown` is set. Period dimension by interval: `day` is `date` (value `YYYYMMDD`), `week` is `isoYearIsoWeek` (value such as `202446`), `month` is `yearMonth` (value such as `202411`).
- `metrics`: `eventCount`, `totalUsers`.
- `dimensionFilter`: an `andGroup` with an `EXACT` string filter on `eventName` for the mapped event, plus one expression per entry in `filters`. `eq` is an `EXACT` filter on the mapped dimension, `contains` is a `CONTAINS` filter, `neq` is a `notExpression` wrapping an `EXACT` filter.
- `orderBys` is omitted; the adapter sorts by `period` ascending.

Totals call, same `dateRanges` and `dimensionFilter`, with no `dimensions`. GA4 counts distinct users per request, so the user total cannot be summed from the rows.

Return mapping: each response row becomes `{ period, breakdown, events, users }`. `period` is `YYYY-MM-DD` for `date`, `YYYY-Www` for `isoYearIsoWeek` (`202446` becomes `2024-W46`), `YYYY-MM` for `yearMonth`. With no `interval`, `period` is `<from>/<to>`. `breakdown` is the breakdown dimension's value, or null. `events` is `eventCount`, `users` is `totalUsers`. `total_events` and `total_users` come from the single row of the totals call, and are 0 when that call returns no `rows`.

By default `keepEmptyRows` is false, so rows where every metric is 0 are omitted; the adapter does not set it.

Docs: https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport

### funnel

`POST https://analyticsdata.googleapis.com/v1alpha/properties/{property_id}:runFunnelReport`. This method is at alpha stability on the v1alpha path; Google documents that breaking changes are expected before public release. Read the response by header name, never by position.

Body:

- `dateRanges`: the shared range.
- `funnel.isOpenFunnel`: `false`, so users must enter at the first step.
- `funnel.steps`: one entry per input step, in order: `{ "name": "<event>", "filterExpression": { "funnelEventFilter": { "eventName": "<mapped event>" } }, "withinDurationFromPriorStep": "<seconds>s" }`. `withinDurationFromPriorStep` is a seconds string ending in `s`; the adapter sends it on every step after the first, with `window_days` multiplied by 86,400 (14 days is `"1209600s"`). The first step carries no duration.

Return mapping: read `funnelTable.rows`. The step dimension is `funnelStepName`; GA4 prefixes a step name with its position, for example `1. signup_started`. Each row's `activeUsers` metric is the step's `users`. The adapter computes `from_previous` as `users` divided by the previous step's `users` (1 for the first step) and `from_first` as `users` divided by the first step's `users`, both 0 when the divisor is 0. The response's own `funnelStepCompletionRate` is not used, so every adapter in the category derives rates the same way. `event` is the interface event name for that position.

The `activeUsers` count is a count of users who did the step, and funnel reports can be sampled; the response carries `samplingMetadatas` when they are. Report sampling in the calling skill's coverage line.

An input of fewer than 2 or more than 10 steps stops before any call. The GA4 docs checked state no step maximum; the cap is the interface's.

Docs: https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1alpha/properties/runFunnelReport and https://developers.google.com/analytics/devguides/reporting/data/v1/funnels

### page_results_by_utm

One `runReport` call (same URL as `query_events`) for sessions and users, and a second when a goal event applies.

Sessions call, body:

- `dateRanges`: the shared range.
- `dimensions`: `landingPage`, `sessionSource`, `sessionMedium`, `sessionCampaignName`, `sessionManualAdContent`.
- `metrics`: `sessions`, `totalUsers`.
- `dimensionFilter`: an `andGroup` of `EXACT` string filters, one per `utm_source` (`sessionSource`), `utm_medium` (`sessionMedium`), `utm_campaign` (`sessionCampaignName`) and `utm_content` (`sessionManualAdContent`) the caller sent. Omitted when the caller sent none.

Goal call, only when the caller sent `goal_event` or the config has `goal_event`: the same body with `eventCount` as the only metric and an additional `EXACT` filter on `eventName` for the mapped goal event.

Return mapping: `page` is `landingPage` (the page path of the first pageview in a session), and the four UTM fields are the four session dimensions. `sessions` is `sessions`, `users` is `totalUsers`. `goal_events` is the `eventCount` from the goal call for the same five-dimension tuple, 0 when the tuple is absent, and null when no goal event applies. GA4 reports `(not set)` for a missing value; the adapter passes it through unchanged.

The docs checked do not state whether `landingPage` is compatible with `eventCount`. When the goal call returns a 400, return `goal_events` as null for every row and give the response's error message to the calling skill for its coverage line.

Docs: https://developers.google.com/analytics/devguides/reporting/data/v1/basics

## Rate limits

Data API quotas apply per property, and Core, Realtime and Funnel reports share the same limits. For a standard property: 200,000 tokens per property per day, 40,000 tokens per property per hour, 14,000 tokens per project per property per hour, 10 concurrent requests per property, and 10 server errors per project per property per hour. Analytics 360 properties have higher limits (2,000,000 per day, 400,000 per hour, 140,000 per project per hour, 50 concurrent, 50 server errors per hour). Daily quotas reset at midnight Pacific time; hourly quotas refresh within an hour. A request's token cost is not fixed; set `returnPropertyQuota` to `true` to read the remaining quota in the response's `propertyQuota`.

Docs: https://developers.google.com/analytics/devguides/reporting/data/v1/quotas

When a token bucket reaches 0, requests return `429 RESOURCE_EXHAUSTED`. Server errors (500 and 503) consume the server-error quota, and once it is spent every request from that project to that property is blocked.

Run one call at a time per property. `query_events` and `page_results_by_utm` each make two calls in sequence, never in parallel.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). A 403 can also mean the account has no access to the property: name the property id.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. A `429 RESOURCE_EXHAUSTED` means a quota bucket is empty; the quota page above gives each bucket's refresh.
- **Not found:** return an empty result, never a guessed one. An empty `rows` is an empty list, not an error.
- **400 on a custom dimension:** the property has not registered that dimension. Stop and name the `property_dimensions` entry.
- **500 or 503:** retry once, then stop. Each failure counts against the server-error quota.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns aggregate counts only. It never requests a user-level dimension, and never writes the access token to a log or to memory.
