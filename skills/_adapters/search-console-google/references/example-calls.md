# Example calls: Google Search Console (direct path)

The responses are representative of the shape documented at https://developers.google.com/webmaster-tools/v1/searchanalytics/query. Values are illustrative.

## get_queries

Inputs: `site: https://www.example.com/`, `from: 2026-10-01`, `to: 2026-10-31`, `limit: 3`.

```bash
curl -s -X POST "https://www.googleapis.com/webmasters/v3/sites/https%3A%2F%2Fwww.example.com%2F/searchAnalytics/query" \
  -H "Authorization: Bearer $GSC_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"startDate":"2026-10-01","endDate":"2026-10-31","dimensions":["query"],"rowLimit":3,"type":"web","dataState":"final"}'
```

Vendor response:

```json
{
  "rows": [
    { "keys": ["webhook retries"], "clicks": 142, "impressions": 3920, "ctr": 0.0362, "position": 6.4 },
    { "keys": ["webhook delivery logs"], "clicks": 88, "impressions": 2210, "ctr": 0.0398, "position": 4.9 },
    { "keys": ["replay failed webhooks"], "clicks": 61, "impressions": 1480, "ctr": 0.0412, "position": 5.2 }
  ],
  "responseAggregationType": "byProperty"
}
```

Interface return:

```json
{
  "rows": [
    { "query": "webhook retries", "clicks": 142, "impressions": 3920, "ctr": 0.0362, "position": 6.4 },
    { "query": "webhook delivery logs", "clicks": 88, "impressions": 2210, "ctr": 0.0398, "position": 4.9 },
    { "query": "replay failed webhooks", "clicks": 61, "impressions": 1480, "ctr": 0.0412, "position": 5.2 }
  ]
}
```

## get_pages

Inputs: `site: https://www.example.com/`, `from: 2026-10-01`, `to: 2026-10-31`, `query: webhook retries`, `limit: 2`.

```bash
curl -s -X POST "https://www.googleapis.com/webmasters/v3/sites/https%3A%2F%2Fwww.example.com%2F/searchAnalytics/query" \
  -H "Authorization: Bearer $GSC_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"startDate":"2026-10-01","endDate":"2026-10-31","dimensions":["page"],"dimensionFilterGroups":[{"groupType":"and","filters":[{"dimension":"query","operator":"equals","expression":"webhook retries"}]}],"rowLimit":2,"type":"web","dataState":"final"}'
```

Vendor response:

```json
{
  "rows": [
    { "keys": ["https://www.example.com/docs/webhooks/retries"], "clicks": 120, "impressions": 3100, "ctr": 0.0387, "position": 6.1 },
    { "keys": ["https://www.example.com/blog/why-webhooks-fail"], "clicks": 22, "impressions": 820, "ctr": 0.0268, "position": 7.9 }
  ],
  "responseAggregationType": "byPage"
}
```

Interface return:

```json
{
  "rows": [
    { "page": "https://www.example.com/docs/webhooks/retries", "clicks": 120, "impressions": 3100, "ctr": 0.0387, "position": 6.1 },
    { "page": "https://www.example.com/blog/why-webhooks-fail", "clicks": 22, "impressions": 820, "ctr": 0.0268, "position": 7.9 }
  ]
}
```

## get_positions

Inputs: `site: sc-domain:example.com`, `from: 2026-10-01`, `to: 2026-10-31`, `queries: ["webhook retries"]`. One request per query:

```bash
curl -s -X POST "https://www.googleapis.com/webmasters/v3/sites/sc-domain:example.com/searchAnalytics/query" \
  -H "Authorization: Bearer $GSC_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"startDate":"2026-10-01","endDate":"2026-10-31","dimensions":["query","page"],"dimensionFilterGroups":[{"groupType":"and","filters":[{"dimension":"query","operator":"equals","expression":"webhook retries"}]}],"rowLimit":25,"type":"web","dataState":"final"}'
```

Vendor response:

```json
{
  "rows": [
    { "keys": ["webhook retries", "https://www.example.com/docs/webhooks/retries"], "clicks": 120, "impressions": 3100, "ctr": 0.0387, "position": 6.1 },
    { "keys": ["webhook retries", "https://www.example.com/blog/why-webhooks-fail"], "clicks": 22, "impressions": 820, "ctr": 0.0268, "position": 7.9 }
  ],
  "responseAggregationType": "byPage"
}
```

Interface return:

```json
{
  "rows": [
    { "query": "webhook retries", "page": "https://www.example.com/docs/webhooks/retries", "position": 6.1, "clicks": 120, "impressions": 3100 },
    { "query": "webhook retries", "page": "https://www.example.com/blog/why-webhooks-fail", "position": 7.9, "clicks": 22, "impressions": 820 }
  ]
}
```
