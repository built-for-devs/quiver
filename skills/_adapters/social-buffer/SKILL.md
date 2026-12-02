---
name: social-buffer
description: "Adapter: Buffer for the social interface. Load when an Artemis skill needs social and the workspace's integrations config names Buffer. Not for direct use."
metadata:
  artemis-adapter-category: "social"
  artemis-adapter-tool: "buffer"
  artemis-adapter-operations: "schedule, post"
  artemis-adapter-connector: "Buffer GraphQL API, https://api.buffer.com"
---

# Buffer adapter for social

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `social` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `schedule` | `account_id`, `text`, `media_urls` (optional), `scheduled_at` | `{ post_id, status, scheduled_at, url }` |
| `post` | `account_id`, `text`, `media_urls` (optional), `reply_to` (post id, optional) | `{ post_id, status, url }` |

An operation the tool's API cannot do stays in the table and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.social.buffer`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Buffer is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `accounts` | Map of interface `account_id` to the Buffer channel id (`channelId`) | `schedule`, `post` |
| `scheduling_type` | `automatic` (Buffer publishes) or `notification` (Buffer reminds a person to publish by hand); some channels accept only one | `schedule`, `post` |

## Calls

### Auth

Every call is `POST https://api.buffer.com` with `Content-Type: application/json`, a JSON body `{ "query": "<GraphQL document>" }` and the header `Authorization: Bearer $BUFFER_API_KEY`. Create the key at https://publish.buffer.com/settings/api. A missing or invalid key returns `401 Unauthorized`.

Docs: https://developers.buffer.com/guides/authentication.md

### schedule

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

Mutation `createPost` with `mode: customScheduled`.

1. Resolve `account_id` to `channelId` through `accounts`; read `scheduling_type`.
2. Input fields: `text`, `channelId`, `schedulingType`, `mode: customScheduled`, `dueAt` (the interface `scheduled_at`, ISO 8601 UTC) and `assets` when `media_urls` is set.
3. `assets` is an ordered list; each entry has exactly one of `image`, `video` or `document`, each `{ url: "<media url>" }`. Choose the key from the file's content type. Buffer has no upload endpoint: each URL must be public, direct, `https` and stay reachable through the moment the post publishes; a thumbnail or media URL that cannot be fetched fails the whole mutation.
4. Select `... on PostActionSuccess { post { id status dueAt externalLink } }` and `... on MutationError { message }`. Return `post_id` as `post.id`, `status` as `post.status` (one of `draft`, `error`, `needs_approval`, `scheduled`, `sending`, `sent`), `scheduled_at` as `post.dueAt` and `url` as `post.externalLink`, or `null` when it is empty.
5. A `MutationError` or `InvalidInputError` (returned when the channel does not support the `schedulingType`) means no post was created; return its `message` as the error.

Docs: https://developers.buffer.com/guides/posts-and-scheduling.md
Docs (media input): https://developers.buffer.com/examples/create-image-post.md
Docs (media hosting): https://developers.buffer.com/guides/hosting-media.md
Docs (fields): https://developers.buffer.com/reference.md

### post

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

Mutation `createPost` with `mode: shareNow`, no `dueAt`, and the same `channelId`, `schedulingType`, `assets` and selection set as `schedule`. `shareNow` is a value of the `ShareMode` enum in the reference; the docs give no description of it. Return `post_id` as `post.id`, `status` as `post.status` and `url` as `post.externalLink`, or `null` when the post has not been sent.

`reply_to` is set: not supported by Buffer's API. `CreatePostInput` has no field that replies to an existing post. Return `{ "error": "unsupported", "detail": "Buffer's createPost input has no reply-to field." }`.

Docs: https://developers.buffer.com/reference.md

## Rate limits

Limits are shared by every API key and MCP connection on the plan, in three windows.

| Plan | 15 minutes | 24 hours | 30 days |
|---|---|---|---|
| Free | 150 | 600 | 1,000 per channel, up to 3,000 |
| Essentials | 450 | 1,800 | 3,000 per channel, up to 30,000 |
| Team | 1,500 | 6,000 | 10,000 per channel, up to 100,000 |

Every authenticated response carries `RateLimit` (`r` remaining, `t` seconds to reset) and `RateLimit-Policy` (`q` quota, `w` window in seconds, `pk` partition key). At the limit Buffer returns `429` with `extensions.code` `RATE_LIMIT_EXCEEDED` and `extensions.window` naming the window, plus a `Retry-After` header in seconds. Stop, report the window and `Retry-After`. A `429` does not consume quota.

Docs: https://developers.buffer.com/guides/api-limits.md

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **`MutationError`:** the union member carries `message`; report it as given.
- **`InvalidInputError`:** the channel does not support the `schedulingType`; report it and the configured `scheduling_type`.
- **Media fetch failure:** the whole mutation fails when a media URL cannot be fetched; report which URL.

Docs: https://developers.buffer.com/guides/posts-and-scheduling.md

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns post ids, status, the due time and the post url. It never copies post text or asset lists back out of the API, and never copies the API key.
