# Jira example calls

Responses show the documented shape with invented values. The site is `https://example.atlassian.net`, the project key is `PLAT`, and the ids are example values.

Set the credentials first: `export JIRA_EMAIL=ops@example.com` and `export JIRA_API_TOKEN=example_api_token`.

## create_issue

Creates a task in project PLAT with two labels, priority High and an assignee taken from `assignee_account_ids`. The mapping holds `issue_type` Task and `priority_names.high` High.

```bash
curl -s -u "$JIRA_EMAIL:$JIRA_API_TOKEN" \
  -X POST https://example.atlassian.net/rest/api/3/issue \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  --data '{"fields":{"project":{"key":"PLAT"},"issuetype":{"name":"Task"},"summary":"Webhook retry docs are missing the backoff table","description":{"version":1,"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Three customers asked how retries are spaced."}]},{"type":"paragraph","content":[{"type":"text","text":"Add a table of retry intervals and link it from the webhooks overview."}]}]},"labels":["docs","feedback"],"priority":{"name":"High"},"assignee":{"accountId":"5b10ac8d82e05b22cc7d4ef5"}}}'
```

Vendor response (documented shape, `CreatedIssue`, HTTP 201):

```json
{
  "id": "10482",
  "key": "PLAT-217",
  "self": "https://example.atlassian.net/rest/api/3/issue/10482"
}
```

Interface return:

```json
{
  "id": "10482",
  "key": "PLAT-217",
  "url": "https://example.atlassian.net/browse/PLAT-217"
}
```

## find_issue

Finds open issues in PLAT whose summary contains "webhook". `status_names` lists To Do and Backlog under `open` and In Progress and In Review under `in_progress`.

```bash
curl -s -u "$JIRA_EMAIL:$JIRA_API_TOKEN" -G https://example.atlassian.net/rest/api/3/search/jql \
  -H "Accept: application/json" \
  --data-urlencode 'jql=project = PLAT AND summary ~ "webhook" AND status IN ("To Do", "Backlog", "In Progress", "In Review") ORDER BY updated DESC' \
  --data-urlencode 'maxResults=20' \
  --data-urlencode 'fields=summary,status'
```

Vendor response (documented shape, `SearchAndReconcileResults`):

```json
{
  "issues": [
    {
      "id": "10482",
      "key": "PLAT-217",
      "self": "https://example.atlassian.net/rest/api/3/issue/10482",
      "fields": {
        "summary": "Webhook retry docs are missing the backoff table",
        "status": { "name": "To Do", "statusCategory": { "key": "new" } }
      }
    },
    {
      "id": "10431",
      "key": "PLAT-201",
      "self": "https://example.atlassian.net/rest/api/3/issue/10431",
      "fields": {
        "summary": "Webhook signature check fails on retries",
        "status": { "name": "In Progress", "statusCategory": { "key": "indeterminate" } }
      }
    }
  ],
  "isLast": true
}
```

Interface return:

```json
{
  "issues": [
    { "id": "10482", "key": "PLAT-217", "title": "Webhook retry docs are missing the backoff table", "state": "open", "url": "https://example.atlassian.net/browse/PLAT-217" },
    { "id": "10431", "key": "PLAT-201", "title": "Webhook signature check fails on retries", "state": "in_progress", "url": "https://example.atlassian.net/browse/PLAT-201" }
  ]
}
```

## get_status

Reads one issue by key with only the fields the adapter returns.

```bash
curl -s -u "$JIRA_EMAIL:$JIRA_API_TOKEN" \
  "https://example.atlassian.net/rest/api/3/issue/PLAT-201?fields=summary,status,assignee,updated" \
  -H "Accept: application/json"
```

Vendor response:

```json
{
  "id": "10431",
  "key": "PLAT-201",
  "self": "https://example.atlassian.net/rest/api/3/issue/10431",
  "fields": {
    "summary": "Webhook signature check fails on retries",
    "status": { "name": "In Progress", "statusCategory": { "key": "indeterminate" } },
    "assignee": { "accountId": "5b10ac8d82e05b22cc7d4ef5", "displayName": "Dana Example" },
    "updated": "2026-11-24T16:42:10.000+0000"
  }
}
```

Interface return (`updated_at` is the `updated` value written as ISO 8601 UTC):

```json
{
  "id": "10431",
  "key": "PLAT-201",
  "title": "Webhook signature check fails on retries",
  "state": "in_progress",
  "status_name": "In Progress",
  "assignee": "Dana Example",
  "updated_at": "2026-11-24T16:42:10Z",
  "url": "https://example.atlassian.net/browse/PLAT-201"
}
```
