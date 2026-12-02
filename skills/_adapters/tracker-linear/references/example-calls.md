# Linear example calls

Responses show the documented shape with invented values. The team id, label ids and issue ids below are example values.

Set the key first: `export LINEAR_API_KEY=lin_api_example_key` (a personal API key; for an OAuth token send `Authorization: Bearer` with the token instead).

## create_issue

Looks up the label ids for `docs` and `feedback`, then creates an issue in the team with priority high.

```bash
curl -s -X POST https://api.linear.app/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: $LINEAR_API_KEY" \
  --data '{"query":"query Labels($name: String!) { issueLabels(filter: { name: { eqIgnoreCase: $name } }) { nodes { id name team { id } } } }","variables":{"name":"docs"}}'
```

```json
{
  "data": {
    "issueLabels": {
      "nodes": [
        { "id": "5f2c1a7e-0b3d-4a58-9d41-2c7a8e6b1f10", "name": "docs", "team": { "id": "b1c9d8e7-3a4f-4e21-8c5b-6d7e8f9a0b1c" } }
      ]
    }
  }
}
```

```bash
curl -s -X POST https://api.linear.app/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: $LINEAR_API_KEY" \
  --data '{"query":"mutation CreateIssue($input: IssueCreateInput!) { issueCreate(input: $input) { success issue { id identifier url } } }","variables":{"input":{"teamId":"b1c9d8e7-3a4f-4e21-8c5b-6d7e8f9a0b1c","title":"Webhook retry docs are missing the backoff table","description":"Three customers asked how retries are spaced.\n\n- Add a table of retry intervals.\n- Link it from the webhooks overview.","labelIds":["5f2c1a7e-0b3d-4a58-9d41-2c7a8e6b1f10"],"priority":2}}}'
```

Vendor response (documented shape, `IssuePayload`):

```json
{
  "data": {
    "issueCreate": {
      "success": true,
      "issue": {
        "id": "8a1e6c52-7f90-4d3b-b2a4-91c0d5e7f3a8",
        "identifier": "ENG-482",
        "url": "https://linear.app/example-team/issue/ENG-482/webhook-retry-docs-are-missing-the-backoff-table"
      }
    }
  }
}
```

Interface return:

```json
{
  "id": "8a1e6c52-7f90-4d3b-b2a4-91c0d5e7f3a8",
  "key": "ENG-482",
  "url": "https://linear.app/example-team/issue/ENG-482/webhook-retry-docs-are-missing-the-backoff-table"
}
```

## find_issue

Finds open issues in the team whose title contains "webhook". `state_type_map` assigns `triage`, `backlog` and `unstarted` to `open` and `started` to `in_progress`, so the state types are those four.

```bash
curl -s -X POST https://api.linear.app/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: $LINEAR_API_KEY" \
  --data '{"query":"query FindIssues($filter: IssueFilter, $first: Int) { issues(filter: $filter, first: $first) { nodes { id identifier title url state { name type } } } }","variables":{"first":20,"filter":{"title":{"containsIgnoreCase":"webhook"},"team":{"id":{"eq":"b1c9d8e7-3a4f-4e21-8c5b-6d7e8f9a0b1c"}},"state":{"type":{"in":["triage","backlog","unstarted","started"]}}}}}'
```

Vendor response:

```json
{
  "data": {
    "issues": {
      "nodes": [
        {
          "id": "8a1e6c52-7f90-4d3b-b2a4-91c0d5e7f3a8",
          "identifier": "ENG-482",
          "title": "Webhook retry docs are missing the backoff table",
          "url": "https://linear.app/example-team/issue/ENG-482/webhook-retry-docs-are-missing-the-backoff-table",
          "state": { "name": "Todo", "type": "unstarted" }
        },
        {
          "id": "2d7b9f14-c3a6-4e80-a5d2-0f81b6c4e9a7",
          "identifier": "ENG-455",
          "title": "Webhook signature check fails on retries",
          "url": "https://linear.app/example-team/issue/ENG-455/webhook-signature-check-fails-on-retries",
          "state": { "name": "In Progress", "type": "started" }
        }
      ]
    }
  }
}
```

Interface return:

```json
{
  "issues": [
    { "id": "8a1e6c52-7f90-4d3b-b2a4-91c0d5e7f3a8", "key": "ENG-482", "title": "Webhook retry docs are missing the backoff table", "state": "open", "url": "https://linear.app/example-team/issue/ENG-482/webhook-retry-docs-are-missing-the-backoff-table" },
    { "id": "2d7b9f14-c3a6-4e80-a5d2-0f81b6c4e9a7", "key": "ENG-455", "title": "Webhook signature check fails on retries", "state": "in_progress", "url": "https://linear.app/example-team/issue/ENG-455/webhook-signature-check-fails-on-retries" }
  ]
}
```

## get_status

Reads one issue by its identifier. The UUID works in the same argument.

```bash
curl -s -X POST https://api.linear.app/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: $LINEAR_API_KEY" \
  --data '{"query":"query GetIssue($id: String!) { issue(id: $id) { id identifier title url updatedAt state { name type } assignee { displayName } } }","variables":{"id":"ENG-455"}}'
```

Vendor response:

```json
{
  "data": {
    "issue": {
      "id": "2d7b9f14-c3a6-4e80-a5d2-0f81b6c4e9a7",
      "identifier": "ENG-455",
      "title": "Webhook signature check fails on retries",
      "url": "https://linear.app/example-team/issue/ENG-455/webhook-signature-check-fails-on-retries",
      "updatedAt": "2026-11-24T16:42:10.000Z",
      "state": { "name": "In Progress", "type": "started" },
      "assignee": { "displayName": "dana" }
    }
  }
}
```

Interface return:

```json
{
  "id": "2d7b9f14-c3a6-4e80-a5d2-0f81b6c4e9a7",
  "key": "ENG-455",
  "title": "Webhook signature check fails on retries",
  "state": "in_progress",
  "status_name": "In Progress",
  "assignee": "dana",
  "updated_at": "2026-11-24T16:42:10.000Z",
  "url": "https://linear.app/example-team/issue/ENG-455/webhook-signature-check-fails-on-retries"
}
```
