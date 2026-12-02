---
name: meetings-granola
description: "Adapter: Granola for the meetings interface. Load when an Artemis skill needs meetings and the workspace's integrations config names granola. Not for direct use."
metadata:
  artemis-adapter-category: "meetings"
  artemis-adapter-tool: "granola"
  artemis-adapter-operations: "list, transcript, notes"
  artemis-adapter-connector: "Granola public API, https://public-api.granola.ai/v1, bearer API key"
---

# Granola adapter for meetings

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

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.meetings.granola`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Granola is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `default_limit` | Default for `limit`, else 50 | `list` |
| `folder_id` | Granola folder id (`fol_` plus 14 characters) that limits `list` to one folder and its child folders | `list` |
| `space_id` | Granola space id (`spa_` plus 14 characters) that limits `list` to one space | `list` |
| `list_includes_participants` | `true` to fetch each listed note for its attendees and scheduled times (one extra call per note); default `false` | `list` |

## Calls

### Auth

Send `Authorization: Bearer $GRANOLA_API_KEY` on every request to `https://public-api.granola.ai/v1`. Keys begin with `grn_`. The key comes from the host's environment, never from the config. The API returns only notes that have a generated summary and a transcript.

Docs: https://docs.granola.ai/introduction

### `list`

1. `GET /v1/notes`. All parameters are optional: `created_after` and `created_before` (date or date-time), `updated_after`, `folder_id`, `space_id`, `cursor`, `page_size` (1 to 30, default 10). Mapping: `created_after` = `since`; `created_before` = `until`; `page_size` = the lower of `limit` and 30; `cursor` = `cursor`; `folder_id` and `space_id` from the config. Results are newest first. The response is `{ notes, hasMore, cursor }`; `next_cursor` = `cursor` when `hasMore` is true, else null. When `limit` is above 30 the adapter repeats the call with the returned cursor and stops at `limit` notes or when `hasMore` is false.
   Docs: https://docs.granola.ai/api-reference/list-notes
2. Map each note: `id` = `id`; `title` = `title`; `started_at` = `created_at`; `url` = null (the list response has no link; see `notes` for `web_url`); `duration_minutes` = null; `participants` = an empty list.
3. When `list_includes_participants` is `true`, call `GET /v1/notes/{note_id}` for each note and set `participants` from `attendees` (`name`, `email`), `url` from `web_url`, `started_at` from `calendar_event.scheduled_start_time` when it is not null, and `duration_minutes` from the minutes between `calendar_event.scheduled_start_time` and `calendar_event.scheduled_end_time` when both are not null.
   Docs: https://docs.granola.ai/api-reference/get-note

### `transcript`

1. `GET /v1/notes/{note_id}/transcript`. Optional: `cursor`, `page_size` (1 to 100, default 50), `from_time`. The response is `{ transcript, hasMore, cursor }`. Repeat with the returned `cursor` while `hasMore` is true. Each item has `speaker` (`source`, optional `attribution`, `diarization_label`, `name`), `text`, `start_time` and `end_time` as date-times.
   Docs: https://docs.granola.ai/api-reference/get-transcript
2. Map each item: `speaker` = `speaker.name` when present, else `speaker.diarization_label`, else `speaker.attribution` (`me` or `them`), else `speaker.source`; `text` = `text`; `start_seconds` = seconds from the first item's `start_time` to this item's `start_time`. Granola gives absolute times, so the first item is second 0.

A 403 means a workspace admin turned off transcript access over the API: return `{ "error": "unsupported", "detail": "A workspace admin disabled transcript access over the Granola API." }`. A 404 returns `{ "meeting_id": "<id>", "segments": [] }`.

### `notes`

1. `GET /v1/notes/{note_id}`. Without `include`, the transcript is omitted. Note ids match `not_` plus 14 alphanumeric characters.
   Docs: https://docs.granola.ai/api-reference/get-note
2. Map: `summary` = `summary_markdown` when it is not null, else `summary_text`; `url` = `web_url`.
3. `action_items`: the note object has no action item field. The adapter returns an empty list. The calling skill reads action items from `summary` when the summary has them.

A 404 (`NOTE_NOT_FOUND`) also covers a note with no generated summary: return an empty result.

## Rate limits

Granola's changelog states 5 requests per second sustained for the public API, and the analytics and audit pages say the limit is shared across API keys in the workspace. A request over the limit returns 429; the pages read give no `Retry-After` header and no daily limit.

At the limit the adapter stops the current operation, reports it and returns what it has.

Docs: https://docs.granola.ai/api-reference/changelog

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). 403 on the transcript endpoint means a workspace admin disabled API transcript access; that case is handled in `transcript`.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one. Granola returns 404.

Other documented codes: 400 for a bad request or an invalid cursor, 413 `TRANSCRIPT_TOO_LARGE` when a transcript is too large to return inline (the adapter never sends `include=transcript`, so it does not occur), 500 for a server error.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns note titles, times, attendee names and emails, transcript text and summaries. It never copies private notes (`private_notes_text`, `private_notes_markdown`), attachment urls (anyone with the url can view the image), or the API key.
