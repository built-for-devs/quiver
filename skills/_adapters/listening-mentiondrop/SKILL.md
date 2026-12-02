---
name: listening-mentiondrop
description: "Adapter: MentionDrop for the listening interface. Load when an Artemis skill needs brand mentions, pain signals or competitor signals and the workspace's integrations config names MentionDrop. Not for direct use."
metadata:
  artemis-adapter-category: "listening"
  artemis-adapter-tool: "mentiondrop"
  artemis-adapter-operations: "get_mentions, get_pain_signals, get_competitor_signals"
  artemis-adapter-connector: "MentionDrop HTTP API v1 (https://www.mentiondrop.com/api/v1) with an account API key"
---

# MentionDrop adapter for listening

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `listening` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `get_mentions` | `terms` (list of brand and product terms), `since` (ISO datetime), `limit` (default 50) | `{ items: [ { id, source, url, author, text, posted_at, matched_term, sentiment } ] }`, `sentiment` `positive`, `neutral`, `negative` or null when the tool gives none |
| `get_pain_signals` | `topics` (list of problem phrases the audience uses), `since`, `limit` (default 50) | `{ items: [ { id, source, url, author, text, posted_at, matched_topic } ] }` |
| `get_competitor_signals` | `competitors` (list of names), `since`, `limit` (default 50) | `{ items: [ { id, source, url, author, text, posted_at, competitor, signal } ] }`, `signal` one of `mention`, `complaint`, `switching`, `launch`, `hiring` |

Each operation below says how it is derived from MentionDrop.

## What MentionDrop covers

MentionDrop monitors keywords you register in the account. Its sources are Reddit, Google News, search results and selected public web results; the `source` field takes `reddit`, `google_news`, `brave`, `serper` or `firehose`. It does not monitor X, LinkedIn or general social feeds. The vendor says coverage and freshness vary by source, and that a missing mention is a coverage boundary, not proof that no conversation exists. Pass that boundary into the calling skill's coverage line.

Docs: https://www.mentiondrop.com/llms-full.txt, https://www.mentiondrop.com/llms.txt

## Field mapping

The mapping lives in Quiver, in the workspace's integrations config under `integrations.listening.mentiondrop`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

Keys this adapter reads:

- `api_key_env`: name of the environment variable holding the API key. Default `MENTIONDROP_API_KEY`.
- `keywords`: a list of `{ id, keyword, role }` copied from `GET /api/v1/keywords`, where `role` is `own_brand`, `competitor` or `industry`. The adapter refreshes it from the API when a term is not found.
- `topic_role`: the keyword role that carries pain phrases. Default `industry`.
- `competitor_role`: default `competitor`.
- `brand_role`: default `own_brand`.

When the mapping is missing, stop and say: "MentionDrop is connected but not mapped. Run `/artemis:onboarding` to map its fields."

## Auth

Header `Authorization: Bearer $MENTIONDROP_API_KEY` or `X-API-Key: $MENTIONDROP_API_KEY`. Keys start with `md_live_` and are created in the account's Settings. The key scopes every call to one account. Validate it with `GET https://www.mentiondrop.com/api/v1/me`, which returns the plan and capabilities.

Docs: https://www.mentiondrop.com/docs/api, https://www.mentiondrop.com/openapi/mentiondrop-v1.json

## Calls

The adapter only reads. It never calls `POST /api/v1/keywords`, `PATCH /api/v1/keywords/{id}`, `PATCH /api/v1/mentions/{id}` or `POST /api/v1/reply-drafts`; those change account state or generate drafts and belong to a decision-gated skill. A term MentionDrop does not monitor is returned as unmonitored in the coverage note, never created here.

### Resolve terms to keywords

All three operations start here.

`GET https://www.mentiondrop.com/api/v1/keywords`

Returns the monitored keywords as `{ id, keyword, role, context, is_active, min_relevance, mention_count_30d }`. Match each input term to a keyword by case-insensitive equality on `keyword`. A term with no match, or a keyword with `is_active: false`, is reported as unmonitored.

Docs: https://www.mentiondrop.com/openapi/mentiondrop-v1.json (operation `listKeywords`)

### List mentions for a keyword

`GET https://www.mentiondrop.com/api/v1/mentions`

Query parameters: `keyword` (keyword UUID, repeatable), `source`, `sentiment`, `content_type` (`article`, `comment`, `job_posting`, `cv`, `course`, `documentation`, `other`), `contact_found`, `from` and `to` (date-time), `page` (default 1), `limit` (1 to 100, default 20). The response is `{ mentions: [...], pagination: { page, limit, hasNext, hasPrev }, redditLockedCount }`. Each mention carries `id`, `url`, `title`, `summary`, `sentiment`, `relevance_score`, `suggested_action`, `source`, `source_domain`, `matched_at`, and a `keywords` object for the keyword that matched.

Mapping to the interface item: `id` to `id`; `source` to `source`; `url` to `url`; `author` is null (the schema has no author field); `text` is `summary`, or `title` when `summary` is null; `posted_at` is `matched_at`, the time MentionDrop matched the mention, which can differ from the time it was posted; `sentiment` as given.

`redditLockedCount` is the number of Reddit mentions the plan does not show. Pass it to the caller when it is above zero.

Docs: https://www.mentiondrop.com/openapi/mentiondrop-v1.json (operation `listMentions`)

### `get_mentions`

1. Resolve `terms` to keywords with role `brand_role`. Terms matching a keyword of another role are still used; the role does not restrict this operation.
2. Call `GET /api/v1/mentions` with one `keyword` parameter per resolved keyword (up to 20), `from` = `since`, `limit` = `min(limit, 100)`. Follow `pagination.hasNext` with `page` + 1 while fewer than `limit` items are collected.
3. `matched_term` is the `keyword` text of the matched keyword.
4. Return items newest first by `posted_at`.

### `get_pain_signals`

1. Resolve `topics` to keywords with role `topic_role` (default `industry`).
2. Call `GET /api/v1/mentions` as above for those keywords.
3. `matched_topic` is the keyword text. The item has no `sentiment` field in this operation.

MentionDrop has no semantic search over arbitrary phrases in the HTTP API, so a topic that is not a registered keyword is reported as unmonitored. The MentionDrop MCP lists tools `search_mentions` and `get_pain_signals`; their parameters are not published in the pages checked, so this adapter does not use them.

### `get_competitor_signals`

1. Resolve `competitors` to keywords with role `competitor_role` (default `competitor`).
2. Call `GET /api/v1/mentions` as above for those keywords.
3. `competitor` is the keyword text. `signal` is set by filtering, because the response schema does not list a content type on each mention. Make three calls for the same keywords and the same `from`: one with `content_type=job_posting`, one with `sentiment=negative`, one with no extra filter. Merge by `id`. A mention in the job-posting call gets `hiring`; else one in the negative call gets `complaint`; else `mention`.
4. `switching` and `launch` are not derivable from the fields MentionDrop returns. The adapter never emits them. A skill that needs them reads the `text` of the items and classifies it itself.

## Rate limits

The vendor documents no fixed rate limit in its API docs, OpenAPI document or agent guide (checked: https://www.mentiondrop.com/docs/api, https://www.mentiondrop.com/openapi/mentiondrop-v1.json, https://www.mentiondrop.com/llms-full.txt). Plan limits that are documented: Starter 5 keywords and 90 days of mention history, Pro 20 keywords and 180 days (https://www.mentiondrop.com/llms.txt). A `since` older than the plan's history returns only the history available.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). MentionDrop returns 401 for a missing or invalid key and 403 for a plan or permission denial.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one. 404 on a mention id returns an empty item list. A 400 means an invalid request; fix the parameter, do not retry unchanged.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.
