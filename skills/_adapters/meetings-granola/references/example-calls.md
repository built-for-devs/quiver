# Granola example calls

Responses show the documented shape with invented values. Set `GRANOLA_API_KEY` in the environment.

## list

Lists notes created after a date, then reads one note for attendees and the link.

```bash
curl -s -H "Authorization: Bearer $GRANOLA_API_KEY" \
  "https://public-api.granola.ai/v1/notes?created_after=2026-11-20&page_size=2"

curl -s -H "Authorization: Bearer $GRANOLA_API_KEY" \
  "https://public-api.granola.ai/v1/notes/not_1d3tmYTlCICgjy"
```

`/v1/notes` response:

```json
{
  "notes": [
    {
      "id": "not_1d3tmYTlCICgjy",
      "object": "note",
      "title": "Pylon design partner call",
      "owner": { "name": "Ana Ruiz", "email": "ana@tidemark.example" },
      "created_at": "2026-11-25T16:00:00Z",
      "updated_at": "2026-11-25T17:05:00Z",
      "deleted_at": null
    }
  ],
  "hasMore": false,
  "cursor": null
}
```

`/v1/notes/{note_id}` response:

```json
{
  "id": "not_1d3tmYTlCICgjy",
  "object": "note",
  "title": "Pylon design partner call",
  "owner": { "name": "Ana Ruiz", "email": "ana@tidemark.example" },
  "created_at": "2026-11-25T16:00:00Z",
  "updated_at": "2026-11-25T17:05:00Z",
  "deleted_at": null,
  "web_url": "https://notes.granola.ai/d/not_1d3tmYTlCICgjy",
  "calendar_event": {
    "event_title": "Pylon design partner call",
    "invitees": [ { "email": "devon@pylon.example" } ],
    "organiser": "ana@tidemark.example",
    "calendar_event_id": "evt_8841",
    "scheduled_start_time": "2026-11-25T16:00:00Z",
    "scheduled_end_time": "2026-11-25T16:45:00Z"
  },
  "attachments": [],
  "attendees": [
    { "name": "Ana Ruiz", "email": "ana@tidemark.example" },
    { "name": "Devon Park", "email": "devon@pylon.example" }
  ],
  "folder_membership": [],
  "space_membership": [],
  "summary_text": "Devon described silent webhook failures after the third retry.",
  "summary_markdown": "Devon described silent webhook failures after the third retry.",
  "private_notes_text": null,
  "private_notes_markdown": null,
  "transcript": null
}
```

Interface return (with `list_includes_participants` set to `true`):

```json
{
  "meetings": [
    {
      "id": "not_1d3tmYTlCICgjy",
      "title": "Pylon design partner call",
      "started_at": "2026-11-25T16:00:00Z",
      "duration_minutes": 45,
      "participants": [
        { "name": "Ana Ruiz", "email": "ana@tidemark.example" },
        { "name": "Devon Park", "email": "devon@pylon.example" }
      ],
      "url": "https://notes.granola.ai/d/not_1d3tmYTlCICgjy"
    }
  ],
  "next_cursor": null
}
```

## transcript

Reads the transcript of one note, paging while `hasMore` is true.

```bash
curl -s -H "Authorization: Bearer $GRANOLA_API_KEY" \
  "https://public-api.granola.ai/v1/notes/not_1d3tmYTlCICgjy/transcript?page_size=100"
```

Response:

```json
{
  "transcript": [
    {
      "speaker": { "source": "microphone", "attribution": "me", "name": "Ana Ruiz" },
      "text": "Thanks for making time.",
      "start_time": "2026-11-25T16:00:05Z",
      "end_time": "2026-11-25T16:00:07Z"
    },
    {
      "speaker": { "source": "speaker", "attribution": "them", "name": "Devon Park" },
      "text": "Our webhook retries stop after three attempts.",
      "start_time": "2026-11-25T16:00:09Z",
      "end_time": "2026-11-25T16:00:13Z"
    }
  ],
  "hasMore": false,
  "cursor": null
}
```

Interface return:

```json
{
  "meeting_id": "not_1d3tmYTlCICgjy",
  "segments": [
    { "speaker": "Ana Ruiz", "start_seconds": 0, "text": "Thanks for making time." },
    { "speaker": "Devon Park", "start_seconds": 4, "text": "Our webhook retries stop after three attempts." }
  ]
}
```

## notes

Reads the summary and link of one note. The response is the note object shown under `list`.

```bash
curl -s -H "Authorization: Bearer $GRANOLA_API_KEY" \
  "https://public-api.granola.ai/v1/notes/not_1d3tmYTlCICgjy"
```

Interface return:

```json
{
  "meeting_id": "not_1d3tmYTlCICgjy",
  "summary": "Devon described silent webhook failures after the third retry.",
  "action_items": [],
  "url": "https://notes.granola.ai/d/not_1d3tmYTlCICgjy"
}
```
