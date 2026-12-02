---
name: community-slack
description: "Adapter: Slack for the community interface. Load when an Artemis skill needs community and the workspace's integrations config names slack. Not for direct use."
metadata:
  artemis-adapter-category: "community"
  artemis-adapter-tool: "slack"
  artemis-adapter-operations: "read_channels, unanswered_threads, members_active"
  artemis-adapter-connector: "Slack Web API, https://slack.com/api, bot token (a community Slack workspace, not the Claude Slack MCP)"
---

# Slack adapter for community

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

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.community.slack`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Slack is connected but not mapped. Run `/artemis:onboarding` to map its fields."

This adapter reads a community Slack workspace through the Slack Web API with a bot token. It does not use the Claude Slack MCP.

| Config key | Holds | Used by |
|---|---|---|
| `default_channels` | Slack channel ids (for example `C024BE91L`) used when `channels` is omitted | all operations |
| `default_limit` | Default for `limit`, else 50 | `read_channels`, `members_active` |

## Calls

### Auth

Send `Authorization: Bearer $SLACK_BOT_TOKEN` on every request, where the value is the app's bot token (`xoxb-`). Slack methods answer HTTP 200 with `ok: true` or `ok: false` and an `error` string; always check `ok`. Base URL: `https://slack.com/api`. The token comes from the host's environment, never from the config.

The app needs the scopes `channels:history` and `channels:read` for public channels, `groups:history` and `groups:read` for private channels it was added to, and `users:read` for names. The bot must be a member of a channel it reads (`not_in_channel` otherwise).

Docs: https://docs.slack.dev/apis/web-api and https://docs.slack.dev/reference/methods/conversations.history

Slack timestamps (`ts`) are Unix times in seconds with a fractional part. Convert to ISO 8601 UTC for every `created_at`, and send `since` as a Unix time in `oldest`.

### `read_channels`

1. For each channel id, `GET /conversations.info?channel={id}`. Use `channel.name` as `name`.
   Docs: https://docs.slack.dev/reference/methods/conversations.info
2. `GET /conversations.history?channel={id}&oldest={since as Unix time}&limit={n}`. Required: `channel`. Optional: `oldest`, `latest`, `limit` (default 100, maximum 999, Slack recommends no more than 200), `cursor`, `inclusive`. Page with `cursor` set to `response_metadata.next_cursor` while `has_more` is true and fewer than the interface `limit` messages are collected.
   Docs: https://docs.slack.dev/reference/methods/conversations.history
3. Map each message: `id` = `ts`; `thread_id` = `thread_ts` when present, else `ts`; `author_id` = `user`; `text` = `text`; `created_at` = `ts` as ISO 8601; `reply_count` = `reply_count` when present, else 0. Skip messages with `subtype` `channel_join` or `bot_message`. Slack documents `thread_ts` and `reply_count` on a thread's parent message.
   Docs: https://docs.slack.dev/messaging/retrieving-messages
4. `author_name`: `GET /users.info?user={id}`, cached per run; use `user.profile.display_name` when it is not empty, else `user.real_name`, else `user.name`. Requires `users:read`. Never request or copy the `email` field.
   Docs: https://docs.slack.dev/reference/methods/users.info
5. `url`: `GET /chat.getPermalink?channel={id}&message_ts={ts}` and use `permalink`.
   Docs: https://docs.slack.dev/reference/methods/chat.getPermalink

Pagination: `cursor` and `response_metadata.next_cursor`.

### `unanswered_threads`

1. Run `conversations.history` as in `read_channels` with `oldest` set to `since`. Keep top-level messages, meaning no `thread_ts` or `thread_ts` equal to `ts`, whose `reply_count` is absent or 0 and whose `ts` is at least `min_age_hours` before the call. Skip `subtype` `channel_join` and `bot_message`. A parent message keeps its `thread_ts` even if every reply was deleted, so the check is on `reply_count`.
   Docs: https://docs.slack.dev/messaging/retrieving-messages
2. Map each message: `id` = `ts`; `channel_id` = the channel id; `title` = the first line of `text`, cut at 120 characters; `author_id` = `user`; `author_name` and `url` as in `read_channels`; `created_at` = `ts` as ISO 8601; `last_activity_at` = the same value, because a message with no replies has no other activity.

Pagination: `cursor` as in `read_channels`.

### `members_active`

The adapter runs the `read_channels` calls for the requested channels and `since`. For each returned parent message with `reply_count` above 0 it also calls `GET /conversations.replies?channel={id}&ts={thread_ts}&oldest={since}` (required `channel` and `ts`; optional `oldest`, `latest`, `inclusive`, `limit`, `cursor`), paging with `response_metadata.next_cursor` while `has_more` is true. It then groups all messages by `user`. For each user: `id` = `user`; `handle` = `user.name` from the `users.info` response; `message_count` = the number of messages; `last_active_at` = the latest `ts` as ISO 8601. Sort by `message_count` descending and return the first `limit` members.

Docs: https://docs.slack.dev/reference/methods/conversations.replies and https://docs.slack.dev/reference/methods/users.info

## Rate limits

Slack rate limits are per method, per workspace, per minute: Tier 1 is 1+, Tier 2 is 20+, Tier 3 is 50+, Tier 4 is 100+. `conversations.history`, `conversations.replies` and `conversations.info` are Tier 3, `users.info` is Tier 4, `chat.getPermalink` is Tier 5 (hundreds per minute). A rejected request returns HTTP 429 with a `Retry-After` header holding the seconds to wait.

Slack documents a lower limit for `conversations.history` and `conversations.replies` on commercially distributed apps that are not approved for the Slack Marketplace: 1 request per minute and at most 15 objects per request, for apps created after May 29, 2025 and for new installations of existing apps. Marketplace apps and internal customer-built apps keep the Tier 3 limit. Under that limit a call returns at most 15 objects, and the adapter reports that the workspace's app is limited.

At the limit the adapter stops the current operation, reads `Retry-After`, reports it and returns what it has read so far.

Docs: https://docs.slack.dev/apis/web-api/rate-limits and https://docs.slack.dev/changelog/2025/05/29/rate-limit-changes-for-non-marketplace-apps

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Slack reports these as `ok: false` with `invalid_auth`, `not_authed`, `token_expired`, `token_revoked`, `account_inactive`, `no_permission`, `access_denied` or `missing_scope`; `missing_scope` names the scope to add.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Slack gives `Retry-After`; the error string is `ratelimited`.
- **Not found:** return an empty result, never a guessed one. Slack reports `channel_not_found`, `user_not_found` and `message_not_found`. `not_in_channel` means the bot has not joined the channel; name the channel in the report.

Docs: https://docs.slack.dev/reference/methods/conversations.history

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns message text, user ids, display names, handles, counts, timestamps and permalinks. It never copies member email addresses, profile photos, files, direct messages or the bot token.
