# Buffer social example calls

Responses show the documented shape with invented values.

## schedule

Schedules a text post with one image on a channel for 9:00 UTC.

```bash
curl -sS -X POST 'https://api.buffer.com' \
  -H "Authorization: Bearer $BUFFER_API_KEY" \
  -H 'Content-Type: application/json' \
  --data '{"query":"mutation CreatePost { createPost(input: { text: \"Webhook retries now show the failing endpoint in the dashboard.\", channelId: \"6543a1b2c3d4e5f607182930\", schedulingType: automatic, mode: customScheduled, dueAt: \"2026-12-03T09:00:00.000Z\", assets: [{ image: { url: \"https://cdn.example.com/launch/retry-dashboard.png\" } }] }) { ... on PostActionSuccess { post { id status dueAt externalLink } } ... on MutationError { message } } }"}'
```

Response:

```json
{
  "data": {
    "createPost": {
      "post": {
        "id": "6571f0a4b8c9d0e1f2a3b4c5",
        "status": "scheduled",
        "dueAt": "2026-12-03T09:00:00.000Z",
        "externalLink": null
      }
    }
  }
}
```

Interface return:

```json
{
  "post_id": "6571f0a4b8c9d0e1f2a3b4c5",
  "status": "scheduled",
  "scheduled_at": "2026-12-03T09:00:00.000Z",
  "url": null
}
```

## post

Publishes a text post on a channel now with `mode: shareNow`.

```bash
curl -sS -X POST 'https://api.buffer.com' \
  -H "Authorization: Bearer $BUFFER_API_KEY" \
  -H 'Content-Type: application/json' \
  --data '{"query":"mutation CreatePost { createPost(input: { text: \"The retry dashboard shipped. Failing endpoints now show the last response code.\", channelId: \"6543a1b2c3d4e5f607182930\", schedulingType: automatic, mode: shareNow }) { ... on PostActionSuccess { post { id status dueAt externalLink } } ... on MutationError { message } } }"}'
```

Response:

```json
{
  "data": {
    "createPost": {
      "post": {
        "id": "6571f2d7b8c9d0e1f2a3b4c6",
        "status": "sending",
        "dueAt": null,
        "externalLink": null
      }
    }
  }
}
```

Interface return:

```json
{
  "post_id": "6571f2d7b8c9d0e1f2a3b4c6",
  "status": "sending",
  "url": null
}
```
