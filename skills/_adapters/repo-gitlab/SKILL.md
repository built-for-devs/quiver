---
name: repo-gitlab
description: "Adapter: GitLab for the repo interface. Load when an Artemis skill needs repo and the workspace's integrations config names GitLab. Not for direct use."
metadata:
  artemis-adapter-category: "repo"
  artemis-adapter-tool: "gitlab"
  artemis-adapter-operations: "read, diff, pr"
  artemis-adapter-connector: "GitLab REST API v4, https://gitlab.com/api/v4"
---

# GitLab adapter for repo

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

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.repo.gitlab`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "GitLab is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `api_base_url` | The REST base URL: `https://gitlab.com/api/v4` for GitLab.com, the instance's `/api/v4` URL when self-managed. | every call |

`repo` is the numeric project id or the namespaced path such as `acme-dev/acme-site`. In a URL the adapter encodes the path with `/` as `%2F`, and does the same for file paths and branch names. `number` is the merge request's project-internal `iid`, not its global id. Repo operations are read only: this adapter makes no write call.

## Calls

### Auth

Send `PRIVATE-TOKEN: $GITLAB_TOKEN` on every call. `Authorization: Bearer $GITLAB_TOKEN` is the documented alternative. A personal or project access token with the `read_api` scope is enough for these GET calls.

Docs: https://docs.gitlab.com/api/rest/authentication/

### read

First try a file: `GET /projects/{id}/repository/files/{file_path}`. Required: `id`, `file_path` (URL-encoded full path), `ref` (a branch, tag or commit; the adapter sends `HEAD` when the caller passes none, which is the default branch). Response fields: `file_name`, `file_path`, `size`, `encoding`, `content` (Base64), `content_sha256`, `ref`, `blob_id`, `commit_id`, `last_commit_id`.

Return `{ path: file_path, ref, type: "file", sha: blob_id, content: <decoded text>, entries: [] }`. `ref` is the value that was sent.

A file call that answers 404 may mean the path is a directory. Then list it: `GET /projects/{id}/repository/tree` with `path`, `ref` and `per_page=100`. Each tree object has `id`, `name`, `type` (`tree` or `blob`), `path` and `mode`. Return `{ path, ref, type: "dir", sha: "", content: "", entries: [{ name, path, type }] }` with `tree` mapped to `dir` and `blob` to `file`. An empty tree list for a path that also returned 404 as a file is not found.

Blobs over 10 MB are limited to 5 requests per minute. For non-UTF-8 text the returned `content` is converted to UTF-8, so `size` and `content_sha256` may not match the raw blob.

Pagination: offset-based. `per_page` defaults to 20 with a maximum of 100; follow the `x-next-page` header while it has a value.

Docs: https://docs.gitlab.com/api/repository_files/ and https://docs.gitlab.com/api/repositories/

### diff

`GET /projects/{id}/repository/compare`. Required: `from` (`base`) and `to` (`head`), commit SHAs or branch names, URL-encoded. Optional: `straight` (default false, which compares against the merge base), `unidiff` (default false). The adapter sends neither.

Response: `commit`, `commits`, `diffs`, `compare_timeout`, `compare_same_ref`, `web_url`. Each entry of `diffs` has `old_path`, `new_path`, `diff`, `new_file`, `renamed_file`, `deleted_file`.

Return `{ url: web_url, files: a list of file entries }` with, per entry: `path` from `new_path` (the `old_path` when `deleted_file` is true), `patch` from `diff`, and `status` mapped as `new_file` to `added`, `deleted_file` to `removed`, `renamed_file` to `renamed`, else `modified`. GitLab returns no line counts, so the adapter counts them from `diff`: `additions` is the number of lines starting with `+`, `deletions` the number starting with `-`. When `compare_timeout` is true, GitLab documents that `diffs` might be incomplete: report that to the caller with the result.

Docs: https://docs.gitlab.com/api/repositories/

### pr

Two calls. GitLab calls this object a merge request; the interface name `pr` covers both.

1. `GET /projects/{id}/merge_requests/{merge_request_iid}`. Fields read: `iid`, `title`, `state`, `author.username`, `source_branch`, `target_branch`, `description`, `web_url`, `merged_at`.

   Docs: https://docs.gitlab.com/api/merge_requests/

2. `GET /projects/{id}/merge_requests/{merge_request_iid}/diffs`. Optional query: `page` (default 1), `per_page` (default 20; the adapter sends 100), `unidiff` (default false). Each entry has `old_path`, `new_path`, `a_mode`, `b_mode`, `diff`, `new_file`, `renamed_file`, `deleted_file`, `collapsed`, `too_large`, `generated_file`. Follow `x-next-page` while it has a value. The vendor documents the `/changes` endpoint as deprecated, use `/diffs`, so the adapter does not call it. Results follow GitLab's merge request diff limits, so an oversized merge request returns limited results.

   Docs: https://docs.gitlab.com/api/merge_requests/

Return `{ number: iid, title, state, merged, author: author.username, base: target_branch, head: source_branch, body: description or "", url: web_url, files: a list of file entries }`. `merged` is true when `merged_at` is not null. `state` is `open` when GitLab's `state` is `opened` and `closed` for any other value. Per file entry: `path`, `status` and counts derived from `diff` exactly as in `diff` above. When an entry has `too_large` or `collapsed` set to true, its `diff` is not the full patch: return `null` for `additions` and `deletions` of that file. Nothing merges, comments or approves.

## Rate limits

GitLab documents 2,000 requests per minute for authenticated API traffic per user on GitLab.com. On a 429 the response carries `Retry-After` (seconds before the quota resets) and `RateLimit-ResetTime`; other responses carry `RateLimit-Limit` and `RateLimit-Remaining`. A self-managed instance sets its own limits in the Admin area.

Docs: https://docs.gitlab.com/user/gitlab_com/rate_limits/

At the limit, stop the operation and report it with the `Retry-After` value.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one. GitLab answers 404 for a missing project, ref, path or merge request, and also when the path was not URL-encoded as the API requires.
- **414:** the URL was too long; the adapter does not retry.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns file text, directory listings, changed-file lists with patches, and merge request metadata. It never copies a merge request's discussion or approval details, commit author emails, or a file's content into a log or memory beyond what the calling skill's deliverable needs.
