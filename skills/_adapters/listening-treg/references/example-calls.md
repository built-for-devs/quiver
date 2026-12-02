# Example calls: Treg web monitoring

Requests use the environment variables `TREG_TOKEN` (a team token; a personal sign-in token also needs `-H "X-Treg-Org: $TREG_ORG"`). The responses are representative of the shapes documented by each provider (Crawl4AI at https://crawl4ai.com/llms.txt and https://api.crawl4ai.com/tools/reddit-search, AnyAPI at https://getanyapi.com/api/twitter/search and https://getanyapi.com/api/linkedin/search-posts), trimmed to the fields the adapter reads. Values are illustrative. Treg returns each provider's body unchanged; the charge is in the response header `X-Treg-Cost-Micro`.

## get_mentions

Inputs: `terms: ["Hookline", "hookline.dev"]`, `since: 2026-11-20T00:00:00Z`, `limit: 6`. Sources: `reddit, hackernews, x, linkedin, news`.

Reddit, one call per term:

```bash
curl -s -X POST "https://treg.to/call/crawl4ai.reddit.search.posts" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query":"Hookline","sort":"new","limit":25}'
```

Vendor response:

```json
{
  "tool": "reddit-search",
  "rows": [
    {
      "id": "1h2k9ab",
      "title": "Moved our webhook retries to Hookline, replay UI is worth it",
      "url": "https://www.reddit.com/r/devops/comments/1h2k9ab/moved_our_webhook_retries_to_hookline/",
      "author": "priya_r",
      "created": "2026-11-25T16:42:10Z",
      "text": null,
      "subreddit": "devops",
      "score": 41,
      "comments": 9
    }
  ]
}
```

Hacker News, stories and comments, one call each per term:

```bash
curl -s -X POST "https://treg.to/call/crawl4ai.hackernews.search.stories" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query":"Hookline","tags":"comment","sort":"date","limit":20}'
```

```json
{
  "tool": "hackernews-search",
  "rows": [
    {
      "id": "46101234",
      "title": null,
      "url": null,
      "hn_url": "https://news.ycombinator.com/item?id=46101234",
      "author": "tlindqvist",
      "created": "2026-11-24T09:05:44Z",
      "text": "We tried Hookline for outbound webhooks and the per-endpoint signing secrets were the deciding feature.",
      "points": null,
      "comments": null
    }
  ]
}
```

X, one call with the terms as quoted phrases and the `since:` operator:

```bash
curl -s -X POST "https://treg.to/call/anyapi.x.search.posts" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query":"(\"Hookline\" OR \"hookline.dev\") since:2026-11-20","queryType":"Latest","limit":20}'
```

```json
{
  "found": true,
  "data": {
    "items": [
      {
        "id": "1859331122334455667",
        "url": "https://x.com/lena_ships/status/1859331122334455667",
        "text": "hookline.dev retries finally made our flaky partner endpoint boring again",
        "authorUsername": "lena_ships",
        "createdUtc": 1795708800,
        "lang": "en",
        "likeCount": 18
      }
    ]
  },
  "nextCursor": null
}
```

LinkedIn posts, one call per term. The smallest `datePosted` value that covers `since` is `last-week` when the call is made within seven days of `since`; otherwise `last-month`:

```bash
curl -s -X POST "https://treg.to/call/anyapi.linkedin.search.posts" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query":"Hookline","datePosted":"last-month"}'
```

```json
{
  "found": true,
  "data": {
    "posts": [
      {
        "url": "https://www.linkedin.com/posts/ravi-menon_webhooks-activity-7399000000000000000-AbCd",
        "text": "Our platform team replaced home-grown webhook retries with Hookline. Fewer pages at night.",
        "publishedAt": "2026-11-22T13:10:00.000Z",
        "authorName": "Ravi Menon",
        "authorUrl": "https://www.linkedin.com/in/ravi-menon",
        "commentCount": 6
      }
    ]
  }
}
```

Google News, one call per term:

```bash
curl -s -X POST "https://treg.to/call/crawl4ai.google.serp.news" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query":"Hookline","country":"US","lang":"en-US","limit":10}'
```

```json
{
  "tool": "google-news",
  "rows": [
    {
      "title": "Hookline adds delivery replay to its webhook platform",
      "source": "Example Dev Weekly",
      "url": "https://news.example.org/hookline-delivery-replay",
      "published": "Tue, 25 Nov 2026 08:00:00 GMT",
      "summary": "Hookline released a replay feature for failed webhook deliveries."
    }
  ]
}
```

Interface return (sorted by `posted_at` descending, limit 6; every source appears once because the sources are fewer than the limit):

```json
{
  "items": [
    {
      "id": "x:1859331122334455667",
      "source": "x",
      "url": "https://x.com/lena_ships/status/1859331122334455667",
      "author": "lena_ships",
      "text": "hookline.dev retries finally made our flaky partner endpoint boring again",
      "posted_at": "2026-11-26T16:00:00Z",
      "matched_term": "hookline.dev",
      "sentiment": null
    },
    {
      "id": "reddit:1h2k9ab",
      "source": "reddit",
      "url": "https://www.reddit.com/r/devops/comments/1h2k9ab/moved_our_webhook_retries_to_hookline/",
      "author": "priya_r",
      "text": "Moved our webhook retries to Hookline, replay UI is worth it",
      "posted_at": "2026-11-25T16:42:10Z",
      "matched_term": "Hookline",
      "sentiment": null
    },
    {
      "id": "news:https://news.example.org/hookline-delivery-replay",
      "source": "news",
      "url": "https://news.example.org/hookline-delivery-replay",
      "author": "Example Dev Weekly",
      "text": "Hookline adds delivery replay to its webhook platform\nHookline released a replay feature for failed webhook deliveries.",
      "posted_at": "2026-11-25T08:00:00Z",
      "matched_term": "Hookline",
      "sentiment": null
    },
    {
      "id": "hackernews:46101234",
      "source": "hackernews",
      "url": "https://news.ycombinator.com/item?id=46101234",
      "author": "tlindqvist",
      "text": "We tried Hookline for outbound webhooks and the per-endpoint signing secrets were the deciding feature.",
      "posted_at": "2026-11-24T09:05:44Z",
      "matched_term": "Hookline",
      "sentiment": null
    },
    {
      "id": "linkedin:https://www.linkedin.com/posts/ravi-menon_webhooks-activity-7399000000000000000-AbCd",
      "source": "linkedin",
      "url": "https://www.linkedin.com/posts/ravi-menon_webhooks-activity-7399000000000000000-AbCd",
      "author": "Ravi Menon",
      "text": "Our platform team replaced home-grown webhook retries with Hookline. Fewer pages at night.",
      "posted_at": "2026-11-22T13:10:00Z",
      "matched_term": "Hookline",
      "sentiment": null
    }
  ]
}
```

## get_pain_signals

Inputs: `topics: ["duplicate webhook deliveries"]`, `since: 2026-11-20T00:00:00Z`, `limit: 2`, with `stackoverflow_tags: ["webhooks"]` in the mapping.

```bash
curl -s -X POST "https://treg.to/call/crawl4ai.reddit.search.posts" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query":"\"duplicate webhook deliveries\"","sort":"new","limit":25}'
```

```json
{
  "tool": "reddit-search",
  "rows": [
    {
      "id": "1h3m7qz",
      "title": "How do you handle duplicate webhook deliveries after a provider timeout?",
      "url": "https://www.reddit.com/r/node/comments/1h3m7qz/how_do_you_handle_duplicate_webhook_deliveries/",
      "author": "dana_o",
      "created": "2026-11-26T11:20:03Z",
      "text": null,
      "subreddit": "node",
      "score": 12,
      "comments": 7
    }
  ]
}
```

Stack Overflow, newest questions for a configured tag:

```bash
curl -s -X POST "https://treg.to/call/crawl4ai.stackoverflow.search.questions" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tag":"webhooks","sort":"creation","limit":30}'
```

```json
{
  "tool": "stackoverflow-questions",
  "rows": [
    {
      "id": 80112233,
      "title": "Handling duplicate webhook deliveries: how to make the handler idempotent?",
      "url": "https://stackoverflow.com/questions/80112233/webhook-duplicate-deliveries-idempotent-handler",
      "author": "k_nowak",
      "created": "2026-11-23T07:45:12Z",
      "text": "My endpoint sometimes receives the same event twice and my handler creates duplicate rows. Should I store event ids?",
      "tags": ["webhooks", "idempotency"],
      "score": 3,
      "answers": 1,
      "views": 120
    },
    {
      "id": 80100001,
      "title": "Signature header missing on webhook test event",
      "url": "https://stackoverflow.com/questions/80100001/signature-header-missing-on-webhook-test-event",
      "author": "m_ito",
      "created": "2026-11-10T12:00:00Z",
      "text": "The test event has no signature header.",
      "tags": ["webhooks"],
      "score": 0,
      "answers": 0,
      "views": 40
    }
  ]
}
```

The second question contains no topic phrase and is dropped. The first is kept. Interface return:

```json
{
  "items": [
    {
      "id": "reddit:1h3m7qz",
      "source": "reddit",
      "url": "https://www.reddit.com/r/node/comments/1h3m7qz/how_do_you_handle_duplicate_webhook_deliveries/",
      "author": "dana_o",
      "text": "How do you handle duplicate webhook deliveries after a provider timeout?",
      "posted_at": "2026-11-26T11:20:03Z",
      "matched_topic": "duplicate webhook deliveries"
    },
    {
      "id": "stackoverflow:80112233",
      "source": "stackoverflow",
      "url": "https://stackoverflow.com/questions/80112233/webhook-duplicate-deliveries-idempotent-handler",
      "author": "k_nowak",
      "text": "Handling duplicate webhook deliveries: how to make the handler idempotent?\nMy endpoint sometimes receives the same event twice and my handler creates duplicate rows. Should I store event ids?",
      "posted_at": "2026-11-23T07:45:12Z",
      "matched_topic": "duplicate webhook deliveries"
    }
  ]
}
```

## get_competitor_signals

Inputs: `competitors: ["Relaywire"]`, `since: 2026-11-01T00:00:00Z`, `limit: 5`, with `competitor_domains: { "Relaywire": "www.relaywire.example" }` in the mapping.

X posts:

```bash
curl -s -X POST "https://treg.to/call/anyapi.x.search.posts" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query":"(\"Relaywire\") since:2026-11-01","queryType":"Latest","limit":20}'
```

```json
{
  "found": true,
  "data": {
    "items": [
      {
        "id": "1858012345678901234",
        "url": "https://x.com/marta_q/status/1858012345678901234",
        "text": "Thinking about switching from Relaywire, their dashboard times out on every large replay.",
        "authorUsername": "marta_q",
        "createdUtc": 1794989640,
        "lang": "en",
        "likeCount": 7
      }
    ]
  },
  "nextCursor": null
}
```

Trustpilot reviews:

```bash
curl -s -X POST "https://treg.to/call/crawl4ai.trustpilot.business.reviews" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domain":"www.relaywire.example","limit":20}'
```

```json
{
  "tool": "trustpilot-reviews",
  "rows": [
    {
      "review_id": "6741a0c2e1f3a9b8c7d6e5f4",
      "url": "https://www.trustpilot.com/reviews/6741a0c2e1f3a9b8c7d6e5f4",
      "rating": 1,
      "title": "Outage during our launch",
      "text": "Deliveries were down for three hours and support took a day to answer.",
      "date": "2026-11-14T09:30:00Z",
      "author": "Jon P."
    },
    {
      "review_id": "6741a0c2e1f3a9b8c7d6e5aa",
      "url": "https://www.trustpilot.com/reviews/6741a0c2e1f3a9b8c7d6e5aa",
      "rating": 5,
      "title": "Solid",
      "text": "Does what it says.",
      "date": "2026-11-09T09:30:00Z",
      "author": "Alex T."
    }
  ]
}
```

Launch, from Google News:

```bash
curl -s -X POST "https://treg.to/call/crawl4ai.google.serp.news" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query":"Relaywire","country":"US","lang":"en-US","limit":10}'
```

```json
{
  "tool": "google-news",
  "rows": [
    {
      "title": "Relaywire launches managed webhook gateway",
      "source": "Example Infra News",
      "url": "https://news.example.org/relaywire-managed-gateway",
      "published": "Wed, 19 Nov 2026 10:00:00 GMT",
      "summary": "Relaywire launched a managed gateway that terminates webhooks for customers."
    }
  ]
}
```

Hiring, from Indeed:

```bash
curl -s -X POST "https://treg.to/call/crawl4ai.indeed.search.jobs" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query":"Relaywire","limit":10}'
```

```json
{
  "tool": "indeed-jobs",
  "rows": [
    {
      "jobkey": "9f8e7d6c5b4a3210",
      "title": "Staff Engineer, Webhook Platform",
      "company": "Relaywire",
      "location": "Remote, US",
      "published": "2026-11-15T00:00:00Z",
      "url": "https://www.indeed.com/viewjob?jk=9f8e7d6c5b4a3210",
      "snippet": "Own delivery guarantees for the Relaywire gateway."
    }
  ]
}
```

Interface return (sorted by `posted_at` descending; the five-star review is dropped because its rating is above `complaint_max_rating`):

```json
{
  "items": [
    {
      "id": "news:https://news.example.org/relaywire-managed-gateway",
      "source": "news",
      "url": "https://news.example.org/relaywire-managed-gateway",
      "author": "Example Infra News",
      "text": "Relaywire launches managed webhook gateway\nRelaywire launched a managed gateway that terminates webhooks for customers.",
      "posted_at": "2026-11-19T10:00:00Z",
      "competitor": "Relaywire",
      "signal": "launch"
    },
    {
      "id": "x:1858012345678901234",
      "source": "x",
      "url": "https://x.com/marta_q/status/1858012345678901234",
      "author": "marta_q",
      "text": "Thinking about switching from Relaywire, their dashboard times out on every large replay.",
      "posted_at": "2026-11-18T08:14:00Z",
      "competitor": "Relaywire",
      "signal": "switching"
    },
    {
      "id": "indeed:9f8e7d6c5b4a3210",
      "source": "indeed",
      "url": "https://www.indeed.com/viewjob?jk=9f8e7d6c5b4a3210",
      "author": null,
      "text": "Staff Engineer, Webhook Platform (Remote, US)",
      "posted_at": "2026-11-15T00:00:00Z",
      "competitor": "Relaywire",
      "signal": "hiring"
    },
    {
      "id": "trustpilot:6741a0c2e1f3a9b8c7d6e5f4",
      "source": "trustpilot",
      "url": "https://www.trustpilot.com/reviews/6741a0c2e1f3a9b8c7d6e5f4",
      "author": "Jon P.",
      "text": "Outage during our launch\nDeliveries were down for three hours and support took a day to answer.",
      "posted_at": "2026-11-14T09:30:00Z",
      "competitor": "Relaywire",
      "signal": "complaint"
    }
  ]
}
```
