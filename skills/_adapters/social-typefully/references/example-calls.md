# Typefully social example calls

Responses show the documented shape with invented values.

## schedule

Creates a draft for an X account and schedules it for 9:00 UTC.

```bash
curl -sS -X POST 'https://api.typefully.com/v2/social-sets/48213/drafts' \
  -H "Authorization: Bearer $TYPEFULLY_API_KEY" \
  -H 'Content-Type: application/json' \
  --data '{
    "platforms": {
      "x": {
        "enabled": true,
        "posts": [
          { "text": "Webhook retries now show the failing endpoint in the dashboard." }
        ]
      }
    },
    "publish_at": "2026-12-03T09:00:00Z"
  }'
```

Response (`201`, fields as documented):

```json
{
  "id": "7731905",
  "social_set_id": "48213",
  "status": "scheduled",
  "publish_state": null,
  "draft_title": null,
  "scheduled_date": "2026-12-03T09:00:00Z",
  "published_at": null,
  "created_at": "2026-11-27T14:02:11Z",
  "updated_at": "2026-11-27T14:02:11Z",
  "private_url": "https://typefully.com/?d=7731905&a=48213",
  "share_url": null,
  "x_published_url": null,
  "linkedin_published_url": null,
  "tags": []
}
```

Interface return:

```json
{
  "post_id": "7731905",
  "status": "scheduled",
  "scheduled_at": "2026-12-03T09:00:00Z",
  "url": "https://typefully.com/?d=7731905&a=48213"
}
```

## post

Publishes immediately with `publish_at` set to `now`, then reads the draft back for the final state.

```bash
curl -sS -X POST 'https://api.typefully.com/v2/social-sets/48213/drafts' \
  -H "Authorization: Bearer $TYPEFULLY_API_KEY" \
  -H 'Content-Type: application/json' \
  --data '{
    "platforms": {
      "x": {
        "enabled": true,
        "posts": [
          { "text": "The retry dashboard shipped. Failing endpoints now show the last response code." }
        ]
      }
    },
    "publish_at": "now"
  }'
curl -sS 'https://api.typefully.com/v2/social-sets/48213/drafts/7731906' \
  -H "Authorization: Bearer $TYPEFULLY_API_KEY"
```

Response of the second call, after `publish_state` reaches `finished`:

```json
{
  "id": "7731906",
  "social_set_id": "48213",
  "status": "published",
  "publish_state": "finished",
  "scheduled_date": null,
  "published_at": "2026-11-27T14:05:40Z",
  "created_at": "2026-11-27T14:05:38Z",
  "updated_at": "2026-11-27T14:05:41Z",
  "private_url": "https://typefully.com/?d=7731906&a=48213",
  "x_published_url": "https://x.com/acme_dev/status/1853211207349981184",
  "x_post_published_at": "2026-11-27T14:05:40Z",
  "linkedin_published_url": null,
  "tags": []
}
```

Interface return:

```json
{
  "post_id": "7731906",
  "status": "published",
  "url": "https://x.com/acme_dev/status/1853211207349981184"
}
```
