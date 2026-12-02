# Slack example calls

Responses show the documented shape with invented values.

## read_channels

Reads a channel's name, its messages since a Unix time, the author's name and each message's permalink. Set `SLACK_BOT_TOKEN` in the environment.

```bash
curl -s "https://slack.com/api/conversations.info?channel=C024BE91L" \
  -H "Authorization: Bearer $SLACK_BOT_TOKEN"

curl -s "https://slack.com/api/conversations.history?channel=C024BE91L&oldest=1763942400&limit=50" \
  -H "Authorization: Bearer $SLACK_BOT_TOKEN"

curl -s "https://slack.com/api/users.info?user=U024BE7LH" \
  -H "Authorization: Bearer $SLACK_BOT_TOKEN"

curl -s "https://slack.com/api/chat.getPermalink?channel=C024BE91L&message_ts=1764148500.000200" \
  -H "Authorization: Bearer $SLACK_BOT_TOKEN"
```

`conversations.info` response:

```json
{
  "ok": true,
  "channel": {
    "id": "C024BE91L",
    "name": "help",
    "is_channel": true,
    "is_private": false,
    "is_archived": false
  }
}
```

`conversations.history` response:

```json
{
  "ok": true,
  "messages": [
    {
      "type": "message",
      "user": "U024BE7LH",
      "text": "Webhook retries stop after the third attempt. Is that expected?",
      "ts": "1764148500.000200",
      "thread_ts": "1764148500.000200",
      "reply_count": 4,
      "latest_reply": "1764152100.000400"
    },
    {
      "type": "message",
      "subtype": "channel_join",
      "user": "U061F7AUR",
      "text": "<@U061F7AUR> has joined the channel",
      "ts": "1764060300.000100"
    },
    {
      "type": "message",
      "user": "U061F7AUR",
      "text": "How do I rotate an API key without downtime?",
      "ts": "1764060000.000100"
    }
  ],
  "has_more": false,
  "pin_count": 0
}
```

`users.info` response:

```json
{
  "ok": true,
  "user": {
    "id": "U024BE7LH",
    "name": "marta",
    "real_name": "Marta Kowalski",
    "is_bot": false,
    "profile": {
      "display_name": "Marta K"
    }
  }
}
```

`chat.getPermalink` response:

```json
{
  "ok": true,
  "channel": "C024BE91L",
  "permalink": "https://community-example.slack.com/archives/C024BE91L/p1764148500000200"
}
```

Interface return (the `channel_join` message is skipped, and the author name of the second message comes from its own `users.info` call):

```json
{
  "channels": [
    {
      "id": "C024BE91L",
      "name": "help",
      "messages": [
        {
          "id": "1764148500.000200",
          "thread_id": "1764148500.000200",
          "author_id": "U024BE7LH",
          "author_name": "Marta K",
          "text": "Webhook retries stop after the third attempt. Is that expected?",
          "url": "https://community-example.slack.com/archives/C024BE91L/p1764148500000200",
          "created_at": "2025-11-26T09:15:00Z",
          "reply_count": 4
        },
        {
          "id": "1764060000.000100",
          "thread_id": "1764060000.000100",
          "author_id": "U061F7AUR",
          "author_name": "Jonas",
          "text": "How do I rotate an API key without downtime?",
          "url": "https://community-example.slack.com/archives/C024BE91L/p1764060000000100",
          "created_at": "2025-11-25T08:40:00Z",
          "reply_count": 0
        }
      ]
    }
  ]
}
```

## unanswered_threads

Reads the channel history and keeps top-level messages with no replies that are older than `min_age_hours`.

```bash
curl -s "https://slack.com/api/conversations.history?channel=C024BE91L&oldest=1763942400&limit=100" \
  -H "Authorization: Bearer $SLACK_BOT_TOKEN"

curl -s "https://slack.com/api/chat.getPermalink?channel=C024BE91L&message_ts=1764060000.000100" \
  -H "Authorization: Bearer $SLACK_BOT_TOKEN"
```

`conversations.history` response:

```json
{
  "ok": true,
  "messages": [
    {
      "type": "message",
      "user": "U024BE7LH",
      "text": "Webhook retries stop after the third attempt. Is that expected?",
      "ts": "1764148500.000200",
      "thread_ts": "1764148500.000200",
      "reply_count": 4
    },
    {
      "type": "message",
      "user": "U061F7AUR",
      "text": "How do I rotate an API key without downtime?",
      "ts": "1764060000.000100"
    }
  ],
  "has_more": false
}
```

`chat.getPermalink` response:

```json
{
  "ok": true,
  "channel": "C024BE91L",
  "permalink": "https://community-example.slack.com/archives/C024BE91L/p1764060000000100"
}
```

Interface return (the first message has replies and is dropped):

```json
{
  "threads": [
    {
      "id": "1764060000.000100",
      "channel_id": "C024BE91L",
      "title": "How do I rotate an API key without downtime?",
      "author_id": "U061F7AUR",
      "author_name": "Jonas",
      "url": "https://community-example.slack.com/archives/C024BE91L/p1764060000000100",
      "created_at": "2025-11-25T08:40:00Z",
      "last_activity_at": "2025-11-25T08:40:00Z"
    }
  ]
}
```

## members_active

Reads the history, then the replies of each parent message that has replies, and counts messages per user.

```bash
curl -s "https://slack.com/api/conversations.replies?channel=C024BE91L&ts=1764148500.000200&oldest=1763942400" \
  -H "Authorization: Bearer $SLACK_BOT_TOKEN"
```

Response:

```json
{
  "ok": true,
  "messages": [
    {
      "type": "message",
      "user": "U024BE7LH",
      "text": "Webhook retries stop after the third attempt. Is that expected?",
      "ts": "1764148500.000200",
      "thread_ts": "1764148500.000200",
      "reply_count": 2
    },
    {
      "type": "message",
      "user": "U061F7AUR",
      "text": "Retries stop at three by default. You can raise the limit in the webhook settings.",
      "ts": "1764150000.000300",
      "thread_ts": "1764148500.000200"
    },
    {
      "type": "message",
      "user": "U024BE7LH",
      "text": "That fixed it, thanks.",
      "ts": "1764152100.000400",
      "thread_ts": "1764148500.000200"
    }
  ],
  "has_more": false
}
```

Interface return (the history call adds one more message from `U061F7AUR` at `1764060000.000100`, which gives that user a count of 2):

```json
{
  "members": [
    {
      "id": "U024BE7LH",
      "handle": "marta",
      "message_count": 2,
      "last_active_at": "2025-11-26T10:15:00Z"
    },
    {
      "id": "U061F7AUR",
      "handle": "jonas",
      "message_count": 2,
      "last_active_at": "2025-11-26T09:40:00Z"
    }
  ]
}
```
