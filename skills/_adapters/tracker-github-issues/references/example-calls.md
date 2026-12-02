# GitHub Issues adapter: example calls

Requests use `$GITHUB_TOKEN`. Responses are representative of GitHub's documented issue and search shapes, trimmed to the fields the adapter reads. Repository, people and ids are invented. The mapping used throughout (`integrations.tracker.github-issues`):

```json
{
  "default_repo": "example-org/product",
  "repos": { "docs": "example-org/docs" },
  "priority_labels": { "urgent": "P0", "high": "P1", "medium": "P2", "low": "P3" },
  "in_progress_labels": ["in progress"],
  "in_progress_statuses": ["In progress", "In review"]
}
```

## `create_issue`

Input: title "Webhook retries fail silently", body in markdown, labels `feedback` and `webhooks`, priority `high`, assignee `octo-dev`. Request:

```bash
curl -s -X POST "https://api.github.com/repos/example-org/product/issues" \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2026-03-10" \
  -d '{
    "title": "Webhook retries fail silently",
    "body": "Three customers report that a failed delivery is not retried and no error appears in the dashboard.\n\nSource: support thread 4821.",
    "labels": ["feedback", "webhooks", "P1"],
    "assignees": ["octo-dev"]
  }'
```

GitHub response (201):

```json
{
  "id": 2481516234,
  "number": 318,
  "title": "Webhook retries fail silently",
  "state": "open",
  "state_reason": null,
  "html_url": "https://github.com/example-org/product/issues/318",
  "labels": [ { "name": "feedback" }, { "name": "webhooks" }, { "name": "P1" } ],
  "assignees": [ { "login": "octo-dev" } ]
}
```

Interface return:

```json
{ "id": "2481516234", "key": "example-org/product#318", "url": "https://github.com/example-org/product/issues/318" }
```

## `find_issue`

Input: query "webhook retries", state `open`, limit 5. Request:

```bash
curl -sG "https://api.github.com/search/issues" \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2026-03-10" \
  --data-urlencode "q=webhook retries is:issue in:title,body repo:example-org/product state:open" \
  --data-urlencode "per_page=5"
```

GitHub response:

```json
{
  "total_count": 1,
  "incomplete_results": false,
  "items": [
    {
      "id": 2481516234,
      "number": 318,
      "title": "Webhook retries fail silently",
      "state": "open",
      "repository_url": "https://api.github.com/repos/example-org/product",
      "html_url": "https://github.com/example-org/product/issues/318"
    }
  ]
}
```

Interface return:

```json
{ "issues": [ { "id": "2481516234", "key": "example-org/product#318", "title": "Webhook retries fail silently", "state": "open", "url": "https://github.com/example-org/product/issues/318" } ] }
```

With no match, GitHub returns `"total_count": 0` and `"items": []`, and the interface return is `{ "issues": [] }`.

## `get_status`

Input: id `example-org/product#318`. Request:

```bash
curl -s "https://api.github.com/repos/example-org/product/issues/318" \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2026-03-10"
```

GitHub response:

```json
{
  "id": 2481516234,
  "number": 318,
  "title": "Webhook retries fail silently",
  "state": "open",
  "state_reason": null,
  "status": { "name": "In progress" },
  "labels": [ { "name": "feedback" }, { "name": "P1" } ],
  "assignees": [ { "login": "octo-dev" } ],
  "updated_at": "2026-11-26T14:02:11Z",
  "html_url": "https://github.com/example-org/product/issues/318"
}
```

Interface return (`status.name` is in `in_progress_statuses`):

```json
{
  "id": "2481516234",
  "key": "example-org/product#318",
  "title": "Webhook retries fail silently",
  "state": "in_progress",
  "status_name": "In progress",
  "assignee": "octo-dev",
  "updated_at": "2026-11-26T14:02:11Z",
  "url": "https://github.com/example-org/product/issues/318"
}
```

For a closed issue with `"state": "closed"` and `"state_reason": "not_planned"` and `"status": null`, the return has `"state": "canceled"` and `"status_name": "Closed"`.
