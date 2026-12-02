# Discord example calls

Responses show the documented shape with invented values.

## read_channels

Reads a channel's name, then its latest messages, and maps them to the interface. Set `DISCORD_BOT_TOKEN` in the environment.

```bash
curl -s "https://discord.com/api/v10/channels/1180000000000000001" \
  -H "Authorization: Bot $DISCORD_BOT_TOKEN" \
  -H "User-Agent: DiscordBot (https://artemis.example.com, 1.0)"

curl -s "https://discord.com/api/v10/channels/1180000000000000001/messages?limit=50" \
  -H "Authorization: Bot $DISCORD_BOT_TOKEN" \
  -H "User-Agent: DiscordBot (https://artemis.example.com, 1.0)"
```

Channel response:

```json
{
  "id": "1180000000000000001",
  "type": 0,
  "guild_id": "1170000000000000001",
  "name": "help",
  "parent_id": "1170000000000000009",
  "last_message_id": "1575439722086400001"
}
```

Messages response:

```json
[
  {
    "id": "1575439722086400001",
    "channel_id": "1180000000000000001",
    "author": {
      "id": "1160000000000000007",
      "username": "marta_k",
      "global_name": "Marta K",
      "discriminator": "0",
      "bot": false
    },
    "content": "Webhook retries stop after the third attempt. Is that expected?",
    "timestamp": "2026-11-26T09:15:00.000000+00:00",
    "type": 0,
    "thread": {
      "id": "1575439722086400001",
      "type": 11,
      "name": "Webhook retries stop after the third attempt",
      "parent_id": "1180000000000000001",
      "owner_id": "1160000000000000007",
      "message_count": 4,
      "member_count": 3
    }
  },
  {
    "id": "1575089917132800001",
    "channel_id": "1180000000000000001",
    "author": {
      "id": "1160000000000000012",
      "username": "deploybot",
      "bot": true
    },
    "webhook_id": "1160000000000000099",
    "content": "Release 4.2 is live.",
    "timestamp": "2026-11-25T10:05:00.000000+00:00",
    "type": 0
  },
  {
    "id": "1575088658841600001",
    "channel_id": "1180000000000000001",
    "author": {
      "id": "1160000000000000005",
      "username": "jonas_dev",
      "global_name": null,
      "discriminator": "0"
    },
    "content": "How do I rotate an API key without downtime?",
    "timestamp": "2026-11-25T10:00:00.000000+00:00",
    "type": 0
  }
]
```

Interface return:

```json
{
  "channels": [
    {
      "id": "1180000000000000001",
      "name": "help",
      "messages": [
        {
          "id": "1575439722086400001",
          "thread_id": "1575439722086400001",
          "author_id": "1160000000000000007",
          "author_name": "Marta K",
          "text": "Webhook retries stop after the third attempt. Is that expected?",
          "url": null,
          "created_at": "2026-11-26T09:15:00Z",
          "reply_count": 4
        },
        {
          "id": "1575088658841600001",
          "thread_id": null,
          "author_id": "1160000000000000005",
          "author_name": "jonas_dev",
          "text": "How do I rotate an API key without downtime?",
          "url": null,
          "created_at": "2026-11-25T10:00:00Z",
          "reply_count": 0
        }
      ]
    }
  ]
}
```

## unanswered_threads

Lists the guild's active threads, keeps those under the requested channels with no replies from anyone but the author, and maps them.

```bash
curl -s "https://discord.com/api/v10/guilds/1170000000000000001/threads/active" \
  -H "Authorization: Bot $DISCORD_BOT_TOKEN" \
  -H "User-Agent: DiscordBot (https://artemis.example.com, 1.0)"
```

Response:

```json
{
  "threads": [
    {
      "id": "1574703621734400000",
      "type": 11,
      "guild_id": "1170000000000000001",
      "parent_id": "1180000000000000001",
      "owner_id": "1160000000000000005",
      "name": "Rotating an API key without downtime",
      "last_message_id": "1574703621734400000",
      "message_count": 0,
      "member_count": 1,
      "thread_metadata": {
        "archived": false,
        "auto_archive_duration": 1440,
        "archive_timestamp": "2026-11-24T08:30:00.000000+00:00",
        "locked": false,
        "create_timestamp": "2026-11-24T08:30:00.000000+00:00"
      }
    },
    {
      "id": "1575439722086400001",
      "type": 11,
      "guild_id": "1170000000000000001",
      "parent_id": "1180000000000000001",
      "owner_id": "1160000000000000007",
      "name": "Webhook retries stop after the third attempt",
      "last_message_id": "1575439722086400009",
      "message_count": 4,
      "member_count": 3,
      "thread_metadata": {
        "archived": false,
        "auto_archive_duration": 1440,
        "archive_timestamp": "2026-11-26T09:15:00.000000+00:00",
        "locked": false,
        "create_timestamp": "2026-11-26T09:15:00.000000+00:00"
      }
    }
  ],
  "members": []
}
```

Interface return, called on 2026-11-27 with `min_age_hours` 24 (the second thread has replies from other people, so the adapter drops it after reading its messages):

```json
{
  "threads": [
    {
      "id": "1574703621734400000",
      "channel_id": "1180000000000000001",
      "title": "Rotating an API key without downtime",
      "author_id": "1160000000000000005",
      "author_name": null,
      "url": null,
      "created_at": "2026-11-24T08:30:00Z",
      "last_activity_at": "2026-11-24T08:30:00Z"
    }
  ]
}
```

## members_active

Groups the messages from the `read_channels` call by author and counts them. Discord has no per-channel activity endpoint, so the call is the same messages request.

```bash
curl -s "https://discord.com/api/v10/channels/1180000000000000001/messages?limit=100" \
  -H "Authorization: Bot $DISCORD_BOT_TOKEN" \
  -H "User-Agent: DiscordBot (https://artemis.example.com, 1.0)"
```

Response:

```json
[
  {
    "id": "1575439722086400001",
    "channel_id": "1180000000000000001",
    "author": {
      "id": "1160000000000000007",
      "username": "marta_k",
      "global_name": "Marta K",
      "discriminator": "0"
    },
    "content": "Webhook retries stop after the third attempt. Is that expected?",
    "timestamp": "2026-11-26T09:15:00.000000+00:00",
    "type": 0
  },
  {
    "id": "1575088658841600001",
    "channel_id": "1180000000000000001",
    "author": {
      "id": "1160000000000000005",
      "username": "jonas_dev",
      "global_name": null,
      "discriminator": "0"
    },
    "content": "How do I rotate an API key without downtime?",
    "timestamp": "2026-11-25T10:00:00.000000+00:00",
    "type": 0
  },
  {
    "id": "1575088658841600002",
    "channel_id": "1180000000000000001",
    "author": {
      "id": "1160000000000000005",
      "username": "jonas_dev",
      "global_name": null,
      "discriminator": "0"
    },
    "content": "Found it in the docs, thanks.",
    "timestamp": "2026-11-25T10:20:00.000000+00:00",
    "type": 0
  }
]
```

Interface return:

```json
{
  "members": [
    {
      "id": "1160000000000000005",
      "handle": "jonas_dev",
      "message_count": 2,
      "last_active_at": "2026-11-25T10:20:00Z"
    },
    {
      "id": "1160000000000000007",
      "handle": "marta_k",
      "message_count": 1,
      "last_active_at": "2026-11-26T09:15:00Z"
    }
  ]
}
```
