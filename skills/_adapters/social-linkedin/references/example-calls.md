# LinkedIn social example calls

Responses show the documented shape with invented values.

## schedule

LinkedIn's Posts API has no scheduled publish time, so the adapter returns the unsupported error and makes no call.

```json
{
  "error": "unsupported",
  "detail": "LinkedIn's Posts API cannot create a post for a set time; lifecycleState accepts only PUBLISHED on creation."
}
```

## post

Publishes a text post as an organization page. The post id comes back in the `x-restli-id` header, so the call prints headers.

```bash
curl -sS -i -X POST 'https://api.linkedin.com/rest/posts' \
  -H "Authorization: Bearer $LINKEDIN_ACCESS_TOKEN" \
  -H 'Linkedin-Version: 202611' \
  -H 'X-Restli-Protocol-Version: 2.0.0' \
  -H 'Content-Type: application/json' \
  --data '{
    "author": "urn:li:organization:5515715",
    "commentary": "Webhook retries now show the failing endpoint in the dashboard.",
    "visibility": "PUBLIC",
    "distribution": {
      "feedDistribution": "MAIN_FEED",
      "targetEntities": [],
      "thirdPartyDistributionChannels": []
    },
    "lifecycleState": "PUBLISHED",
    "isReshareDisabledByAuthor": false
  }'
```

Response (status line, header and empty body shown as JSON):

```json
{
  "status": 201,
  "headers": {
    "x-restli-id": "urn:li:share:6844785523593134080"
  },
  "body": null
}
```

Interface return:

```json
{
  "post_id": "urn:li:share:6844785523593134080",
  "status": "published",
  "url": "https://www.linkedin.com/feed/update/urn:li:share:6844785523593134080/"
}
```
