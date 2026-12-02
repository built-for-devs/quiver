Responses show the documented shape with invented values.

## open_pr_to_repo_path

Webflow has no repositories or pull requests, so the adapter makes no call.

```json
{
  "error": "unsupported",
  "detail": "Webflow has no repositories or pull requests; use a repo publish adapter"
}
```

## create_cms_entry

Creates a draft item in the Blog Posts collection. The collection `blog` resolves to the collection id `64a1f0c2b7d3e91a5c8e4b10` through `collection_ids`, and `body` maps to the field slug `post-body` through `field_map`.

```bash
curl -s -X POST "https://api.webflow.com/v2/collections/64a1f0c2b7d3e91a5c8e4b10/items?skipInvalidFiles=false" \
  -H "Authorization: Bearer $WEBFLOW_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "isArchived": false,
    "isDraft": true,
    "fieldData": {
      "name": "Why webhooks fail silently",
      "slug": "why-webhooks-fail-silently",
      "post-body": "<p>Most webhook failures leave no trace in the sender logs.</p>"
    }
  }'
```

Response (202):

```json
{
  "id": "64a1f0c2b7d3e91a5c8e4b77",
  "cmsLocaleId": "64a1f0c2b7d3e91a5c8e4a01",
  "lastPublished": null,
  "lastUpdated": "2026-11-27T09:14:02.511Z",
  "createdOn": "2026-11-27T09:14:02.511Z",
  "isArchived": false,
  "isDraft": true,
  "fieldData": {
    "name": "Why webhooks fail silently",
    "slug": "why-webhooks-fail-silently",
    "post-body": "<p>Most webhook failures leave no trace in the sender logs.</p>"
  }
}
```

Interface return, with `item_url_template` set to `https://www.acme.dev/blog/{slug}`:

```json
{
  "entry_id": "64a1f0c2b7d3e91a5c8e4b77",
  "url": "https://www.acme.dev/blog/why-webhooks-fail-silently",
  "status": "draft"
}
```
