---
name: community-discord
description: "Adapter: Discord for the community interface. Load when an Artemis skill needs community and the workspace's integrations config names discord. Not for direct use."
metadata:
  artemis-adapter-category: "community"
  artemis-adapter-tool: "discord"
  artemis-adapter-operations: "read_channels, unanswered_threads, members_active"
  artemis-adapter-connector: "Discord HTTP API v10, https://discord.com/api/v10, bot token"
---

# Discord adapter for community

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

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.community.discord`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Discord is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `guild_id` | The id of the Discord server (guild) to read | `unanswered_threads` |
| `default_channels` | Channel ids used when `channels` is omitted. For `unanswered_threads` these are the text or forum channels whose threads are checked | all operations |
| `default_limit` | Default for `limit`, else 50 | `read_channels`, `members_active` |
| `user_agent_url` | The URL put in the `User-Agent` header, in the form `DiscordBot (<url>, <version>)` | all operations |

## Calls

### Auth

Send `Authorization: Bot $DISCORD_BOT_TOKEN` and `User-Agent: DiscordBot (<user_agent_url>, 1.0)` on every request. The token is a bot token from the application's Bot page and comes from the host's environment, never from the config. Discord requires a valid `User-Agent` and may block requests without one with a Cloudflare error. Base URL: `https://discord.com/api/v10`. Ids are snowflakes returned as strings.

To read message text the application needs the `MESSAGE_CONTENT` privileged intent; without it Discord returns empty `content`. The bot needs `VIEW_CHANNEL` and `READ_MESSAGE_HISTORY` in each channel read.

Docs: https://docs.discord.com/developers/reference

Snowflake to time: `(snowflake >> 22) + 1420070400000` is milliseconds since the Unix epoch. Convert in that direction for every `created_at` that comes from an id.

### `read_channels`

1. For each channel id, `GET /channels/{channel.id}`. Use `name` as the channel `name`.
   Docs: https://docs.discord.com/developers/resources/channel
2. `GET /channels/{channel.id}/messages` with `limit` (1 to 100, the documented default is 50). Messages come back newest to oldest. To page, pass `before` set to the smallest message id returned (`around`, `before` and `after` are mutually exclusive). Stop when a message's snowflake time is earlier than `since`, when the number of messages reaches the interface `limit`, or when a page comes back empty.
   Docs: https://docs.discord.com/developers/resources/message
3. Map each message: `id` = `id`; `author_id` = `author.id`; `author_name` = `author.global_name`, else `author.username`; `text` = `content`; `created_at` = `timestamp`; `reply_count` = `thread.message_count` when the message carries a `thread` object, else 0; `thread_id` = `thread.id` when the message carries a `thread` object, else `null`. Skip messages with a `webhook_id` or `author.bot` set to true.
   Docs: https://docs.discord.com/developers/resources/message (message object), https://docs.discord.com/developers/resources/user (user object)
4. `url`: Discord's API reference does not define a message link format, so the adapter returns `url: null` for each message.

Pagination: `before` as above.

### `unanswered_threads`

1. `GET /guilds/{guild.id}/threads/active` with `guild_id` from config. The response is `{ threads, members }`; `threads` holds every active public and private thread in the guild as channel objects, ordered by `id` descending. Keep threads whose `parent_id` is in `channels` and whose creation time is at or after `since` and at least `min_age_hours` before the call. Creation time is `thread_metadata.create_timestamp` when present, else the snowflake time of the thread `id`.
   Docs: https://docs.discord.com/developers/resources/guild
2. A thread with `message_count` 0 is unanswered. `message_count` excludes the starter message and deleted messages. For a thread with `message_count` above 0, `GET /channels/{thread.id}/messages?limit=100` and treat it as unanswered when every message was written by the thread's `owner_id` or by a bot user.
   Docs: https://docs.discord.com/developers/resources/channel, https://docs.discord.com/developers/resources/message
3. Map each thread: `id` = `id`; `channel_id` = `parent_id`; `title` = `name`; `author_id` = `owner_id`; `author_name` = `author.global_name`, else `author.username` of a message written by `owner_id` in the thread when one was read, else `null`; `created_at` as in step 1; `last_activity_at` = the snowflake time of `last_message_id`, else `created_at`. Discord documents that `last_message_id` may not point to a valid message. `url` is `null` for the reason given under `read_channels`.
4. Archived threads are not returned by this call. `GET /channels/{channel.id}/threads/archived/public` (params `before` as an ISO 8601 timestamp and `limit`; response `{ threads, members, has_more }`) lists archived public threads for a text channel, and the adapter does not use it.

Pagination: none; the endpoint returns all active threads.

### `members_active`

Discord has no endpoint that returns per-channel activity counts. The adapter runs the `read_channels` calls for the requested channels and `since`, then groups the returned messages by `author.id`. For each author: `id` = `author.id`; `handle` = `author.username`; `message_count` = the number of messages; `last_active_at` = the latest message `timestamp`. Sort by `message_count` descending and return the first `limit` members.

Docs: https://docs.discord.com/developers/resources/message

## Rate limits

Discord documents 50 requests per second per bot across the API, plus per-route limits reported in the response headers `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`, `X-RateLimit-Reset-After` and `X-RateLimit-Bucket`. A 429 response has a JSON body with `message`, `retry_after` (seconds, float) and `global` (boolean), and carries a `Retry-After` header. Discord also bans clients that cause 10,000 invalid requests (401, 403 or 429) within 10 minutes.

At the limit the adapter stops the current operation, reports the `retry_after` value and returns what it has read so far.

Docs: https://docs.discord.com/developers/topics/rate-limits

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). A 403 on one channel also means the bot lacks `VIEW_CHANNEL` or `READ_MESSAGE_HISTORY` there; name the channel.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Discord gives `retry_after` and `Retry-After`.
- **Not found:** return an empty result, never a guessed one.
- **Error body:** Discord error bodies carry `code` and `message`; form errors add an `errors` object keyed by field. Report `code` and `message` in the stop message.
- **Empty `content`:** when every message in a channel has empty `text`, say the `MESSAGE_CONTENT` intent is not enabled for the application.

Docs: https://docs.discord.com/developers/reference

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns message text, author ids and display names, handles, counts and timestamps. It never copies attachments, embeds, avatars, member lists, direct messages or the bot token.
