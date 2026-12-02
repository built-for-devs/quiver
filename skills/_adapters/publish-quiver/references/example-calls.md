Responses show the documented shape with invented values.

## open_pr_to_repo_path

Quiver stores content records and has no pull request tool, so the adapter makes no call.

```json
{
  "error": "unsupported",
  "detail": "Quiver stores content records and cannot open a pull request; use a repo publish adapter"
}
```

## create_cms_entry

Saves a content piece as a draft with the Quiver `save_content` MCP tool. The collection `blog` maps to the content type `blog_post` through `collection_types`.

```json
{
  "tool": "save_content",
  "arguments": {
    "title": "Why webhooks fail silently",
    "slug": "why-webhooks-fail-silently",
    "body": "# Why webhooks fail silently\n\nMost webhook failures leave no trace in the sender's logs.",
    "content_type": "blog_post",
    "excerpt": "Where webhook deliveries disappear and how to see them.",
    "meta_description": "Why webhook deliveries fail without an error, and how to make the failures visible.",
    "tags": ["webhooks", "reliability"]
  }
}
```

Representative result of the tool:

```json
{
  "id": "c_88",
  "title": "Why webhooks fail silently",
  "slug": "why-webhooks-fail-silently",
  "content_type": "blog_post",
  "status": "draft",
  "url": "https://acme.quivergtm.dev/api/content/why-webhooks-fail-silently"
}
```

Interface return:

```json
{
  "entry_id": "c_88",
  "url": "https://acme.quivergtm.dev/api/content/why-webhooks-fail-silently",
  "status": "draft"
}
```
