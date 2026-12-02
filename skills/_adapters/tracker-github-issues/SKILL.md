---
name: tracker-github-issues
description: "Adapter: GitHub Issues for the tracker interface. Load when an Artemis skill needs tracker and the workspace's integrations config names github-issues. Not for direct use."
metadata:
  artemis-adapter-category: "tracker"
  artemis-adapter-tool: "github-issues"
  artemis-adapter-operations: "create_issue, find_issue, get_status"
  artemis-adapter-connector: "GitHub REST API at https://api.github.com (bearer token)"
---

# GitHub Issues adapter for tracker

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `tracker` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `create_issue` | `title`, `body` (markdown), `labels` (list), `priority` (optional: `urgent`, `high`, `medium`, `low`), `assignee` (optional), `project` (optional) | `{ id, key, url }` |
| `find_issue` | `query` (text), `state` (`open`, `closed` or `any`; default `any`), `limit` (default 20) | `{ issues: [ { id, key, title, state, url } ] }`, empty list when none |
| `get_status` | `id` (the id or the key) | `{ id, key, title, state, status_name, assignee, updated_at, url }`, `state` one of `open`, `in_progress`, `done`, `canceled` |

`create_issue` creates an issue in a third party's repository. This adapter runs it only when the calling skill has a decision answered yes where `artemis:conventions` requires one. The adapter never decides.

## Field mapping

The mapping between the interface's fields and GitHub's fields lives in Quiver, in the workspace's integrations config under `integrations.tracker.github-issues`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's repositories or labels here.

Keys the adapter reads:

| Key | Holds |
|---|---|
| `default_repo` | `owner/repo`, used when `project` is not given. |
| `repos` | A map from a `project` name to `owner/repo`. GitHub Issues has no project object in the REST issues endpoints, so `project` selects a repository. A `project` not in the map is an error, never a guess. |
| `priority_labels` | A map from `urgent`, `high`, `medium`, `low` to the label name the repository uses. A priority with no entry adds no label. |
| `in_progress_labels` | Label names that mean work has started (for example `in progress`). Optional. |
| `in_progress_statuses` | Issue status names that mean work has started. Default `In progress`, `In review`. |

Interface field to GitHub field:

| Interface field | GitHub field |
|---|---|
| `title` | `title` |
| `body` | `body` (markdown) |
| `labels` | `labels`, plus the label from `priority_labels` |
| `assignee` | `assignees: [login]` |
| `id` | `id` (the numeric issue id) |
| `key` | `owner/repo#number` |
| `url` | `html_url` |
| `state` | derived from `state`, `state_reason`, `status` and labels, see `get_status` |

When the mapping is missing, stop and say: "GitHub Issues is connected but not mapped. Run `/artemis:onboarding` to map its fields."

## Auth

Headers on every call: `Authorization: Bearer $GITHUB_TOKEN`, `Accept: application/vnd.github+json`, `X-GitHub-Api-Version: 2026-03-10`. A fine-grained personal access token needs the Issues permission: write for creating, read for reading (and Metadata read, which GitHub grants to every such token). A classic token needs the `repo` scope for private repositories and `public_repo` for public ones.

Creating an issue needs pull access. Setting `labels`, `assignees` and `milestone` needs push access, and without it GitHub drops those values without an error. The adapter reads `labels` and `assignees` in the response and reports any that are missing.

Docs: https://docs.github.com/en/rest/issues/issues, https://docs.github.com/en/rest/authentication/permissions-required-for-fine-grained-personal-access-tokens

GitHub's own MCP server (`https://api.githubcopilot.com/mcp/`) exposes `issue_write` (with `method` `create` or `update`), `issue_read` (with `method` `get`), `list_issues` and `search_issues`. REST is the path this adapter uses.
Docs: https://github.com/github/github-mcp-server

## Calls

Base URL: `https://api.github.com`. `{owner}/{repo}` comes from `default_repo` or `repos[project]`.

### `create_issue`

`POST /repos/{owner}/{repo}/issues`

Body: `{ "title": title, "body": body, "labels": [labels plus the priority label], "assignees": [assignee] }`. Omit `assignees` when no assignee is given.

Response 201 is the issue. Return `{ id: id, key: "{owner}/{repo}#{number}", url: html_url }`. Other statuses: 403 (no access), 404 (repository missing or hidden), 410 (issues are disabled on the repository), 422 (validation failed).

Docs: https://docs.github.com/en/rest/issues/issues#create-an-issue

### `find_issue`

`GET /search/issues?q={query}+is:issue+in:title,body+repo:{default_repo}[+state:open|+state:closed]&per_page={limit}`

- `state: any` adds no state qualifier. `open` adds `state:open`. `closed` adds `state:closed`.
- `per_page` is the limit, at most 100.
- The query text excluding qualifiers is limited to 256 characters and five `AND`, `OR` or `NOT` operators. Search returns at most 1,000 results.
- Each item in `items`: `id` = `id`; `key` = the `owner/repo` taken from `repository_url` (strip `https://api.github.com/repos/`) plus `#number`; `title` = `title`; `state` = `state` (`open` or `closed`); `url` = `html_url`.
- When `incomplete_results` is true, return what came back and say the search timed out.

Docs: https://docs.github.com/en/rest/search/search#search-issues-and-pull-requests, https://docs.github.com/en/search-github/searching-on-github/searching-issues-and-pull-requests

No verified endpoint: searching more than one repository in one call. The search docs fetched give the `repo:` qualifier for one repository.

### `get_status`

`GET /repos/{owner}/{repo}/issues/{issue_number}`

The adapter needs the repository and number, so `id` is the `key` (`owner/repo#number`), or a bare number read in `default_repo`.
No verified endpoint: fetching an issue from its numeric `id` alone.

Mapping:

| Return field | Source |
|---|---|
| `id`, `title` | `id`, `title` |
| `key` | `owner/repo#number` |
| `status_name` | `status.name` when `status` is not null, else `Open` or `Closed` from `state` |
| `assignee` | `assignees[0].login`, or null |
| `updated_at` | `updated_at` |
| `url` | `html_url` |
| `state` | see below |

`state`, first match wins:

1. `state` is `closed` and `state_reason` is `not_planned` or `duplicate`: `canceled`.
2. `state` is `closed`: `done`.
3. `state` is `open` and `status.name` is in `in_progress_statuses`, or a label is in `in_progress_labels`: `in_progress`.
4. `state` is `open`: `open`.

`state_reason` values are `completed`, `reopened`, `not_planned`, `duplicate` or null. `status` (name, id, category) is a preview field and is null for repositories outside the preview.

An item with a `pull_request` key is a pull request, not an issue: return it as not found. A 301 means the issue moved to another repository; follow the `Location` header once. 404 and 410 are not found.

Docs: https://docs.github.com/en/rest/issues/issues#get-an-issue

## Rate limits

Primary: 5,000 REST requests per hour for an authenticated user, shared across that user's tokens. Secondary: generally no more than 80 content-generating requests per minute and 500 per hour. Search: 30 requests per minute authenticated. Headers: `x-ratelimit-limit`, `x-ratelimit-remaining`, `x-ratelimit-used`, `x-ratelimit-reset` (UTC epoch seconds), `x-ratelimit-resource`.

Docs: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api, https://docs.github.com/en/rest/search/search#search-issues-and-pull-requests

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). A 403 with `x-ratelimit-remaining` of 0 is a limit, not an auth failure; treat it as 429.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Primary limit: report the `x-ratelimit-reset` time. Secondary limit: wait the `retry-after` seconds when present, otherwise at least one minute, and stop after repeated failures.
- **Not found:** return an empty result, never a guessed one. 404 and 410 on a single issue are not found.
- **422:** validation failed. On search, a malformed or over-long query or an inaccessible `repo:` returns it. Report the `message`.
- **410 on create:** issues are disabled on the repository. Say so.
- **503:** retry a read once with backoff. Do not retry a create without first running `find_issue` on the title, because the issue may have been saved.

Docs: https://docs.github.com/en/rest/issues/issues

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.
