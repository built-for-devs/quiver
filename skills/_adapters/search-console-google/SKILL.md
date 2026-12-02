---
name: search-console-google
description: "Adapter: Google Search Console for the search-console interface. Load when an Artemis skill needs search queries, pages or positions and the workspace's integrations config names Google Search Console, read directly from Google or through Treg. Not for direct use."
metadata:
  artemis-adapter-category: "search-console"
  artemis-adapter-tool: "google"
  artemis-adapter-operations: "get_queries, get_pages, get_positions"
  artemis-adapter-connector: "Google Search Console API (searchAnalytics.query) with an OAuth token, or the Treg tool google-search-console.performance with the team's connected Google account"
---

# Google Search Console adapter for search-console

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `search-console` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `get_queries` | `site`, `from`, `to`, `page` (optional URL filter), `limit` (default 100, max 1000) | `{ rows: [ { query, clicks, impressions, ctr, position } ] }` |
| `get_pages` | `site`, `from`, `to`, `query` (optional filter), `limit` (default 100, max 1000) | `{ rows: [ { page, clicks, impressions, ctr, position } ] }` |
| `get_positions` | `site`, `from`, `to`, `queries` (list) | `{ rows: [ { query, page, position, clicks, impressions } ] }`, one row per query and page pair |

`ctr` is 0 to 1. `position` is the average position, where 1 is the top result. A `site` is a Search Console property identifier: a URL-prefix property such as `https://www.example.com/` or a domain property such as `sc-domain:example.com`.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.search-console.google`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

Keys this adapter reads:

- `path`: `direct` or `treg`. Decides which Calls section applies.
- `site`: the property identifier used when the caller sends none.
- `search_type`: `web` (default), `image`, `video`, `news`, `discover`, `googleNews`.
- `data_state`: `final` (default) or `all`. `all` includes fresh, incomplete days; the adapter then reports `metadata.first_incomplete_date` to the caller.
- `token_env`: name of the environment variable that holds the OAuth access token (direct path). Default `GSC_TOKEN`.

When the mapping is missing, stop and say: "Google Search Console is connected but not mapped. Run `/artemis:onboarding` to map its fields."

## Auth

Direct: header `Authorization: Bearer $GSC_TOKEN`, an OAuth 2.0 access token with scope `https://www.googleapis.com/auth/webmasters.readonly` (read-only is enough; `https://www.googleapis.com/auth/webmasters` also works). The token's Google account must be a user of the property.

Treg: header `X-Treg-Token: $TREG_TOKEN`, plus `X-Treg-Org: $TREG_ORG` when the token is a personal sign-in. The team connects its Google account in Treg once; the adapter holds no Google credential. See the `treg` adapter.

Docs: https://developers.google.com/webmaster-tools/v1/searchanalytics/query, https://treg.to/skill.md

## Calls

All three operations use one underlying query. Dates go in as `startDate` and `endDate` in `YYYY-MM-DD`, interpreted by Google in Pacific Time and inclusive.

### Direct path

`POST https://www.googleapis.com/webmasters/v3/sites/{siteUrl}/searchAnalytics/query`

- `{siteUrl}` is the URL-encoded `site`: `https://www.example.com/` becomes `https%3A%2F%2Fwww.example.com%2F`; `sc-domain:example.com` is sent as given.
- Headers: `Authorization: Bearer $GSC_TOKEN`, `Content-Type: application/json`.
- Body fields used: `startDate`, `endDate`, `dimensions`, `dimensionFilterGroups` (`groupType: "and"`, `filters[]` with `dimension`, `operator`, `expression`), `rowLimit` (1 to 25,000), `startRow`, `type`, `dataState`.
- Response: `rows[]` with `keys[]` (values in the order of `dimensions`), `clicks`, `impressions`, `ctr`, `position`.

Docs: https://developers.google.com/webmaster-tools/v1/searchanalytics/query

#### `get_queries`

1. Send `dimensions: ["query"]`, `rowLimit: limit`, and `type` and `dataState` from the mapping.
2. When `page` is set, add `dimensionFilterGroups: [{ "groupType": "and", "filters": [{ "dimension": "page", "operator": "equals", "expression": "<page>" }] }]`.
3. Map each row to `{ query: keys[0], clicks, impressions, ctr, position }`.

#### `get_pages`

1. Send `dimensions: ["page"]`, `rowLimit: limit`.
2. When `query` is set, filter `dimension: "query"`, `operator: "equals"`, `expression: "<query>"`.
3. Map each row to `{ page: keys[0], clicks, impressions, ctr, position }`.

#### `get_positions`

1. For each string in `queries`, send one request with `dimensions: ["query", "page"]`, a filter `dimension: "query"`, `operator: "equals"`, `expression: "<that query>"`, and `rowLimit: 25`. Filters inside one group combine with `and`, so one request per query is the way to match exactly.
2. Map each row to `{ query: keys[0], page: keys[1], position, clicks, impressions }`.
3. A query with no rows returns no rows. Never fill a position in.

The list of queries is capped at 50 per call by the adapter to stay inside the per-site rate limit; split a longer list across calls.

### Treg path

The Treg catalog lists the tool `google-search-console.performance` (free, "Search performance of your site: clicks, impressions, CTR and top queries"), with `google-search-console.sites`, `google-search-console.sitemaps` and `google-search-console.url_inspection` beside it. Call it by id through the `treg` adapter: `https://treg.to/call/google-search-console.performance`.

No verified request body: Treg's public catalog pages list the tool ids and prices but not the parameters, and the docs the adapter was written from do not state them. Before the first call on this path, run `catalog_get` for `google-search-console.performance` through the `treg` adapter, read the parameters it returns, and map `site`, `from`, `to`, the dimension, the filter and the row limit onto them; then store that mapping under `integrations.search-console.google.treg_params` in the workspace config. If `catalog_get` is unavailable, use the direct path.

Docs: https://treg.to/catalog/search-console

## Rate limits

Direct path, per the Search Console API limits page:

- Search Analytics: 1,200 queries per minute per site, 1,200 per minute per user, and per project 40,000 per minute and 30,000,000 per day.
- Load quota is tracked in 10-minute and 1-day windows with no published numeric threshold.
- Other resources: 20 per second and 200 per minute per user.

Docs: https://developers.google.com/webmaster-tools/limits

Treg path: the Treg tool is free per call; Treg's own limits apply (see the `treg` adapter).

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). A 403 also means the token's account is not a user of the property.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one. A property the token cannot see returns an error, not rows; report it as a 403.
- **Fresh data:** with `data_state: all` the last days can be incomplete. Pass `metadata.first_incomplete_date` through to the caller when it is present.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.
