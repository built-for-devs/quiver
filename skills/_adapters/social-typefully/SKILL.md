---
name: social-typefully
description: "Adapter: Typefully for the social interface. Load when an Artemis skill needs social and the workspace's integrations config names Typefully. Not for direct use."
metadata:
  artemis-adapter-category: "social"
  artemis-adapter-tool: "typefully"
  artemis-adapter-operations: "schedule, post"
  artemis-adapter-connector: "Typefully API v2, https://api.typefully.com/v2"
---

# Typefully adapter for social

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `social` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `schedule` | `account_id`, `text`, `media_urls` (optional), `scheduled_at` | `{ post_id, status, scheduled_at, url }` |
| `post` | `account_id`, `text`, `media_urls` (optional), `reply_to` (post id, optional) | `{ post_id, status, url }` |

An operation the tool's API cannot do stays in the table and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.social.typefully`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Typefully is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `accounts` | Map of interface `account_id` to `{ social_set_id, platform }`, where `social_set_id` is the Typefully social set id and `platform` is `x` or `linkedin` | `schedule`, `post` |

## Calls

### Auth

Every call sends `Authorization: Bearer $TYPEFULLY_API_KEY`. The key is a v2 key created in Typefully settings and inherits its creator's permissions; keys from the first API version do not work with v2. Creating a draft needs WRITE permission; scheduling or publishing needs PUBLISH permission. Typefully lists social sets at `GET https://api.typefully.com/v2/social-sets`, which `/artemis:onboarding` uses to fill `accounts`.

Docs: https://typefully.com/docs/api

### Media upload (shared by both operations)

When `media_urls` is set, upload each file to the social set first. Allowed extensions: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.mp4`, `.mov`, `.pdf`.

1. `POST https://api.typefully.com/v2/social-sets/<social_set_id>/media/upload` with JSON `file_name` (required) and `alt_text` (optional). The response has `media_id` and `upload_url`.
2. Download the file from the URL and `PUT` the raw bytes to `upload_url` within one hour, with no extra headers (extra headers cause `403 SignatureDoesNotMatch`).
3. `GET https://api.typefully.com/v2/social-sets/<social_set_id>/media/<media_id>` and continue when `status` is `ready`; stop and report when it is `failed`.

Docs: https://typefully.com/docs/api

### schedule

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

`POST https://api.typefully.com/v2/social-sets/<social_set_id>/drafts`.

1. Resolve `account_id` to `social_set_id` and `platform` through `accounts`.
2. Upload media if `media_urls` is set (section above).
3. Body: `platforms` `{ "<platform>": { "enabled": true, "posts": [ { "text": "<text>", "media_ids": ["<media_id>"] } ] } }` and `publish_at` set to `scheduled_at`. `publish_at` takes an ISO 8601 datetime with timezone; the interface's UTC timestamp qualifies. Omit `media_ids` when there is no media.
4. The `201` response has `id`, `status`, `scheduled_date`, `private_url` and, once published, per-platform urls. Return `post_id` as `id`, `status` as the response `status` (one of `draft`, `scheduled`, `published`, `publishing`, `error`, `planned`), `scheduled_at` as `scheduled_date` and `url` as `private_url`.

Docs: https://typefully.com/docs/api

### post

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

1. Same as `schedule` steps 1 to 3, with `publish_at` set to `"now"` and no `scheduled_at`.
2. Publishing with `"now"` is asynchronous. The `201` response has `publish_state` `in_progress` and `status` `draft`. Poll `GET https://api.typefully.com/v2/social-sets/<social_set_id>/drafts/<id>` and stop when `publish_state` is `finished`. `finished` means the job is done, not that it succeeded: read `status` and the platform url (`x_published_url` or `linkedin_published_url`).
3. Return `post_id` as `id`, `status` as the final `status`, and `url` as the platform published url, or `private_url` when the platform url is empty.

`reply_to` is set: not supported by Typefully's API. The documented create-draft request has no field that replies to an existing post; the only documented relation to another post is `engagement_kind` `quote`, which quotes and does not reply. Return `{ "error": "unsupported", "detail": "Typefully's create-draft request has no reply-to field." }`.

Docs: https://typefully.com/docs/api

## Rate limits

Typefully limits requests per user and per social set and returns `429 Too Many Requests` at the limit. Responses carry `X-RateLimit-User-Limit`, `X-RateLimit-User-Remaining`, `X-RateLimit-User-Reset`, and for the social set `X-RateLimit-SocialSet-Limit`, `X-RateLimit-SocialSet-Remaining`, `X-RateLimit-SocialSet-Reset` and `X-RateLimit-SocialSet-Resource`. The page documents no numeric limit. At the limit, stop, report the exhausted scope and read the matching `Reset` header. A social set also has a `publishing_quota` (`used`, `remaining`, `resets_at`) shown by `GET /v2/social-sets/<id>/`.

Docs: https://typefully.com/docs/api

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **403 without PUBLISH permission:** the key can create drafts but cannot schedule or publish; report that the key needs PUBLISH permission.
- **Draft `status` `error`:** report it with the platform url fields, which are empty.

Docs: https://typefully.com/docs/api

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns draft ids, status, the scheduled time and urls. It never copies post text back out of the API, media bytes, the API key or the `scratchpad_text` and `share_url` fields.
