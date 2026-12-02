---
name: social-x
description: "Adapter: X for the social interface. Load when an Artemis skill needs social and the workspace's integrations config names X. Not for direct use."
metadata:
  artemis-adapter-category: "social"
  artemis-adapter-tool: "x"
  artemis-adapter-operations: "schedule, post"
  artemis-adapter-connector: "X API v2, https://api.x.com (POST /2/tweets, /2/media/upload)"
---

# X adapter for social

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `social` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `schedule` | `account_id`, `text`, `media_urls` (optional), `scheduled_at` | `{ post_id, status, scheduled_at, url }` |
| `post` | `account_id`, `text`, `media_urls` (optional), `reply_to` (post id, optional) | `{ post_id, status, url }` |

An operation the tool's API cannot do stays in the table and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.social.x`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "X is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `accounts` | Map of interface `account_id` to the name of the environment variable that holds that account's OAuth 2.0 user access token (the name only, never the token) | `post` |

## Calls

### Auth

Every call sends `Authorization: Bearer $X_ACCESS_TOKEN`, an OAuth 2.0 user-context access token with the scopes `tweet.read`, `tweet.write` and `users.read`. The token identifies the posting account, so `account_id` selects which token the adapter reads from the environment. The variable name comes from the `accounts` config key; `$X_ACCESS_TOKEN` is the example name.

Docs: https://docs.x.com/x-api/posts/creation-of-a-post

### schedule

Not supported by X's API: the Create Post endpoint documents no field for a publish time and creates the post immediately. Return `{ "error": "unsupported", "detail": "X's Create Post endpoint has no scheduled publish time; it publishes immediately." }`.

Docs: https://docs.x.com/x-api/posts/creation-of-a-post

### post

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

`POST https://api.x.com/2/tweets` with a JSON body.

1. Resolve the token for `account_id` from `accounts`.
2. If `media_urls` is set, upload each file first (up to 4 photos, or 1 animated GIF, or 1 video per post). For each URL, download the bytes, then use the chunked upload:
   1. `POST https://api.x.com/2/media/upload/initialize` with JSON `media_type` (for example `image/png`), `total_bytes` and `media_category` (`tweet_image`, `tweet_gif` or `tweet_video`). The response `data.id` is the media id.
   2. `POST https://api.x.com/2/media/upload/<id>/append` as a form with `segment_index` (starting at 0) and `media` (the chunk). Each chunk is 5 MB or less; the server maximum is 8 MB.
   3. `POST https://api.x.com/2/media/upload/<id>/finalize`. When `data.processing_info` is present, poll `GET https://api.x.com/2/media/upload?command=STATUS&media_id=<id>` and stop when `processing_info.state` is `succeeded` (or report `failed`). Wait `check_after_secs` between polls.
   4. Size limits by category: `tweet_image` 5 MB, `tweet_gif` 15 MB, `tweet_video` 20 minutes and 8 GB (125 minutes and 16 GB for Premium or verified accounts).
3. Body fields: `text` (the interface `text`; 280 characters unless the account has X Premium; optional when media is attached), `media` `{ "media_ids": ["<id>"] }` when media was uploaded, and `reply` `{ "in_reply_to_tweet_id": "<reply_to>" }` when `reply_to` is set.
4. A `201` response has `data.id` and `data.text`. Return `post_id` as `data.id`, `status` as `published` and `url` as `https://x.com/i/status/<data.id>`.

A video longer than the posting account's allowed duration returns `403` when its media id is attached to the post.

Docs: https://docs.x.com/x-api/posts/creation-of-a-post
Docs (media): https://docs.x.com/x-api/media/quickstart/media-upload-chunked

## Rate limits

`POST /2/tweets`: 100 requests per 15 minutes per user (OAuth 2.0 user token) and 10,000 per 24 hours per app. Responses carry `x-rate-limit-limit`, `x-rate-limit-remaining` and `x-rate-limit-reset` (a Unix timestamp for the window reset). At the limit X returns `429` with error code 88: stop, report the limit and the reset time from `x-rate-limit-reset`.

Docs: https://docs.x.com/x-api/fundamentals/rate-limits

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **Error body:** X returns either an `Error` object (`code`, `message`) or a `Problem` object (`type`, `title`, `detail`). Report `title` or `message` and `detail`.
- **403 on a post with video:** the video exceeds the account's allowed duration; report that.

Docs: https://docs.x.com/x-api/posts/creation-of-a-post

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns post ids, status and the post url. It never copies post text back out of the API, media bytes or access tokens.
