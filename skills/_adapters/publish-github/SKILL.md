---
name: publish-github
description: "Adapter: GitHub for the publish interface. Load when an Artemis skill needs publish and the workspace's integrations config names GitHub. Not for direct use."
metadata:
  artemis-adapter-category: "publish"
  artemis-adapter-tool: "github"
  artemis-adapter-operations: "open_pr_to_repo_path, create_cms_entry"
  artemis-adapter-connector: "GitHub REST API, https://api.github.com"
---

# GitHub adapter for publish

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `publish` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `open_pr_to_repo_path` | `repo`, `base_branch`, `branch`, `path`, `content`, `title`, `body`, `draft` (boolean) | `{ pr_number, url, branch }` |
| `create_cms_entry` | `collection`, `fields` (object with at least `title`, `slug`, `body`), `status` (draft or published) | `{ entry_id, url, status }` |

An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step and says what would unlock it.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.publish.github`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "GitHub is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `api_base_url` | The REST base URL. `https://api.github.com` for github.com; the enterprise host's API URL otherwise. | every call |
| `default_base_branch` | The branch a pull request targets when the caller passes no `base_branch`. | `open_pr_to_repo_path` |
| `content_path_template` | The repo path pattern for a content file, for example the blog folder plus the slug. The calling skill builds `path` from it. | `open_pr_to_repo_path` |

## Calls

### Auth

Send `Authorization: Bearer $GITHUB_TOKEN`, `Accept: application/vnd.github+json` and `X-GitHub-Api-Version: 2026-03-10` on every call. A classic token needs the `repo` scope; a fine-grained token needs read and write on repository contents and on pull requests.

Docs: https://docs.github.com/en/rest/git/refs#create-a-reference

### open_pr_to_repo_path

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

Four calls, run in order. The contents endpoint must run serially, never alongside another write to the same repo.

1. Read the base branch head: `GET /repos/{owner}/{repo}/git/ref/heads/{base_branch}`. `repo` is `owner/name`. The commit SHA is `object.sha`. A 404 means the base branch does not exist: stop.

   Docs: https://docs.github.com/en/rest/git/refs#get-a-reference

2. Create the branch: `POST /repos/{owner}/{repo}/git/refs` with body `{ "ref": "refs/heads/{branch}", "sha": "<object.sha from step 1>" }`. Both fields are required. Success is 201. A 422 means the branch already exists or the request was rejected: stop and return the error body. A repository with no branches cannot take a new ref.

   Docs: https://docs.github.com/en/rest/git/refs#create-a-reference

3. Commit the file: `PUT /repos/{owner}/{repo}/contents/{path}` with body `{ "message": "<title>", "content": "<content as Base64>", "branch": "<branch>" }`. `message` and `content` are required; `branch` selects the new branch. Do not send `sha`: that field is only for replacing an existing file, and this operation never replaces one. Success is 201. A 409 or 422 is returned as the error detail. Optional `committer` and `author` objects need both `name` and `email` or the call returns 422; the adapter omits them so the commit carries the token owner's identity. Modifying `.github/workflows` also needs the `workflow` scope.

   Docs: https://docs.github.com/en/rest/repos/contents#create-or-update-file-contents

4. Open the pull request: `POST /repos/{owner}/{repo}/pulls` with body `{ "title": "<title>", "head": "<branch>", "base": "<base_branch>", "body": "<body>", "draft": <draft> }`. `head` and `base` are required; `title` is required unless `issue` is sent. Success is 201. Return `{ pr_number: number, url: html_url, branch }`. A 403 or 422 is returned as the error detail.

   Docs: https://docs.github.com/en/rest/pulls/pulls#create-a-pull-request

If step 3 or 4 fails, the branch from step 2 stays in place. Name it in the error detail so the calling skill reports it. The adapter never merges, never force-pushes and never deletes a branch.

### create_cms_entry

Not supported by GitHub's API: GitHub has no CMS collection or entry resource; content reaches a repository only as files through `open_pr_to_repo_path`. Docs: https://docs.github.com/en/rest/repos/contents

Return `{ "error": "unsupported", "detail": "GitHub has no CMS entries; use open_pr_to_repo_path to commit the content as a file" }`.

## Rate limits

GitHub documents 5,000 requests per hour for a personal access token, and secondary limits of 80 content-generating requests per minute and 500 per hour, with 900 points per minute per REST endpoint (a write costs 5 points). Responses carry `x-ratelimit-remaining`, `x-ratelimit-reset` (UTC epoch seconds) and, on a secondary limit, `retry-after` (seconds).

Docs: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api

At a limit (403 or 429), stop the operation and report it. Read `retry-after` when present; otherwise, when `x-ratelimit-remaining` is 0, report the `x-ratelimit-reset` time. The four calls of `open_pr_to_repo_path` count as writes; a partial run leaves the branch from step 2 in place and the error detail names it.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). A 403 with `x-ratelimit-remaining` of 0 is a rate limit, not an auth failure.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **404 on the base branch or repo:** stop and say which of the two was not found.
- **409 or 422 on a write:** stop and return the response body's `message` as the error detail. 422 is also returned when GitHub treats the endpoint as spammed.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns the pull request number, its URL and the branch name. It never copies the file content, the token or commit author details into a log or memory.
