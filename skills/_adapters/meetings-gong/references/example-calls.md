# Gong example calls

Responses show the documented shape with invented values. Set `GONG_BASE_URL` (the company's API base URL from Gong settings), `GONG_ACCESS_KEY` and `GONG_ACCESS_KEY_SECRET` in the environment.

## list

Lists calls in a date range, then reads the participants of the page in one request.

```bash
curl -s -u "$GONG_ACCESS_KEY:$GONG_ACCESS_KEY_SECRET" \
  "$GONG_BASE_URL/v2/calls?fromDateTime=2026-11-20T00:00:00Z&toDateTime=2026-11-27T00:00:00Z"

curl -s -u "$GONG_ACCESS_KEY:$GONG_ACCESS_KEY_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"filter":{"callIds":["7782342274025937895"]},"contentSelector":{"exposedFields":{"parties":true}}}' \
  "$GONG_BASE_URL/v2/calls/extensive"
```

`/v2/calls` response:

```json
{
  "requestId": "4al018gzaztcr8nbukw",
  "records": { "totalRecords": 1, "currentPageSize": 1, "currentPageNumber": 0 },
  "calls": [
    {
      "id": "7782342274025937895",
      "url": "https://app.gong.io/call?id=7782342274025937895",
      "title": "Pylon evaluation call",
      "scheduled": "2026-11-25T16:00:00Z",
      "started": "2026-11-25T16:02:10Z",
      "duration": 2580,
      "primaryUserId": "234599484848423",
      "direction": "Conference",
      "system": "Zoom",
      "scope": "External",
      "media": "Video",
      "language": "eng",
      "workspaceId": "623457276584334",
      "isPrivate": false
    }
  ]
}
```

`/v2/calls/extensive` response:

```json
{
  "requestId": "5bm129ha0audsw9ocvl",
  "records": { "totalRecords": 1, "currentPageSize": 1, "currentPageNumber": 0 },
  "calls": [
    {
      "metaData": {
        "id": "7782342274025937895",
        "title": "Pylon evaluation call",
        "started": "2026-11-25T16:02:10Z",
        "primaryUserId": "234599484848423"
      },
      "parties": [
        { "speakerId": "6432345678555530067", "name": "Ana Ruiz", "emailAddress": "ana@tidemark.example", "affiliation": "Internal" },
        { "speakerId": "6432345678555530068", "name": "Devon Park", "emailAddress": "devon@pylon.example", "affiliation": "External" }
      ]
    }
  ]
}
```

Interface return:

```json
{
  "meetings": [
    {
      "id": "7782342274025937895",
      "title": "Pylon evaluation call",
      "started_at": "2026-11-25T16:02:10Z",
      "duration_minutes": 43,
      "participants": [
        { "name": "Ana Ruiz", "email": "ana@tidemark.example" },
        { "name": "Devon Park", "email": "devon@pylon.example" }
      ],
      "url": "https://app.gong.io/call?id=7782342274025937895"
    }
  ],
  "next_cursor": null
}
```

## transcript

Reads the transcript of one call. Speaker names come from the `parties` request shown in `list`.

```bash
curl -s -u "$GONG_ACCESS_KEY:$GONG_ACCESS_KEY_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"filter":{"callIds":["7782342274025937895"]}}' \
  "$GONG_BASE_URL/v2/calls/transcript"
```

Response:

```json
{
  "requestId": "6cn230ib1bveux0pdwm",
  "records": { "totalRecords": 1, "currentPageSize": 1, "currentPageNumber": 0 },
  "callTranscripts": [
    {
      "callId": "7782342274025937895",
      "transcript": [
        {
          "speakerId": "6432345678555530067",
          "topic": "Introductions",
          "sentences": [
            { "start": 1200, "end": 3400, "text": "Thanks for making time." }
          ]
        },
        {
          "speakerId": "6432345678555530068",
          "topic": "Webhooks",
          "sentences": [
            { "start": 4100, "end": 9800, "text": "Our webhook retries stop after three attempts." }
          ]
        }
      ]
    }
  ]
}
```

Interface return:

```json
{
  "meeting_id": "7782342274025937895",
  "segments": [
    { "speaker": "Ana Ruiz", "start_seconds": 1.2, "text": "Thanks for making time." },
    { "speaker": "Devon Park", "start_seconds": 4.1, "text": "Our webhook retries stop after three attempts." }
  ]
}
```

## notes

Reads the brief and key points of one call.

```bash
curl -s -u "$GONG_ACCESS_KEY:$GONG_ACCESS_KEY_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"filter":{"callIds":["7782342274025937895"]},"contentSelector":{"exposedFields":{"content":{"brief":true,"keyPoints":true,"highlights":true}}}}' \
  "$GONG_BASE_URL/v2/calls/extensive"
```

Response:

```json
{
  "requestId": "7do341jc2cwfvy1qexn",
  "records": { "totalRecords": 1, "currentPageSize": 1, "currentPageNumber": 0 },
  "calls": [
    {
      "metaData": {
        "id": "7782342274025937895",
        "title": "Pylon evaluation call",
        "started": "2026-11-25T16:02:10Z",
        "url": "https://app.gong.io/call?id=7782342274025937895"
      },
      "content": {
        "brief": "Devon described silent webhook failures after the third retry and asked for delivery logs.",
        "keyPoints": [
          { "text": "Retries stop after three attempts." },
          { "text": "The team has no delivery log." }
        ],
        "highlights": [
          { "title": "Next steps", "items": [ { "text": "Ana sends the retry policy doc." } ] }
        ]
      }
    }
  ]
}
```

Interface return:

```json
{
  "meeting_id": "7782342274025937895",
  "summary": "Devon described silent webhook failures after the third retry and asked for delivery logs.",
  "action_items": [],
  "url": "https://app.gong.io/call?id=7782342274025937895"
}
```
