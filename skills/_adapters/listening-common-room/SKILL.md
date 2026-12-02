---
name: listening-common-room
description: "Adapter: Common Room for the listening interface. Load when an Artemis skill needs brand mentions, audience pain signals or competitor signals and the workspace's integrations config names Common Room. Read-only. Not for direct use."
metadata:
  artemis-adapter-category: "listening"
  artemis-adapter-tool: "common-room"
  artemis-adapter-operations: "get_mentions, get_pain_signals, get_competitor_signals"
  artemis-adapter-connector: "Common Room API v2 (https://api.commonroom.io/api/v2) with an API token, or the Common Room MCP connector tools commonroom_get_catalog and commonroom_list_objects"
---

# Common Room adapter for listening

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

This adapter only reads. It never creates, updates, enriches, pushes or deletes a Common Room record, never adds a contact to a segment and never starts a workflow.

## Interface

Every adapter in the `listening` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `get_mentions` | `terms` (list of brand and product terms), `since` (ISO datetime), `limit` (default 50) | `{ items: [ { id, source, url, author, text, posted_at, matched_term, sentiment } ] }`, `sentiment` `positive`, `neutral`, `negative` or null when the tool gives none |
| `get_pain_signals` | `topics` (list of problem phrases the audience uses), `since`, `limit` (default 50) | `{ items: [ { id, source, url, author, text, posted_at, matched_topic } ] }` |
| `get_competitor_signals` | `competitors` (list of names), `since`, `limit` (default 50) | `{ items: [ { id, source, url, author, text, posted_at, competitor, signal } ] }`, `signal` one of `mention`, `complaint`, `switching`, `launch`, `hiring` |

Common Room stores activities that contacts performed in the sources the workspace connected (community platforms, social accounts, code hosts, keyword monitors). The three operations search those stored activities, so they cover exactly the sources the workspace connected to Common Room, and nothing else. Empty results are empty lists.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.listening.common-room`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

Keys this adapter reads:

- `path`: `rest` or `mcp`. Decides which Calls section applies.
- `token_env`: name of the environment variable that holds the API token (REST path). Default `COMMONROOM_TOKEN`.
- `community_id`: a `com_` community id, passed as `communityId` on the MCP tools when the connector reaches more than one community. Optional.
- `provider_ids`: list of `sig_` signal source ids (from `GET /providers`) to restrict the three activity searches to. Empty means every source.
- `exclude_team_members`: `true` (default) adds the filter that drops activities by teammates, so mentions are what the community said.
- `user_initiated_only`: `true` restricts `get_pain_signals` to activities the contact started (threads and posts, not replies). Default `false`.
- `switching_phrases`: phrases that mark a competitor activity as `switching`. Default: `switching from`, `switch from`, `moving off`, `migrating from`, `alternative to`, `replace`.
- `complaint_phrases`: phrases that mark a competitor activity as `complaint` when the activity has no negative sentiment label. Default: `broken`, `doesn't work`, `not working`, `frustrated`, `terrible`, `outage`.
- `competitor_org_ids`: map from competitor name to its Common Room organization id (`o_` prefix). When a name is missing the adapter looks it up (see `get_competitor_signals`) and returns the id to the caller to store.
- `launch_news_categories`: list of news categories that count as `launch`. Default `launches`.

When the mapping is missing, stop and say: "Common Room is connected but not mapped. Run `/artemis:onboarding` to map its fields."

## Auth

REST: header `Authorization: Bearer $COMMONROOM_TOKEN`. The token is an API token a room admin creates in Common Room under Settings, API tokens. The v2 docs state no scope for the activity, job opening and news endpoints; a token that lacks access answers `insufficient_scope` or `insufficient_capability` (see Errors). Check a token with `GET https://api.commonroom.io/api/v2/api-token-status`.

MCP: the Common Room connector the workspace added to Claude. It carries its own sign-in; the adapter holds no credential. The connector is used read-only: only `commonroom_get_catalog` and `commonroom_list_objects` are called.

Docs: https://api.commonroom.io/docs/api-v2.html (OpenAPI JSON at https://api.commonroom.io/docs/api-v2.json)

## Calls

### Shared pieces

Base URL `https://api.commonroom.io/api/v2`. Every list endpoint takes `limit` (1 to 1000, default 50) and `cursor`, and answers `{ success: true, data: [ records ], meta: { nextCursor } }`. `meta.nextCursor` is null on the last page. The adapter follows `nextCursor` until it has `limit` items or the cursor is null.

`lightFilter` is URL-encoded JSON: `{ "type": "and", "clauses": [ filter objects ] }`. The filter fields used here, from the `GET /activities` docs:

| Field | Filter type | Operator used |
|---|---|---|
| `activityKeyword` | `stringListFilter` | `any` (keyword search across activity content) |
| `activityIsTeamMember` | `booleanFilter` | `eq` with `false` |
| `activityIsUserInitiated` | `booleanFilter` | `eq` with `true` |
| `activityProviderId` | `stringListFilter` | `any` |

Shared activity request, called `ACTIVITY_SEARCH(words, since, limit, extra_clauses)` below:

`GET https://api.commonroom.io/api/v2/activities`

- Headers: `Authorization: Bearer $COMMONROOM_TOKEN`.
- Query: `startDate` = `since` (ISO 8601, inclusive), `sort=activityTime`, `direction=desc`, `limit`, `cols=contactId,content,providerName,sentiment,url`, `lightFilter` = an `and` filter with one `activityKeyword` clause (`op: any`, `value: words`), plus `activityIsTeamMember eq false` when `exclude_team_members` is true, plus an `activityProviderId any` clause when `provider_ids` is set, plus `extra_clauses`.
- Response item fields read: `id` (`a_` prefix), `type`, `activityTime`, `contactId` (`c_` prefix), `content`, `providerName`, `sentiment`, `url`.
- Author: for each distinct `contactId`, `GET https://api.commonroom.io/api/v2/contacts/{contactId}` returns `{ success, data: { name } }`; `author` is `data.name`. A contact that returns 404 gives `author: null`. The adapter fetches each contact id once per call.

Docs: https://api.commonroom.io/docs/api-v2.html (operations "List activities" and "Get a contact by ID")

Item mapping common to the three operations: `id` = `id`, `source` = `providerName` (falls back to `type`), `url` = `url` (null when absent), `author` as above, `text` = `content`, `posted_at` = `activityTime`.

### MCP path

The same searches run through `commonroom_list_objects`. Call `commonroom_get_catalog` once first and read the `Activity`, `JobOpening`, `NewsItem` and `Organization` entries: field names vary by workspace and a filter built from guessed names fails. Then call `commonroom_list_objects` with:

- `objectType`: `Activity`, `NewsItem`, `JobOpening` or `Organization`.
- `filter`: the same `{ type, clauses }` object as `lightFilter`, sent as JSON (no URL encoding), with `{ "type": "dateRangeFilter", "field": "activityTime", "params": { "op": "after", "value": null, "min": "<since>", "max": null } }` in place of `startDate`.
- `sort` `activityTime`, `direction` `desc` (state the direction; omitting it changes the order by object type), `limit` at most 50 unless the caller asked for more, `properties` `["contactId", "content", "providerName", "url"]`, `cursor` from `nextCursor`, and `communityId` when `community_id` is set.

`sentiment` and `type` are returned as default columns of `Activity`. The connector's tool schemas are the only reference for the MCP tools; Common Room publishes no separate MCP reference page the adapter could cite.

### `get_mentions`

1. Run `ACTIVITY_SEARCH(terms, since, limit, [])`.
2. `matched_term` is the first string in `terms` that appears in `text`, compared case-insensitively. When none appears in `text` (Common Room matched on another part of the activity), `matched_term` is null.
3. `sentiment` is `sentiment` lower-cased when it is `positive`, `neutral` or `negative`, otherwise null.

### `get_pain_signals`

1. Run `ACTIVITY_SEARCH(topics, since, limit, extra_clauses)` where `extra_clauses` holds `activityIsUserInitiated eq true` only when `user_initiated_only` is true.
2. `matched_topic` is the first string in `topics` that appears in `text`, compared case-insensitively, or null.
3. The interface has no sentiment field for pain signals; the adapter does not return one.

### `get_competitor_signals`

One pass per name in `competitors`. All passes share the overall `limit`; the adapter splits it evenly across the names and returns each item with `competitor` set to the name searched.

Activities (`mention`, `complaint`, `switching`):

1. Run `ACTIVITY_SEARCH([name], since, limit_share, [])`.
2. Set `signal` by the first rule that holds: `switching` when `text` contains any `switching_phrases` entry (case-insensitive); `complaint` when `sentiment` lower-cased is `negative`, or `text` contains any `complaint_phrases` entry; otherwise `mention`.

News (`launch`):

1. Resolve the organization id: `competitor_org_ids[name]`, else `GET https://api.commonroom.io/api/v2/organizations?name=<name>&limit=2` (exact name match, per the endpoint docs) and use `data[0].id` when exactly one record returns. With zero or several records, skip news and hiring for this name.
2. `GET https://api.commonroom.io/api/v2/news-items` with `organizationId`, `sort=publishedAt`, `direction=desc`, `limit`, and `lightFilter` = `and` of `{ "type": "stringListFilter", "field": "newsCategory", "params": { "op": "any", "value": launch_news_categories } }` and `{ "type": "dateRangeFilter", "field": "newsPublishedAt", "params": { "op": "after", "value": null, "min": since, "max": null } }`.
3. Map each item: `id`, `source` `common-room-news`, `url`, `author` null, `text` = `articleSentence` (falls back to `title`), `posted_at` = `publishedAt`, `signal` `launch`. Common Room documents a workspace-configured recency window of roughly 28 days on news keyword search; the category plus date filter used here is the documented way to look further back.

Job openings (`hiring`):

1. With the same organization id, `GET https://api.commonroom.io/api/v2/job-openings` with `organizationId`, `sort=firstSeenAt`, `direction=desc`, `limit`, and `lightFilter` = `and` of `{ "type": "stringFilter", "field": "jobOpeningStatus", "params": { "op": "eq", "value": "open" } }` and `{ "type": "dateRangeFilter", "field": "jobOpeningFirstSeen", "params": { "op": "after", "value": null, "min": since, "max": null } }`.
2. Map each item: `id`, `source` `common-room-jobs`, `url`, `author` null, `text` = `jobTitle` plus `location` when present, `posted_at` = `firstSeenAt`, `signal` `hiring`.

News and job openings exist only for organizations Common Room holds as records. A competitor with no matching organization returns activity items only.

Docs: https://api.commonroom.io/docs/api-v2.html (operations "List news items", "List job openings", "List organizations")

## Rate limits

The vendor documents no fixed numeric limit. The v2 docs define the response headers `X-RateLimit-Limit` (requests permitted in the interval) and `X-RateLimit-Remaining`, and a 429 response with `X-RateLimit-Reset` (epoch seconds), `Retry-After`, and a body `rateLimit` object with `intervalLimit`, `intervalRemaining`, `intervalResetSeconds` and `waitMs`. The adapter reads `X-RateLimit-Remaining` on every response and stops issuing contact lookups when it reaches 0.

Docs: https://api.commonroom.io/docs/api-v2.html

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Common Room answers an invalid token with 403 and `{ "reason": "Token not valid" }`.
- **429 or a documented limit:** stop the current operation and report the limit. Report `waitMs` and the `Retry-After` value from the response. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one. A contact lookup that returns 404 gives `author: null`.
- **400:** the error body is `{ success: false, error: { code, message } }`. `invalid_parameters` and malformed `lightFilter` messages (for example "Invalid lightFilter: does not match LightFilterExpression schema") mean the request was built wrong; report the message and do not retry.
- **`insufficient_scope` or `insufficient_capability`:** the token or plan cannot read that object. Stop that operation and name the endpoint.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field. The adapter reads a contact only to get `name` and returns no other contact field.
