---
name: meetings-gong
description: "Adapter: Gong for the meetings interface. Load when an Artemis skill needs meetings and the workspace's integrations config names gong. Not for direct use."
metadata:
  artemis-adapter-category: "meetings"
  artemis-adapter-tool: "gong"
  artemis-adapter-operations: "list, transcript, notes"
  artemis-adapter-connector: "Gong REST API v2, base URL from the company's Gong API page, Basic auth with an access key and secret"
---

# Gong adapter for meetings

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

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.meetings.gong`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Gong is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `base_url` | The company's Gong API base URL, copied from the API page in Gong settings | all operations |
| `workspace_id` | Gong workspace id that limits `list` to one workspace; omit for all workspaces | `list` |
| `default_limit` | Default for `limit`, else 50 | `list` |

## Calls

### Auth

Every request carries `Authorization: Basic <token>`, where the token is the Base64 encoding of `accessKey:accessKeySecret`, or `Authorization: Bearer <token>` for an OAuth integration. A technical administrator creates the access key and secret on the Gong API page. The example uses `curl -u "$GONG_ACCESS_KEY:$GONG_ACCESS_KEY_SECRET"`, which sends the Basic header. Secrets come from the host's environment, never from the config. The base URL is company-specific: read it from `base_url`.

Scopes for an OAuth integration: `api:calls:read:basic` (list), `api:calls:read:extensive` (parties, brief, key points), `api:calls:read:transcript` (transcript). API keys are not limited by scope.

Docs: https://help.gong.io/apidocs/introduction-2

### `list`

1. `GET {base_url}/v2/calls?fromDateTime={since}&toDateTime={until}`. Both dates are required, ISO 8601; when `until` is omitted send the current time. Optional: `cursor`, `workspaceId`. Each response holds up to 100 calls. Page with `cursor` set to `records.cursor`, which is present only when more results exist. `toDateTime` is exclusive.
   Docs: https://help.gong.io/apidocs/retrieve-call-data-by-date-range-v2calls-2
2. Map each call in `calls`: `id` = `id`; `title` = `title`; `started_at` = `started`; `duration_minutes` = `duration` divided by 60 (`duration` is in seconds); `url` = `url`. Stop at `limit` calls. `next_cursor` = `records.cursor`, else null.
3. Participants: one `POST {base_url}/v2/calls/extensive` for all call ids on the page, with `{"filter":{"callIds":["<id>","<id>"]},"contentSelector":{"exposedFields":{"parties":true}}}`. Gong asks for several ids per request because one call per request uses up the daily limit. Each entry's `parties[]` has `speakerId`, `name`, `emailAddress` and `affiliation`; map `name` and `emailAddress`. Match entries to calls by `metaData.id`.
   Docs: https://help.gong.io/apidocs/retrieve-detailed-call-data-by-various-filters-v2callsextensive-2

### `transcript`

1. `POST {base_url}/v2/calls/transcript` with `{"filter":{"callIds":["<meeting_id>"]}}`. Optional body fields: `cursor` and `filter.workspaceId` (not together with `callIds`). The response has `callTranscripts[]` with `callId` and `transcript[]`, each a monologue with `speakerId`, `topic` and `sentences[]` of `start`, `end` (milliseconds from the start of the call) and `text`.
   Docs: https://help.gong.io/apidocs/retrieve-transcripts-of-calls-by-date-or-callids-v2callstranscript-2
2. Speaker names: `POST {base_url}/v2/calls/extensive` for the same call id with `parties` exposed, as in `list` step 3, and match `speakerId`. A `speakerId` with no matching party keeps the id as `speaker`.
3. Map each sentence to one segment: `speaker` = the party name; `start_seconds` = `start` divided by 1000; `text` = `text`.

A 404 (no matching call, or the call is not finished processing) returns `{ "meeting_id": "<id>", "segments": [] }`.

### `notes`

1. `POST {base_url}/v2/calls/extensive` with `{"filter":{"callIds":["<meeting_id>"]},"contentSelector":{"exposedFields":{"content":{"brief":true,"keyPoints":true,"highlights":true}}}}`. The response carries `content.brief`, `content.keyPoints[]` (each with `text`) and `content.highlights[]` (each section with `title` and `items[]` of `text`).
   Docs: https://help.gong.io/apidocs/retrieve-detailed-call-data-by-various-filters-v2callsextensive-2
2. Map: `summary` = `content.brief`; `url` = `metaData.url` when the response carries it, else null.
3. `action_items`: the pages read name no action item field in the extensive response. The adapter returns an empty list and the calling skill reads `content.keyPoints` through the `summary` text when it needs more. Not verified: whether Gong exposes action items on this endpoint.

## Rate limits

By default Gong limits a company to 3 API calls per second and 10,000 per day. Above that the API returns HTTP 429 with a `Retry-After` header in seconds. Gong support can change the limits.

At the limit the adapter stops the current operation, reads `Retry-After`, reports it and returns what it has.

Docs: https://help.gong.io/apidocs/introduction-2 and https://help.gong.io/apidocs/retrieve-transcripts-of-calls-by-date-or-callids-v2callstranscript-2

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Gong returns 401 for missing or invalid credentials and for a missing OAuth scope, naming the scope.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Gong gives `Retry-After`.
- **Not found:** return an empty result, never a guessed one. Gong returns 404 when no call matches or a call is not finished processing.

Other documented codes: 400 for invalid JSON, a missing field, an invalid or expired `cursor`, or `callIds` sent with `workspaceId`; 500 for a server error, where Gong asks for the `requestId` from the response when contacting support.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns call titles, times, participant names and emails, transcript text and the call brief. It never copies media urls, custom data, trackers, the access key or the secret.
