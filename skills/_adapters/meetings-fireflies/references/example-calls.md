# Fireflies example calls

Responses show the documented shape with invented values.

## list

Lists meetings recorded since a date, newest page first. Set `FIREFLIES_API_KEY` in the environment.

```bash
curl -s https://api.fireflies.ai/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $FIREFLIES_API_KEY" \
  -d '{"query":"query Meetings($fromDate: DateTime, $limit: Int, $skip: Int) { transcripts(fromDate: $fromDate, limit: $limit, skip: $skip) { id title dateString duration participants transcript_url } }","variables":{"fromDate":"2026-11-20T00:00:00.000Z","limit":2,"skip":0}}'
```

Response:

```json
{
  "data": {
    "transcripts": [
      {
        "id": "01HZX7Q9K3M2N4P5R6S7T8V9W0",
        "title": "Tidemark design partner call",
        "dateString": "2026-11-25T16:00:00.000Z",
        "duration": 42.5,
        "participants": ["ana@tidemark.example", "devon@pylon.example"],
        "transcript_url": "https://app.fireflies.ai/view/01HZX7Q9K3M2N4P5R6S7T8V9W0"
      },
      {
        "id": "01HZX7R1A2B3C4D5E6F7G8H9J0",
        "title": "Launch retro",
        "dateString": "2026-11-23T15:00:00.000Z",
        "duration": 30,
        "participants": ["ana@tidemark.example"],
        "transcript_url": "https://app.fireflies.ai/view/01HZX7R1A2B3C4D5E6F7G8H9J0"
      }
    ]
  }
}
```

Interface return:

```json
{
  "meetings": [
    {
      "id": "01HZX7Q9K3M2N4P5R6S7T8V9W0",
      "title": "Tidemark design partner call",
      "started_at": "2026-11-25T16:00:00.000Z",
      "duration_minutes": 42.5,
      "participants": [
        { "name": null, "email": "ana@tidemark.example" },
        { "name": null, "email": "devon@pylon.example" }
      ],
      "url": "https://app.fireflies.ai/view/01HZX7Q9K3M2N4P5R6S7T8V9W0"
    },
    {
      "id": "01HZX7R1A2B3C4D5E6F7G8H9J0",
      "title": "Launch retro",
      "started_at": "2026-11-23T15:00:00.000Z",
      "duration_minutes": 30,
      "participants": [
        { "name": null, "email": "ana@tidemark.example" }
      ],
      "url": "https://app.fireflies.ai/view/01HZX7R1A2B3C4D5E6F7G8H9J0"
    }
  ],
  "next_cursor": "2"
}
```

## transcript

Reads the sentences of one meeting.

```bash
curl -s https://api.fireflies.ai/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $FIREFLIES_API_KEY" \
  -d '{"query":"query Transcript($transcriptId: String!) { transcript(id: $transcriptId) { id sentences { index speaker_name text start_time end_time } } }","variables":{"transcriptId":"01HZX7Q9K3M2N4P5R6S7T8V9W0"}}'
```

Response:

```json
{
  "data": {
    "transcript": {
      "id": "01HZX7Q9K3M2N4P5R6S7T8V9W0",
      "sentences": [
        { "index": 0, "speaker_name": "Ana Ruiz", "text": "Thanks for making time.", "start_time": 0.5, "end_time": 2.1 },
        { "index": 1, "speaker_name": "Devon Park", "text": "Our webhook retries stop after three attempts.", "start_time": 2.4, "end_time": 6.8 }
      ]
    }
  }
}
```

Interface return:

```json
{
  "meeting_id": "01HZX7Q9K3M2N4P5R6S7T8V9W0",
  "segments": [
    { "speaker": "Ana Ruiz", "start_seconds": 0.5, "text": "Thanks for making time." },
    { "speaker": "Devon Park", "start_seconds": 2.4, "text": "Our webhook retries stop after three attempts." }
  ]
}
```

## notes

Reads the summary and action items of one meeting.

```bash
curl -s https://api.fireflies.ai/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $FIREFLIES_API_KEY" \
  -d '{"query":"query Notes($transcriptId: String!) { transcript(id: $transcriptId) { id transcript_url summary { overview action_items } } }","variables":{"transcriptId":"01HZX7Q9K3M2N4P5R6S7T8V9W0"}}'
```

Response:

```json
{
  "data": {
    "transcript": {
      "id": "01HZX7Q9K3M2N4P5R6S7T8V9W0",
      "transcript_url": "https://app.fireflies.ai/view/01HZX7Q9K3M2N4P5R6S7T8V9W0",
      "summary": {
        "overview": "Devon described silent webhook failures after the third retry and asked for delivery logs.",
        "action_items": "Ana: send the retry policy doc\nDevon: share three failing delivery ids"
      }
    }
  }
}
```

Interface return:

```json
{
  "meeting_id": "01HZX7Q9K3M2N4P5R6S7T8V9W0",
  "summary": "Devon described silent webhook failures after the third retry and asked for delivery logs.",
  "action_items": [
    { "text": "Ana: send the retry policy doc", "owner": null },
    { "text": "Devon: share three failing delivery ids", "owner": null }
  ],
  "url": "https://app.fireflies.ai/view/01HZX7Q9K3M2N4P5R6S7T8V9W0"
}
```
