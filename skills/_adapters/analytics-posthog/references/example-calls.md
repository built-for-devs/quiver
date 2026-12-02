# PostHog example calls

Responses show the documented shape with invented values. The host is `https://us.posthog.com`, the project id is 41287, and the event names are example values.

Set the key first: `export POSTHOG_PERSONAL_API_KEY=phx_example_personal_key` (a personal API key with the `query:read` scope).

## query_events

Counts `signed_up` events per day from 2026-11-01 to 2026-11-03 and, in a second call, the totals for the range.

```bash
curl -s -X POST https://us.posthog.com/api/projects/41287/query/ \
  -H "Authorization: Bearer $POSTHOG_PERSONAL_API_KEY" \
  -H "Content-Type: application/json" \
  --data '{"name":"signed_up by day","query":{"kind":"HogQLQuery","query":"SELECT toStartOfDay(timestamp) AS period, count() AS events, count(DISTINCT person_id) AS users FROM events WHERE event = '"'"'signed_up'"'"' AND timestamp >= toDateTime('"'"'2026-11-01'"'"') AND timestamp < toDateTime('"'"'2026-11-03'"'"') + INTERVAL 1 DAY GROUP BY period ORDER BY period LIMIT 10000"}}'
```

```bash
curl -s -X POST https://us.posthog.com/api/projects/41287/query/ \
  -H "Authorization: Bearer $POSTHOG_PERSONAL_API_KEY" \
  -H "Content-Type: application/json" \
  --data '{"name":"signed_up totals","query":{"kind":"HogQLQuery","query":"SELECT count() AS events, count(DISTINCT person_id) AS users FROM events WHERE event = '"'"'signed_up'"'"' AND timestamp >= toDateTime('"'"'2026-11-01'"'"') AND timestamp < toDateTime('"'"'2026-11-03'"'"') + INTERVAL 1 DAY"}}'
```

Vendor responses (documented fields `results` and `columns`; rows line up with the selected columns):

```json
{
  "columns": ["period", "events", "users"],
  "results": [
    ["2026-11-01T00:00:00Z", 38, 36],
    ["2026-11-02T00:00:00Z", 52, 49],
    ["2026-11-03T00:00:00Z", 47, 45]
  ],
  "hasMore": false
}
```

```json
{
  "columns": ["events", "users"],
  "results": [[137, 128]],
  "hasMore": false
}
```

Interface return:

```json
{
  "rows": [
    { "period": "2026-11-01", "breakdown": null, "events": 38, "users": 36 },
    { "period": "2026-11-02", "breakdown": null, "events": 52, "users": 49 },
    { "period": "2026-11-03", "breakdown": null, "events": 47, "users": 45 }
  ],
  "total_events": 137,
  "total_users": 128
}
```

## funnel

Three-step funnel over November with a 14-day window.

```bash
curl -s -X POST https://us.posthog.com/api/projects/41287/query/ \
  -H "Authorization: Bearer $POSTHOG_PERSONAL_API_KEY" \
  -H "Content-Type: application/json" \
  --data '{"name":"signup to subscription funnel","query":{"kind":"FunnelsQuery","dateRange":{"date_from":"2026-11-01","date_to":"2026-11-30"},"series":[{"kind":"EventsNode","event":"signed_up"},{"kind":"EventsNode","event":"project_created"},{"kind":"EventsNode","event":"subscription_started"}],"funnelsFilter":{"funnelWindowInterval":14,"funnelWindowIntervalUnit":"day"}}}'
```

Vendor response (documented shape for the default steps visualization):

```json
{
  "results": [
    { "action_id": "signed_up", "name": "signed_up", "custom_name": null, "order": 0, "type": "events", "count": 1000, "people": [], "average_conversion_time": null, "median_conversion_time": null },
    { "action_id": "project_created", "name": "project_created", "custom_name": null, "order": 1, "type": "events", "count": 640, "people": [], "average_conversion_time": 3600.5, "median_conversion_time": 1800.0 },
    { "action_id": "subscription_started", "name": "subscription_started", "custom_name": null, "order": 2, "type": "events", "count": 96, "people": [], "average_conversion_time": 86400.0, "median_conversion_time": 43200.0 }
  ]
}
```

Interface return (rates computed by the adapter from `count`):

```json
{
  "steps": [
    { "event": "signed_up", "users": 1000, "from_previous": 1, "from_first": 1 },
    { "event": "project_created", "users": 640, "from_previous": 0.64, "from_first": 0.64 },
    { "event": "subscription_started", "users": 96, "from_previous": 0.15, "from_first": 0.096 }
  ]
}
```

## page_results_by_utm

Sessions, users and `signed_up` events by landing page for sessions that arrived from `utm_source` newsletter, November 2026.

```bash
curl -s -X POST https://us.posthog.com/api/projects/41287/query/ \
  -H "Authorization: Bearer $POSTHOG_PERSONAL_API_KEY" \
  -H "Content-Type: application/json" \
  --data '{"name":"landing pages by utm","query":{"kind":"HogQLQuery","query":"SELECT page, utm_source, utm_medium, utm_campaign, utm_content, count() AS sessions, count(DISTINCT person_id) AS users, sum(goals) AS goal_events FROM (SELECT properties.$session_id AS session, any(person_id) AS person_id, argMinIf(properties.$pathname, timestamp, event = '"'"'$pageview'"'"') AS page, argMinIf(properties.$utm_source, timestamp, event = '"'"'$pageview'"'"') AS utm_source, argMinIf(properties.$utm_medium, timestamp, event = '"'"'$pageview'"'"') AS utm_medium, argMinIf(properties.$utm_campaign, timestamp, event = '"'"'$pageview'"'"') AS utm_campaign, argMinIf(properties.$utm_content, timestamp, event = '"'"'$pageview'"'"') AS utm_content, countIf(event = '"'"'signed_up'"'"') AS goals FROM events WHERE (event = '"'"'$pageview'"'"' OR event = '"'"'signed_up'"'"') AND timestamp >= toDateTime('"'"'2026-11-01'"'"') AND timestamp < toDateTime('"'"'2026-11-30'"'"') + INTERVAL 1 DAY AND properties.$session_id IS NOT NULL GROUP BY session) WHERE utm_source = '"'"'newsletter'"'"' GROUP BY page, utm_source, utm_medium, utm_campaign, utm_content ORDER BY sessions DESC LIMIT 100"}}'
```

Vendor response:

```json
{
  "columns": ["page", "utm_source", "utm_medium", "utm_campaign", "utm_content", "sessions", "users", "goal_events"],
  "results": [
    ["/webhooks", "newsletter", "email", "nov-launch", "hero-link", 214, 198, 17],
    ["/pricing", "newsletter", "email", "nov-launch", "footer-link", 63, 60, 4]
  ],
  "hasMore": false
}
```

Interface return:

```json
{
  "rows": [
    { "page": "/webhooks", "utm_source": "newsletter", "utm_medium": "email", "utm_campaign": "nov-launch", "utm_content": "hero-link", "sessions": 214, "users": 198, "goal_events": 17 },
    { "page": "/pricing", "utm_source": "newsletter", "utm_medium": "email", "utm_campaign": "nov-launch", "utm_content": "footer-link", "sessions": 63, "users": 60, "goal_events": 4 }
  ]
}
```
