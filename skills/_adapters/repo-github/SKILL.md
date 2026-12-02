---
name: repo-github
description: "Adapter: GitHub for the repo interface. Load when an Artemis skill needs repo and the workspace's integrations config names GitHub. Not for direct use."
metadata:
  artemis-adapter-category: "repo"
  artemis-adapter-tool: "github"
  artemis-adapter-operations: "read, diff, pr"
  artemis-adapter-connector: "GitHub REST API, https://api.github.com"
---

# GitHub adapter for repo

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `repo` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `read` | `repo`, `path`, `ref` (optional) | `{ path, ref, type, sha, content, entries }` where `type` is file or dir; `content` is set for a file and `entries` (`[{ name, path, type }]`) for a dir |
| `diff` | `repo`, `base`, `head` | `{ url, files: [{ path, status, additions, deletions, patch }] }` |
| `pr` | `repo`, `number` | `{ number, title, state, merged, author, base, head, body, url, files: [{ path, status, additions, deletions }] }` (read only; nothing merges) |

An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step and says what would unlock it.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.repo.github`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "GitHub is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `api_base_url` | The REST base URL. `https://api.github.com` for github.com; the enterprise host's API URL otherwise. | every call |

`repo` is `owner/name` as the caller passes it. Repo operations are read only: this adapter makes no write call.

## Calls

### Auth

Send `Authorization: Bearer $GITHUB_TOKEN`, `Accept: application/vnd.github+json` and `X-GitHub-Api-Version: 2026-03-10` on every call. A token with read access to repository contents and pull requests is enough.

Docs: https://docs.github.com/en/rest/repos/contents#get-repository-content

### read

`GET /repos/{owner}/{repo}/contents/{path}`. Required: `owner`, `repo`, `path`. Optional query: `ref` (a commit, branch or tag; the default branch when omitted).

- A file returns an object with `type` set to `file`, `encoding`, `size`, `name`, `path`, `content` (Base64) and `sha`. Return `{ path, ref, type: "file", sha, content: <decoded text>, entries: [] }`.
- A directory returns an array, one object per item, each with `name`, `path`, `type` and `sha`. Return `{ path, ref, type: "dir", sha: "", content: "", entries: [{ name, path, type }] }` with `type` mapped to `file` or `dir`. Directories are limited to 1,000 files by the API.
- `ref` in the return is the `ref` passed, or the default branch name when none was passed and the caller needs it, read from `GET /repos/{owner}/{repo}` (`default_branch`).
- A `symlink` or `submodule` entry returns `{ "error": "unsupported", "detail": "<type> entries are not read" }`.
- A file over 1 MB is served only with the raw or object media types; the adapter returns `{ "error": "unsupported", "detail": "file larger than 1 MB" }`. Over 100 MB the API does not serve it.
- No pagination.

Docs: https://docs.github.com/en/rest/repos/contents#get-repository-content

### diff

`GET /repos/{owner}/{repo}/compare/{basehead}`, where `basehead` is the `base` ref, three periods, then the `head` ref. For a branch in a fork of the same network use `USERNAME:BASE` and `USERNAME:HEAD` on each side. Optional query: `page` (default 1) and `per_page` (default 30, maximum 100); the adapter sends `per_page=100`.

Response: `html_url`, `status`, `ahead_by`, `behind_by`, `total_commits`, `commits`, and `files` with `filename`, `status` (for example added, removed, modified, renamed), `additions`, `deletions`, `changes` and `patch`. Return `{ url: html_url, files: [{ path: filename, status, additions, deletions, patch }] }`. `patch` is omitted for binary diffs; the adapter returns `null` for those.

Pagination: the list of changed files appears only on the first page of results and covers at most 300 files for the whole comparison. The adapter reads page 1 only. When `files` holds 300 entries, state in the result's notes that the comparison may hold more files than the API returns.

Docs: https://docs.github.com/en/rest/commits/commits#compare-two-commits

### pr

Two calls.

1. `GET /repos/{owner}/{repo}/pulls/{pull_number}`. Required: `owner`, `repo`, `pull_number` (integer, from `number`). Fields read: `number`, `title`, `state` (open or closed), `merged` (boolean), `user.login`, `base.ref`, `head.ref`, `body` (null when empty), `html_url`.

   Docs: https://docs.github.com/en/rest/pulls/pulls#get-a-pull-request

2. `GET /repos/{owner}/{repo}/pulls/{pull_number}/files`. Optional query: `per_page` (maximum 100, default 30) and `page` (default 1); the adapter sends `per_page=100` and follows `page` through to the page that returns fewer than 100 entries. The API returns at most 3,000 files. Each entry has `filename`, `status`, `additions`, `deletions`, `changes` and, when present, `patch` and `previous_filename`.

   Docs: https://docs.github.com/en/rest/pulls/pulls#list-pull-requests-files

Return `{ number, title, state, merged, author: user.login, base: base.ref, head: head.ref, body: body or "", url: html_url, files: [{ path: filename, status, additions, deletions }] }`. Nothing merges, comments or reviews.

## Rate limits

GitHub documents 5,000 requests per hour for a personal access token, and a secondary limit of 900 points per minute per REST endpoint (most GET requests cost 1 point). Responses carry `x-ratelimit-remaining`, `x-ratelimit-reset` (UTC epoch seconds) and, on a secondary limit, `retry-after` (seconds).

Docs: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api

At a limit (403 or 429), stop the operation and report it. Read `retry-after` when present; otherwise, when `x-ratelimit-remaining` is 0, report the `x-ratelimit-reset` time.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). A 403 with `x-ratelimit-remaining` of 0 is a rate limit, not an auth failure.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one. GitHub answers 404 for a missing path, ref, repo or pull request, and for a private repo the token cannot see.
- **422 on compare:** a ref could not be resolved; return the response's `message` as the detail.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns file text, directory listings, changed-file lists with patches, and pull request metadata. It never copies a pull request's comments or review text, commit author emails, or a file's content into a log or memory beyond what the calling skill's deliverable needs.
