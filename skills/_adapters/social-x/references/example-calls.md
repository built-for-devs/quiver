# X social example calls

Responses show the documented shape with invented values.

## schedule

X's Create Post endpoint has no scheduled publish time, so the adapter returns the unsupported error and makes no call.

```json
{
  "error": "unsupported",
  "detail": "X's Create Post endpoint has no scheduled publish time; it publishes immediately."
}
```

## post

Posts a reply to an existing post from the account that owns the token.

```bash
curl -sS -X POST 'https://api.x.com/2/tweets' \
  -H "Authorization: Bearer $X_ACCESS_TOKEN" \
  -H 'Content-Type: application/json' \
  --data '{
    "text": "The retry dashboard shipped. Failing endpoints now show the last response code.",
    "reply": {
      "in_reply_to_tweet_id": "1853209988776655443"
    }
  }'
```

Response (`201`):

```json
{
  "data": {
    "id": "1853211207349981184",
    "text": "The retry dashboard shipped. Failing endpoints now show the last response code.",
    "edit_history_post_ids": ["1853211207349981184"]
  }
}
```

Interface return:

```json
{
  "post_id": "1853211207349981184",
  "status": "published",
  "url": "https://x.com/i/status/1853211207349981184"
}
```
