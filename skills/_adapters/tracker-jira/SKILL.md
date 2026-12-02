---
name: tracker-jira
description: "Adapter: Jira Cloud for the tracker interface. Load when an Artemis skill needs tracker and the workspace's integrations config names Jira. Not for direct use."
metadata:
  artemis-adapter-category: "tracker"
  artemis-adapter-tool: "jira"
  artemis-adapter-operations: "create_issue, find_issue, get_status"
  artemis-adapter-connector: "Jira Cloud REST API v3, https://your-domain.atlassian.net/rest/api/3 (site URL from the workspace mapping)"
---

# Jira adapter for tracker

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `tracker` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `create_issue` | `title`, `body` (markdown), `labels` (list), `priority` (optional: `urgent`, `high`, `medium`, `low`), `assignee` (optional), `project` (optional) | `{ id, key, url }` |
| `find_issue` | `query` (text), `state` (`open`, `closed` or `any`; default `any`), `limit` (default 20) | `{ issues: [ { id, key, title, state, url } ] }`, empty list when none |
| `get_status` | `id` (the id or the key) | `{ id, key, title, state, status_name, assignee, updated_at, url }`, `state` one of `open`, `in_progress`, `done`, `canceled` |

Empty results are empty lists, never guesses. In this adapter `id` is the numeric issue id Jira returns as a string and `key` is the issue key (for example `PLAT-123`).

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.tracker.jira`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Jira is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `site_url` | The Jira Cloud site, for example `https://example.atlassian.net`. Every call and every returned `url` starts from it | all operations |
| `project_key` | Default project key for created and searched issues | `create_issue`, `find_issue` |
| `project_keys` | Optional map of project names callers use to project keys | `create_issue` when the `project` input is set |
| `issue_type` | Name of the issue type to create, as the project defines it | `create_issue` (`issuetype`) |
| `priority_names` | Map of `urgent`, `high`, `medium`, `low` to the names of the site's priorities | `create_issue` |
| `status_names` | Map of `open`, `in_progress`, `done`, `canceled` to the list of status names in the project's workflow that mean each state | `find_issue`, `get_status` |
| `assignee_account_ids` | Optional map of names or emails callers use to Jira `accountId` values | `create_issue` when the `assignee` input is set |

Jira has no fixed workflow, so state comes from the status name through `status_names`. A status name absent from the map stops `get_status` with that name. The adapter never guesses a state. Credentials are never stored in the config.

## Calls

All calls go to `site_url` plus the path shown. Send `Accept: application/json`, and `Content-Type: application/json` on requests with a body.

### Auth

Basic authentication with the account email and an API token: header `Authorization: Basic` followed by the Base64 of `email:api_token`. With curl, use `-u "$JIRA_EMAIL:$JIRA_API_TOKEN"`. Env vars: `$JIRA_EMAIL`, `$JIRA_API_TOKEN`. OAuth 2.0 apps use `Authorization: Bearer` with the access token and need the scopes `write:jira-work` (create) and `read:jira-work` (search, read).

Docs: https://developer.atlassian.com/cloud/jira/platform/basic-auth-for-rest-apis/ and https://dac-static.atlassian.com/cloud/jira/platform/swagger-v3.v3.json (the `security` entry of each operation)

### `create_issue`

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision. The adapter never decides to create an issue.

`POST {site_url}/rest/api/3/issue`

1. Convert `body` to Atlassian Document Format, because `description` takes ADF in v3. The adapter splits the markdown on blank lines and writes one `paragraph` node per block with a single `text` node. Markdown formatting inside a block stays as literal text.

   ```json
   { "version": 1, "type": "doc", "content": [ { "type": "paragraph", "content": [ { "type": "text", "text": "First paragraph." } ] } ] }
   ```

2. Build the request body:
   - `fields.project`: `{ "key": <project key> }` from the `project` input through `project_keys`, else `project_key`.
   - `fields.issuetype`: `{ "name": <issue_type> }`.
   - `fields.summary`: `title`.
   - `fields.description`: the ADF document.
   - `fields.labels`: the `labels` list as strings.
   - `fields.priority`: `{ "name": <priority_names entry> }` when `priority` is set.
   - `fields.assignee`: `{ "accountId": <id> }` when `assignee` is set. Take the id from `assignee_account_ids`. When the name has no entry, look it up with `GET {site_url}/rest/api/3/user/assignable/search?query=<text>&project=<project key>`. Use the result only when exactly one user returns; otherwise stop and name the ambiguity.
3. The fields that can be set are the ones on the project's create screen. A 400 response lists the rejected fields under `errors`; return that message and no ids.
4. The response is `{ id, key, self }`. Return `{ id, key, url: site_url + "/browse/" + key }`. The `self` value is the REST URL of the issue, not the page a person opens.

Docs: https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post and https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/

### `find_issue`

Read only.

`GET {site_url}/rest/api/3/search/jql`

1. Build `jql`: `project = KEY AND summary ~ "query"`, with `KEY` from `project_key` and the query text escaped for a JQL string (backslash and double quote). Jira's text-search syntax applies to `~`.
2. For `state` `open`, add `AND status IN (names)` with the names that `status_names` lists under `open` and `in_progress`. For `closed`, use the names under `done` and `canceled`. For `any`, add nothing. Append `ORDER BY updated DESC`.
3. Parameters: `jql`, `maxResults` (the `limit`), `fields=summary,status`. The endpoint requires a bounded query (a search restriction such as a project), which the project clause provides.
4. The response holds `issues` (each with `id`, `key`, `fields`), `nextPageToken` and `isLast`. The adapter reads one page. When `isLast` is false and the caller's limit is larger than the page, pass `nextPageToken` back as a parameter to fetch the next page.
5. Map each issue to `{ id, key, title: fields.summary, state, url: site_url + "/browse/" + key }`, where `state` is the `status_names` group that contains `fields.status.name`.

Search results can lag a very recent write. The vendor documents the `reconcileIssues` parameter for read-after-write consistency, which the adapter uses only when the caller passes the id of an issue it just created.

Docs: https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-search/#api-rest-api-3-search-jql-get and https://support.atlassian.com/jira-software-cloud/docs/jql-fields/

### `get_status`

Read only.

`GET {site_url}/rest/api/3/issue/{issueIdOrKey}?fields=summary,status,assignee,updated`

1. `issueIdOrKey` takes the id or the key, so the input passes through unchanged.
2. The response is an issue with `id`, `key`, `self` and `fields`.
3. Return `{ id, key, title: fields.summary, state, status_name: fields.status.name, assignee: fields.assignee.displayName or null, updated_at: fields.updated converted to ISO 8601 UTC, url: site_url + "/browse/" + key }`. `state` is the `status_names` group that contains `fields.status.name`.
4. `fields.status.statusCategory.key` is also returned and may help the person who fills in `status_names`. The adapter does not use it for the returned `state`.
5. A 404 returns an empty result.

Docs: https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-issueidorkey-get

## Rate limits

Jira Cloud documents three limits. A points-based hourly quota: 65,000 points per hour on the global pool, or per-tenant pools after Atlassian review (100,000 + 10 per user on Standard, 130,000 + 20 per user on Premium, 150,000 + 30 per user on Enterprise, each capped at 500,000). Burst limits per tenant and endpoint: 100 requests per second for GET and POST, 50 for PUT and DELETE, 150 per second for `GET /rest/api/3/issue/{issueIdOrKey}`. Per-issue writes: 20 per 2 seconds and 100 per 30 seconds. On a 429 the adapter stops, reads `Retry-After` (seconds, the minimum wait) and `RateLimit-Reason`, and reports them. `X-RateLimit-Reset` is an ISO 8601 timestamp sent with 429 responses.

Docs: https://developer.atlassian.com/cloud/jira/platform/rate-limiting/

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **400:** the request was invalid. Jira's error body is a JSON object with an `errorMessages` list of strings and an `errors` object that maps a field name to its message. Report the messages; do not retry with changed values.
- **401 on search or create:** the vendor documents it as incorrect or missing credentials. **403 on create:** the user lacks the permission to create issues in that project.
- **422 on create:** a configuration problem in the project prevents creation. Report it.

Docs: https://dac-static.atlassian.com/cloud/jira/platform/swagger-v3.v3.json (the `ErrorCollection` schema and the responses of each operation)

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns `id`, `key`, `title`, `state`, `status_name`, `assignee` (display name only), `updated_at` and `url`. It never copies an issue description, comment text or an assignee's email address.
