---
name: meetings-fireflies
description: "Adapter: Fireflies for the meetings interface. Load when an Artemis skill needs meetings and the workspace's integrations config names fireflies. Not for direct use."
metadata:
  artemis-adapter-category: "meetings"
  artemis-adapter-tool: "fireflies"
  artemis-adapter-operations: "list, transcript, notes"
  artemis-adapter-connector: "Fireflies GraphQL API, https://api.fireflies.ai/graphql, bearer API key"
---

# Fireflies adapter for meetings

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `meetings` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it. An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step and says what would unlock it.

| Operation | Inputs | Returns |
|---|---|---|
| `list` | `since`, `until` (optional), `limit`, `cursor` (optional) | `{ meetings: [{ id, title, started_at, duration_minutes, participants: [{ name, email }], url }], next_cursor }` |
| `transcript` | `meeting_id` | `{ meeting_id, segments: [{ speaker, start_seconds, text }] }` |
| `notes` | `meeting_id` | `{ meeting_id, summary, action_items: [{ text, owner }], url }` |

Return shapes are JSON objects. Timestamps are ISO 8601 UTC strings. `limit` defaults come from the config key `default_limit`, else 50.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.meetings.fireflies`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Fireflies is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `default_limit` | Default for `limit`, else 50. Fireflies allows at most 50 per query | `list` |
| `channel_id` | Fireflies channel id that limits `list` to one channel; omit to list every meeting the key can see | `list` |
| `only_mine` | `true` to list only meetings the key's owner recorded (`mine: true`) | `list` |

## Calls

### Auth

POST every request to `https://api.fireflies.ai/graphql` with `Content-Type: application/json` and `Authorization: Bearer $FIREFLIES_API_KEY`. The key comes from the host's environment, never from the config. Every operation is a GraphQL query sent as `{ "query": "<query>", "variables": { } }`.

Docs: https://docs.fireflies.ai/graphql-api/query/transcripts

### `list`

Query:

```graphql
query Meetings($fromDate: DateTime, $toDate: DateTime, $limit: Int, $skip: Int, $mine: Boolean, $channelId: String) {
  transcripts(fromDate: $fromDate, toDate: $toDate, limit: $limit, skip: $skip, mine: $mine, channel_id: $channelId) {
    id
    title
    dateString
    duration
    participants
    transcript_url
  }
}
```

Arguments: `fromDate` and `toDate` take ISO 8601 date-times, `limit` is at most 50, `skip` is the offset, `mine` is a boolean, `channel_id` is a string.

Mapping: `fromDate` = `since`; `toDate` = `until`; `limit` = the lower of `limit` and 50. `cursor` is the `skip` offset as a string; `next_cursor` is `skip + count returned` when the page was full, else null. For each transcript: `id` = `id`; `title` = `title`; `started_at` = `dateString`; `duration_minutes` = `duration` (the schema documents it as minutes); `url` = `transcript_url`; `participants` = one entry per address in `participants` with `email` set and `name` null (the field is a list of email addresses).

Docs: https://docs.fireflies.ai/graphql-api/query/transcripts and https://docs.fireflies.ai/schema/transcript

### `transcript`

Query:

```graphql
query Transcript($transcriptId: String!) {
  transcript(id: $transcriptId) {
    id
    sentences {
      index
      speaker_name
      text
      start_time
      end_time
    }
  }
}
```

Mapping: `segments` is one entry per sentence in order: `speaker` = `speaker_name`; `start_seconds` = `start_time`; `text` = `text`. The pages read do not state the unit of `start_time`; the adapter passes the number through and reports the unit as unverified.

An unknown id or no access returns the `object_not_found (transcript)` error: return `{ "meeting_id": "<id>", "segments": [] }`.

Docs: https://docs.fireflies.ai/graphql-api/query/transcript

### `notes`

Query:

```graphql
query Notes($transcriptId: String!) {
  transcript(id: $transcriptId) {
    id
    transcript_url
    summary {
      overview
      action_items
    }
  }
}
```

Mapping: `summary` = `summary.overview`; `url` = `transcript_url`; `action_items` = one entry per non-empty line of `summary.action_items`, with `text` the line and `owner` null. The pages read do not state the type of `action_items`; the adapter treats it as text, splits on line breaks, and returns a list as given when the API returns a list.

Docs: https://docs.fireflies.ai/graphql-api/query/transcript

## Rate limits

Per plan: Free 30 requests a minute and 500 a day; Pro 60 a minute and 5,000 a day; Business 60 per paid seat a minute, pooled across the team up to 1,200, no daily cap; Enterprise 60 per paid seat a minute, pooled up to 2,400, no daily cap. Exceeding a limit returns HTTP 429. `Retry-After` (seconds, sent on a 429) gives the wait; `X-RateLimit-Reset` gives the seconds to the next window. The daily quota resets at midnight UTC. Requests sent during a block count toward the next window.

At the limit the adapter stops the current operation, reads `Retry-After`, reports it and returns what it has.

Docs: https://docs.fireflies.ai/fundamentals/limits

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Fireflies documents `forbidden`, `paid_required`, `not_in_team`, `require_elevated_privilege`, `account_cancelled` and `feature_disabled` as 403; `paid_required` on a field means the plan lacks it.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Fireflies gives `too_many_requests` with `Retry-After`.
- **Not found:** return an empty result, never a guessed one. Fireflies returns `object_not_found` (404).

GraphQL errors arrive in an `errors` array next to `data`, each with `message`, `code`, `friendly` and `extensions.status`. Check the array on every response, including HTTP 200.

Docs: https://docs.fireflies.ai/miscellaneous/error-codes and https://docs.fireflies.ai/fundamentals/errors

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns meeting titles, times, participant names and emails, transcript text, summaries and action items. It never copies audio or video urls (they expire and carry access), analytics, or the API key.
