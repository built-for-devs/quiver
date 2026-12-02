# Discourse example calls

Responses show the documented shape with invented values.

## read_channels

Reads a category's name, then the latest posts across the forum, and keeps the posts in the category. Set `DISCOURSE_API_KEY` in the environment; the username comes from the config key `api_username`.

```bash
curl -s "https://forum.example.com/c/12/show.json" \
  -H "Api-Key: $DISCOURSE_API_KEY" \
  -H "Api-Username: artemis-reader"

curl -s "https://forum.example.com/posts.json" \
  -H "Api-Key: $DISCOURSE_API_KEY" \
  -H "Api-Username: artemis-reader"
```

Category response:

```json
{
  "category": {
    "id": 12,
    "name": "Support",
    "slug": "support",
    "topic_count": 214,
    "post_count": 1380,
    "description_text": "Questions about using the product"
  }
}
```

Posts response:

```json
{
  "latest_posts": [
    {
      "id": 90412,
      "name": "Marta K",
      "username": "marta_k",
      "created_at": "2026-11-26T09:15:00.000Z",
      "cooked": "<p>Webhook retries stop after the third attempt. Is that expected?</p>",
      "raw": "Webhook retries stop after the third attempt. Is that expected?",
      "post_number": 1,
      "post_type": 1,
      "posts_count": 1,
      "reply_count": 0,
      "topic_id": 5531,
      "topic_slug": "webhook-retries-stop-after-the-third-attempt",
      "topic_title": "Webhook retries stop after the third attempt",
      "category_id": 12,
      "user_id": 301
    },
    {
      "id": 90377,
      "name": "Jonas",
      "username": "jonas_dev",
      "created_at": "2026-11-25T10:20:00.000Z",
      "cooked": "<p>Found it in the docs, thanks.</p>",
      "raw": "Found it in the docs, thanks.",
      "post_number": 3,
      "post_type": 1,
      "posts_count": 3,
      "reply_count": 0,
      "topic_id": 5498,
      "topic_slug": "rotating-an-api-key-without-downtime",
      "topic_title": "Rotating an API key without downtime",
      "category_id": 12,
      "user_id": 288
    },
    {
      "id": 90301,
      "name": "Priya",
      "username": "priya_s",
      "created_at": "2026-11-24T16:02:00.000Z",
      "cooked": "<p>Release notes for 4.2 are posted.</p>",
      "raw": "Release notes for 4.2 are posted.",
      "post_number": 1,
      "post_type": 1,
      "posts_count": 1,
      "reply_count": 2,
      "topic_id": 5480,
      "topic_slug": "release-4-2",
      "topic_title": "Release 4.2",
      "category_id": 7,
      "user_id": 15
    }
  ]
}
```

Interface return (the post in category 7 is dropped):

```json
{
  "channels": [
    {
      "id": "12",
      "name": "Support",
      "messages": [
        {
          "id": "90412",
          "thread_id": "5531",
          "author_id": "301",
          "author_name": "marta_k",
          "text": "Webhook retries stop after the third attempt. Is that expected?",
          "url": "https://forum.example.com/p/90412",
          "created_at": "2026-11-26T09:15:00Z",
          "reply_count": 0
        },
        {
          "id": "90377",
          "thread_id": "5498",
          "author_id": "288",
          "author_name": "jonas_dev",
          "text": "Found it in the docs, thanks.",
          "url": "https://forum.example.com/p/90377",
          "created_at": "2026-11-25T10:20:00Z",
          "reply_count": 0
        }
      ]
    }
  ]
}
```

## unanswered_threads

Finds first posts in the category from the latest-posts feed, then reads each topic to check `posts_count`.

```bash
curl -s "https://forum.example.com/t/5531.json" \
  -H "Api-Key: $DISCOURSE_API_KEY" \
  -H "Api-Username: artemis-reader"
```

Response:

```json
{
  "id": 5531,
  "title": "Webhook retries stop after the third attempt",
  "fancy_title": "Webhook retries stop after the third attempt",
  "slug": "webhook-retries-stop-after-the-third-attempt",
  "posts_count": 1,
  "reply_count": 0,
  "created_at": "2026-11-26T09:15:00.000Z",
  "last_posted_at": "2026-11-26T09:15:00.000Z",
  "category_id": 12,
  "user_id": 301,
  "closed": false,
  "archived": false,
  "post_stream": {
    "posts": [
      {
        "id": 90412,
        "name": "Marta K",
        "username": "marta_k",
        "created_at": "2026-11-26T09:15:00.000Z",
        "cooked": "<p>Webhook retries stop after the third attempt. Is that expected?</p>",
        "post_number": 1,
        "post_type": 1,
        "reply_count": 0,
        "topic_id": 5531,
        "topic_slug": "webhook-retries-stop-after-the-third-attempt",
        "user_id": 301
      }
    ]
  }
}
```

Interface return:

```json
{
  "threads": [
    {
      "id": "5531",
      "channel_id": "12",
      "title": "Webhook retries stop after the third attempt",
      "author_id": "301",
      "author_name": "marta_k",
      "url": "https://forum.example.com/t/webhook-retries-stop-after-the-third-attempt/5531",
      "created_at": "2026-11-26T09:15:00Z",
      "last_activity_at": "2026-11-26T09:15:00Z"
    }
  ]
}
```

## members_active

Groups the posts from the latest-posts feed by user and counts them.

```bash
curl -s "https://forum.example.com/posts.json?before=90500" \
  -H "Api-Key: $DISCOURSE_API_KEY" \
  -H "Api-Username: artemis-reader"
```

Response:

```json
{
  "latest_posts": [
    {
      "id": 90412,
      "username": "marta_k",
      "created_at": "2026-11-26T09:15:00.000Z",
      "raw": "Webhook retries stop after the third attempt. Is that expected?",
      "post_number": 1,
      "topic_id": 5531,
      "topic_slug": "webhook-retries-stop-after-the-third-attempt",
      "category_id": 12,
      "user_id": 301
    },
    {
      "id": 90377,
      "username": "jonas_dev",
      "created_at": "2026-11-25T10:20:00.000Z",
      "raw": "Found it in the docs, thanks.",
      "post_number": 3,
      "topic_id": 5498,
      "topic_slug": "rotating-an-api-key-without-downtime",
      "category_id": 12,
      "user_id": 288
    },
    {
      "id": 90340,
      "username": "jonas_dev",
      "created_at": "2026-11-25T09:48:00.000Z",
      "raw": "How do I rotate an API key without downtime?",
      "post_number": 1,
      "topic_id": 5498,
      "topic_slug": "rotating-an-api-key-without-downtime",
      "category_id": 12,
      "user_id": 288
    }
  ]
}
```

Interface return:

```json
{
  "members": [
    {
      "id": "288",
      "handle": "jonas_dev",
      "message_count": 2,
      "last_active_at": "2026-11-25T10:20:00Z"
    },
    {
      "id": "301",
      "handle": "marta_k",
      "message_count": 1,
      "last_active_at": "2026-11-26T09:15:00Z"
    }
  ]
}
```
