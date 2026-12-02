# Plausible adapter: example calls

Requests use `$PLAUSIBLE_API_KEY` (a Stats API key) against `https://plausible.io` and the site `docs.example.com`. Responses are representative of the vendor's documented shape (`results` with `dimensions` and `metrics`, plus `meta` and `query`), trimmed to the fields the adapter reads.

## query_events

Interface input: `event` `signup_completed`, `from` 2026-11-01, `to` 2026-11-03, `interval` `day`, `breakdown` `plan`, `filters` `[ { "property": "plan", "op": "neq", "value": "internal" } ]`. Config: `event_goals` has no entry for the event; `property_dimensions.plan` is `event:props:plan`.

Rows call:

```bash
curl -s -X POST "https://plausible.io/api/v2/query" \
  -H "Authorization: Bearer $PLAUSIBLE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "site_id": "docs.example.com",
    "metrics": ["events", "visitors"],
    "date_range": ["2026-11-01", "2026-11-03"],
    "dimensions": ["time:day", "event:props:plan"],
    "filters": [
      ["is", "event:goal", ["signup_completed"]],
      ["is_not", "event:props:plan", ["internal"]]
    ],
    "include": { "total_rows": true }
  }'
```

Vendor response:

```json
{
  "results": [
    { "dimensions": ["2026-11-01", "free"], "metrics": [41, 40] },
    { "dimensions": ["2026-11-01", "team"], "metrics": [6, 6] },
    { "dimensions": ["2026-11-02", "free"], "metrics": [37, 37] }
  ],
  "meta": { "total_rows": 3 },
  "query": {
    "site_id": "docs.example.com",
    "metrics": ["events", "visitors"],
    "date_range": ["2026-11-01", "2026-11-03"],
    "dimensions": ["time:day", "event:props:plan"]
  }
}
```

Totals call:

```bash
curl -s -X POST "https://plausible.io/api/v2/query" \
  -H "Authorization: Bearer $PLAUSIBLE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "site_id": "docs.example.com",
    "metrics": ["events", "visitors"],
    "date_range": ["2026-11-01", "2026-11-03"],
    "filters": [
      ["is", "event:goal", ["signup_completed"]],
      ["is_not", "event:props:plan", ["internal"]]
    ]
  }'
```

```json
{
  "results": [ { "dimensions": [], "metrics": [84, 82] } ],
  "meta": {},
  "query": { "site_id": "docs.example.com", "metrics": ["events", "visitors"], "date_range": ["2026-11-01", "2026-11-03"] }
}
```

Interface return:

```json
{
  "rows": [
    { "period": "2026-11-01", "breakdown": "free", "events": 41, "users": 40 },
    { "period": "2026-11-01", "breakdown": "team", "events": 6, "users": 6 },
    { "period": "2026-11-02", "breakdown": "free", "events": 37, "users": 37 }
  ],
  "total_events": 84,
  "total_users": 82
}
```

## funnel

No verified endpoint. Plausible's Stats API v2 documents no funnel query, so the adapter makes no request and returns:

```json
{
  "error": "unsupported",
  "detail": "Plausible's Stats API documents no funnel query; read the funnel in the Plausible dashboard or connect GA4 or PostHog"
}
```

## page_results_by_utm

Interface input: `from` 2026-11-01, `to` 2026-11-14, `utm_source` `newsletter`, `utm_medium` `email`, `goal_event` `signup_completed`.

Sessions call:

```bash
curl -s -X POST "https://plausible.io/api/v2/query" \
  -H "Authorization: Bearer $PLAUSIBLE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "site_id": "docs.example.com",
    "metrics": ["visits", "visitors"],
    "date_range": ["2026-11-01", "2026-11-14"],
    "dimensions": ["visit:entry_page", "visit:utm_source", "visit:utm_medium", "visit:utm_campaign", "visit:utm_content"],
    "filters": [
      ["is", "visit:utm_source", ["newsletter"]],
      ["is", "visit:utm_medium", ["email"]]
    ],
    "include": { "total_rows": true }
  }'
```

```json
{
  "results": [
    { "dimensions": ["/pricing", "newsletter", "email", "nov-launch", "cta-top"], "metrics": [310, 287] }
  ],
  "meta": { "total_rows": 1 },
  "query": { "site_id": "docs.example.com", "metrics": ["visits", "visitors"], "date_range": ["2026-11-01", "2026-11-14"] }
}
```

Goal call:

```bash
curl -s -X POST "https://plausible.io/api/v2/query" \
  -H "Authorization: Bearer $PLAUSIBLE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "site_id": "docs.example.com",
    "metrics": ["events"],
    "date_range": ["2026-11-01", "2026-11-14"],
    "dimensions": ["visit:entry_page", "visit:utm_source", "visit:utm_medium", "visit:utm_campaign", "visit:utm_content"],
    "filters": [
      ["is", "visit:utm_source", ["newsletter"]],
      ["is", "visit:utm_medium", ["email"]],
      ["is", "event:goal", ["signup_completed"]]
    ],
    "include": { "total_rows": true }
  }'
```

```json
{
  "results": [
    { "dimensions": ["/pricing", "newsletter", "email", "nov-launch", "cta-top"], "metrics": [19] }
  ],
  "meta": { "total_rows": 1 },
  "query": { "site_id": "docs.example.com", "metrics": ["events"], "date_range": ["2026-11-01", "2026-11-14"] }
}
```

Interface return:

```json
{
  "rows": [
    {
      "page": "/pricing",
      "utm_source": "newsletter",
      "utm_medium": "email",
      "utm_campaign": "nov-launch",
      "utm_content": "cta-top",
      "sessions": 310,
      "users": 287,
      "goal_events": 19
    }
  ]
}
```
