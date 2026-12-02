---
name: community-discourse
description: "Adapter: Discourse for the community interface. Load when an Artemis skill needs community and the workspace's integrations config names discourse. Not for direct use."
metadata:
  artemis-adapter-category: "community"
  artemis-adapter-tool: "discourse"
  artemis-adapter-operations: "read_channels, unanswered_threads, members_active"
  artemis-adapter-connector: "Discourse REST API, https://<base_url> from the workspace config, Api-Key and Api-Username headers"
---

# Discourse adapter for community

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `community` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it. An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step and says what would unlock it.

| Operation | Inputs | Returns |
|---|---|---|
| `read_channels` | `channels` (list of channel ids, optional, default from config), `since` (timestamp), `limit` (integer) | `{ channels: [{ id, name, messages: [{ id, thread_id, author_id, author_name, text, url, created_at, reply_count }] }] }` |
| `unanswered_threads` | `channels` (optional), `since`, `min_age_hours` (integer, default 24) | `{ threads: [{ id, channel_id, title, author_id, author_name, url, created_at, last_activity_at }] }` |
| `members_active` | `channels` (optional), `since`, `limit` | `{ members: [{ id, handle, message_count, last_active_at }] }` |

Return shapes are JSON objects. Timestamps are ISO 8601 UTC strings. `limit` defaults come from the config key `default_limit`, else 50.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.community.discourse`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Discourse is connected but not mapped. Run `/artemis:onboarding` to map its fields."

In this adapter a channel is a Discourse category, a message is a post and a thread is a topic.

| Config key | Holds | Used by |
|---|---|---|
| `base_url` | The forum's root URL, for example `https://forum.example.com`, with no trailing slash | all operations |
| `api_username` | The Discourse username sent in `Api-Username` | all operations |
| `default_channels` | Category ids used when `channels` is omitted | all operations |
| `default_limit` | Default for `limit`, else 50 | `read_channels`, `members_active` |

## Calls

### Auth

Send `Api-Key: $DISCOURSE_API_KEY` and `Api-Username: <api_username>` as HTTP headers on every request. Create the key in the forum's admin panel; the key comes from the host's environment, never from the config. Discourse no longer accepts credentials in the query string or body. Request `.json` endpoints, or send `Accept: application/json`.

Docs: https://docs.discourse.org/ and https://meta.discourse.org/t/discourse-rest-api-documentation/22706

### `read_channels`

1. For each category id, `GET {base_url}/c/{id}/show.json`. Use `category.name` as `name`.
   Docs: https://docs.discourse.org/ (Categories, "Show category")
2. `GET {base_url}/posts.json` returns the latest posts across all topics in the `latest_posts` array. Page with `before` set to the lowest post `id` of the previous page (`before` loads posts with an id lower than the value). Keep posts whose `category_id` is in `channels` and whose `created_at` is at or after `since`. Stop paging when a page contains a post older than `since`, or when each requested channel has `limit` posts.
   Docs: https://docs.discourse.org/ (Posts, "List latest posts across topics")
3. Map each post: `id` = `id`; `thread_id` = `topic_id`; `author_id` = `user_id`; `author_name` = `username`; `text` = `raw`; `created_at` = `created_at`; `reply_count` = `reply_count`; `url` = `{base_url}/p/{id}`. Discourse documents `/p/POST_ID` as a permanent link to a post.
   Docs: https://meta.discourse.org/p/1703790

Pagination: `before` as above.

### `unanswered_threads`

1. Page `GET {base_url}/posts.json` as in `read_channels` and keep the first post of each topic (`post_number` 1) whose `category_id` is in `channels`, whose `created_at` is at or after `since` and at least `min_age_hours` before the call.
   Docs: https://docs.discourse.org/ (Posts, "List latest posts across topics")
2. For each kept post, `GET {base_url}/t/{topic_id}.json`. The topic is unanswered when `posts_count` is 1. Use `last_posted_at` as `last_activity_at`. A reply by the author counts as a reply, because the check is on `posts_count`.
   Docs: https://docs.discourse.org/ (Topics, "Get a single topic")
3. Map each topic: `id` = `topic_id`; `channel_id` = `category_id`; `title` = `topic_title`; `author_id` = `user_id`; `author_name` = `username`; `created_at` = the post's `created_at`; `url` = `{base_url}/t/{topic_slug}/{topic_id}`. Discourse documents the topic link as `/t/<slug>/<topic id>`.
   Docs: https://meta.discourse.org/t/constructing-web-accessible-links-to-posts-and-topics-programmatically/238888

Pagination: `before` as above.

### `members_active`

The adapter runs the `read_channels` calls for the requested channels and `since`, then groups the returned posts by `user_id`. For each user: `id` = `user_id`; `handle` = `username`; `message_count` = the number of posts; `last_active_at` = the latest post `created_at`. Sort by `message_count` descending and return the first `limit` members.

Discourse also has `GET {base_url}/directory_items.json` (required `period` and `order`, optional `asc` and `page`) which returns `post_count`, `topic_count` and `likes_received` per user for the whole forum. It has no category filter and no `since`, so the adapter does not use it for this operation.

Docs: https://docs.discourse.org/ (Users, "Get a public list of users")

## Rate limits

Discourse documents three global limits that site admins can configure. The defaults on the settings page: 200 requests per minute and 50 requests per 10 seconds per IP address, and 60 requests per minute shared across all admin API keys. Discourse tells clients that receive a 429 to slow down. The pages checked do not name a reset header or a body field with a wait time.

At a 429 the adapter stops the current operation, reports that the forum throttled the request and returns what it has read so far.

Docs: https://meta.discourse.org/t/available-settings-for-global-rate-limits-and-throttling/78612 and https://meta.discourse.org/t/discourse-rest-api-documentation/22706

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Discourse documents no reset time.
- **Not found:** return an empty result, never a guessed one.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns post text, user ids, usernames, counts and timestamps. It never copies email addresses, private messages, avatars, IP addresses or the API key.
