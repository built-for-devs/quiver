# Example calls: MentionDrop

Responses are representative of the shape in https://www.mentiondrop.com/openapi/mentiondrop-v1.json. Values are illustrative. `$MENTIONDROP_API_KEY` holds a key starting `md_live_`.

## Resolve terms to keywords

```bash
curl -s "https://www.mentiondrop.com/api/v1/keywords" \
  -H "Authorization: Bearer $MENTIONDROP_API_KEY"
```

Response:

```json
{
  "keywords": [
    { "id": "2f7c1c6e-5d0a-4b7e-9a51-0c3f4a8d1e21", "keyword": "Hookwell", "role": "own_brand", "context": "webhook delivery tool", "is_active": true, "min_relevance": 40, "mention_count_30d": 12 },
    { "id": "8a1d3e90-6b42-4f0c-b1d7-5e2a9c7f3b04", "keyword": "Svix", "role": "competitor", "context": null, "is_active": true, "min_relevance": 40, "mention_count_30d": 31 },
    { "id": "c40b9e12-7a3d-4c58-8e66-1d9f2b5a7c33", "keyword": "webhook retries failing", "role": "industry", "context": null, "is_active": true, "min_relevance": 50, "mention_count_30d": 9 }
  ]
}
```

## get_mentions

Inputs: `terms: ["Hookwell"]`, `since: 2026-11-01T00:00:00Z`, `limit: 2`.

```bash
curl -s "https://www.mentiondrop.com/api/v1/mentions?keyword=2f7c1c6e-5d0a-4b7e-9a51-0c3f4a8d1e21&from=2026-11-01T00:00:00Z&limit=2&page=1" \
  -H "Authorization: Bearer $MENTIONDROP_API_KEY"
```

Vendor response:

```json
{
  "mentions": [
    {
      "id": "e1b2c3d4-0000-4a11-8b22-9c33d44e5f66",
      "url": "https://www.reddit.com/r/devops/comments/abc123/hookwell_replay_review/",
      "title": "Hookwell replay review",
      "summary": "A user says Hookwell's replay saved a failed delivery run and asks about pricing.",
      "sentiment": "positive",
      "relevance_score": 82,
      "suggested_action": "respond",
      "source": "reddit",
      "source_domain": "reddit.com",
      "matched_at": "2026-11-20T14:05:00Z",
      "keywords": { "id": "2f7c1c6e-5d0a-4b7e-9a51-0c3f4a8d1e21", "keyword": "Hookwell", "role": "own_brand" }
    }
  ],
  "pagination": { "page": 1, "limit": 2, "hasNext": false, "hasPrev": false },
  "redditLockedCount": 0
}
```

Interface return:

```json
{
  "items": [
    {
      "id": "e1b2c3d4-0000-4a11-8b22-9c33d44e5f66",
      "source": "reddit",
      "url": "https://www.reddit.com/r/devops/comments/abc123/hookwell_replay_review/",
      "author": null,
      "text": "A user says Hookwell's replay saved a failed delivery run and asks about pricing.",
      "posted_at": "2026-11-20T14:05:00Z",
      "matched_term": "Hookwell",
      "sentiment": "positive"
    }
  ]
}
```

## get_pain_signals

Inputs: `topics: ["webhook retries failing"]`, `since: 2026-11-01T00:00:00Z`, `limit: 1`.

```bash
curl -s "https://www.mentiondrop.com/api/v1/mentions?keyword=c40b9e12-7a3d-4c58-8e66-1d9f2b5a7c33&from=2026-11-01T00:00:00Z&limit=1&page=1" \
  -H "Authorization: Bearer $MENTIONDROP_API_KEY"
```

Vendor response:

```json
{
  "mentions": [
    {
      "id": "f2c3d4e5-1111-4b22-9c33-0d44e55f6a77",
      "url": "https://news.example.org/threads/9912",
      "title": "Our webhook retries keep failing after a deploy",
      "summary": "An engineer reports retries failing silently after a deploy and asks how others monitor delivery.",
      "sentiment": "negative",
      "relevance_score": 77,
      "suggested_action": "monitor",
      "source": "brave",
      "source_domain": "news.example.org",
      "matched_at": "2026-11-18T09:30:00Z",
      "keywords": { "id": "c40b9e12-7a3d-4c58-8e66-1d9f2b5a7c33", "keyword": "webhook retries failing", "role": "industry" }
    }
  ],
  "pagination": { "page": 1, "limit": 1, "hasNext": true, "hasPrev": false },
  "redditLockedCount": 0
}
```

Interface return:

```json
{
  "items": [
    {
      "id": "f2c3d4e5-1111-4b22-9c33-0d44e55f6a77",
      "source": "brave",
      "url": "https://news.example.org/threads/9912",
      "author": null,
      "text": "An engineer reports retries failing silently after a deploy and asks how others monitor delivery.",
      "posted_at": "2026-11-18T09:30:00Z",
      "matched_topic": "webhook retries failing"
    }
  ]
}
```

## get_competitor_signals

Inputs: `competitors: ["Svix"]`, `since: 2026-11-01T00:00:00Z`, `limit: 2`. Three calls, merged by mention id.

```bash
curl -s "https://www.mentiondrop.com/api/v1/mentions?keyword=8a1d3e90-6b42-4f0c-b1d7-5e2a9c7f3b04&from=2026-11-01T00:00:00Z&limit=2&page=1&content_type=job_posting" \
  -H "Authorization: Bearer $MENTIONDROP_API_KEY"
```

```bash
curl -s "https://www.mentiondrop.com/api/v1/mentions?keyword=8a1d3e90-6b42-4f0c-b1d7-5e2a9c7f3b04&from=2026-11-01T00:00:00Z&limit=2&page=1&sentiment=negative" \
  -H "Authorization: Bearer $MENTIONDROP_API_KEY"
```

```bash
curl -s "https://www.mentiondrop.com/api/v1/mentions?keyword=8a1d3e90-6b42-4f0c-b1d7-5e2a9c7f3b04&from=2026-11-01T00:00:00Z&limit=2&page=1" \
  -H "Authorization: Bearer $MENTIONDROP_API_KEY"
```

Vendor response from the first call (job postings only):

```json
{
  "mentions": [
    {
      "id": "a3d4e5f6-2222-4c33-8d44-1e55f66a7b88",
      "url": "https://jobs.example.com/senior-backend-webhooks",
      "title": "Senior Backend Engineer, Webhooks",
      "summary": "Svix lists a senior backend role on its webhooks platform team.",
      "sentiment": "neutral",
      "relevance_score": 61,
      "suggested_action": "monitor",
      "source": "serper",
      "source_domain": "jobs.example.com",
      "matched_at": "2026-11-15T11:00:00Z",
      "keywords": { "id": "8a1d3e90-6b42-4f0c-b1d7-5e2a9c7f3b04", "keyword": "Svix", "role": "competitor" }
    }
  ],
  "pagination": { "page": 1, "limit": 2, "hasNext": false, "hasPrev": false },
  "redditLockedCount": 0
}
```

Interface return (the id came back from the job-posting call, so `signal` is `hiring`):

```json
{
  "items": [
    {
      "id": "a3d4e5f6-2222-4c33-8d44-1e55f66a7b88",
      "source": "serper",
      "url": "https://jobs.example.com/senior-backend-webhooks",
      "author": null,
      "text": "Svix lists a senior backend role on its webhooks platform team.",
      "posted_at": "2026-11-15T11:00:00Z",
      "competitor": "Svix",
      "signal": "hiring"
    }
  ]
}
```
