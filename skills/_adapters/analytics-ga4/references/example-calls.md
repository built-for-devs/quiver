# GA4 adapter: example calls

Requests use `$GA4_ACCESS_TOKEN` (an OAuth 2.0 access token with the `analytics.readonly` scope) and the property id 123456789. Responses are representative of the vendor's documented shape, trimmed to the fields the adapter reads.

## query_events

Interface input: `event` `signup_completed`, `from` 2026-11-01, `to` 2026-11-03, `interval` `day`, `breakdown` `plan`, `filters` `[ { "property": "plan", "op": "neq", "value": "internal" } ]`. Config: `property_dimensions.plan` is `customEvent:plan`.

Rows call:

```bash
curl -s -X POST "https://analyticsdata.googleapis.com/v1beta/properties/123456789:runReport" \
  -H "Authorization: Bearer $GA4_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [ { "startDate": "2026-11-01", "endDate": "2026-11-03" } ],
    "dimensions": [ { "name": "date" }, { "name": "customEvent:plan" } ],
    "metrics": [ { "name": "eventCount" }, { "name": "totalUsers" } ],
    "dimensionFilter": {
      "andGroup": {
        "expressions": [
          { "filter": { "fieldName": "eventName", "stringFilter": { "matchType": "EXACT", "value": "signup_completed" } } },
          { "notExpression": { "filter": { "fieldName": "customEvent:plan", "stringFilter": { "matchType": "EXACT", "value": "internal" } } } }
        ]
      }
    }
  }'
```

Vendor response:

```json
{
  "dimensionHeaders": [ { "name": "date" }, { "name": "customEvent:plan" } ],
  "metricHeaders": [ { "name": "eventCount", "type": "TYPE_INTEGER" }, { "name": "totalUsers", "type": "TYPE_INTEGER" } ],
  "rows": [
    { "dimensionValues": [ { "value": "20261101" }, { "value": "free" } ], "metricValues": [ { "value": "41" }, { "value": "40" } ] },
    { "dimensionValues": [ { "value": "20261101" }, { "value": "team" } ], "metricValues": [ { "value": "6" }, { "value": "6" } ] },
    { "dimensionValues": [ { "value": "20261102" }, { "value": "free" } ], "metricValues": [ { "value": "37" }, { "value": "37" } ] }
  ],
  "rowCount": 3,
  "kind": "analyticsData#runReport"
}
```

Totals call (same body without `dimensions`):

```bash
curl -s -X POST "https://analyticsdata.googleapis.com/v1beta/properties/123456789:runReport" \
  -H "Authorization: Bearer $GA4_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [ { "startDate": "2026-11-01", "endDate": "2026-11-03" } ],
    "metrics": [ { "name": "eventCount" }, { "name": "totalUsers" } ],
    "dimensionFilter": {
      "andGroup": {
        "expressions": [
          { "filter": { "fieldName": "eventName", "stringFilter": { "matchType": "EXACT", "value": "signup_completed" } } },
          { "notExpression": { "filter": { "fieldName": "customEvent:plan", "stringFilter": { "matchType": "EXACT", "value": "internal" } } } }
        ]
      }
    }
  }'
```

```json
{
  "metricHeaders": [ { "name": "eventCount", "type": "TYPE_INTEGER" }, { "name": "totalUsers", "type": "TYPE_INTEGER" } ],
  "rows": [ { "metricValues": [ { "value": "84" }, { "value": "82" } ] } ],
  "rowCount": 1,
  "kind": "analyticsData#runReport"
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

Interface input: `steps` `["signup_started", "signup_completed", "first_project_created"]`, `from` 2026-11-01, `to` 2026-11-14, `window_days` 14.

```bash
curl -s -X POST "https://analyticsdata.googleapis.com/v1alpha/properties/123456789:runFunnelReport" \
  -H "Authorization: Bearer $GA4_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [ { "startDate": "2026-11-01", "endDate": "2026-11-14" } ],
    "funnel": {
      "isOpenFunnel": false,
      "steps": [
        { "name": "signup_started", "filterExpression": { "funnelEventFilter": { "eventName": "signup_started" } } },
        { "name": "signup_completed", "filterExpression": { "funnelEventFilter": { "eventName": "signup_completed" } }, "withinDurationFromPriorStep": "1209600s" },
        { "name": "first_project_created", "filterExpression": { "funnelEventFilter": { "eventName": "first_project_created" } }, "withinDurationFromPriorStep": "1209600s" }
      ]
    }
  }'
```

Vendor response:

```json
{
  "funnelTable": {
    "dimensionHeaders": [ { "name": "funnelStepName" } ],
    "metricHeaders": [
      { "name": "activeUsers", "type": "TYPE_INTEGER" },
      { "name": "funnelStepCompletionRate", "type": "TYPE_INTEGER" },
      { "name": "funnelStepAbandonments", "type": "TYPE_INTEGER" },
      { "name": "funnelStepAbandonmentRate", "type": "TYPE_INTEGER" }
    ],
    "rows": [
      { "dimensionValues": [ { "value": "1. signup_started" } ], "metricValues": [ { "value": "1200" }, { "value": "0.5" }, { "value": "600" }, { "value": "0.5" } ] },
      { "dimensionValues": [ { "value": "2. signup_completed" } ], "metricValues": [ { "value": "600" }, { "value": "0.4" }, { "value": "360" }, { "value": "0.6" } ] },
      { "dimensionValues": [ { "value": "3. first_project_created" } ], "metricValues": [ { "value": "240" }, { "value": "0" }, { "value": "0" }, { "value": "0" } ] }
    ]
  },
  "kind": "analyticsData#runFunnelReport"
}
```

Interface return (rates computed from `activeUsers`):

```json
{
  "steps": [
    { "event": "signup_started", "users": 1200, "from_previous": 1, "from_first": 1 },
    { "event": "signup_completed", "users": 600, "from_previous": 0.5, "from_first": 0.5 },
    { "event": "first_project_created", "users": 240, "from_previous": 0.4, "from_first": 0.2 }
  ]
}
```

## page_results_by_utm

Interface input: `from` 2026-11-01, `to` 2026-11-14, `utm_source` `newsletter`, `utm_medium` `email`, `goal_event` `signup_completed`.

Sessions call:

```bash
curl -s -X POST "https://analyticsdata.googleapis.com/v1beta/properties/123456789:runReport" \
  -H "Authorization: Bearer $GA4_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [ { "startDate": "2026-11-01", "endDate": "2026-11-14" } ],
    "dimensions": [ { "name": "landingPage" }, { "name": "sessionSource" }, { "name": "sessionMedium" }, { "name": "sessionCampaignName" }, { "name": "sessionManualAdContent" } ],
    "metrics": [ { "name": "sessions" }, { "name": "totalUsers" } ],
    "dimensionFilter": {
      "andGroup": {
        "expressions": [
          { "filter": { "fieldName": "sessionSource", "stringFilter": { "matchType": "EXACT", "value": "newsletter" } } },
          { "filter": { "fieldName": "sessionMedium", "stringFilter": { "matchType": "EXACT", "value": "email" } } }
        ]
      }
    }
  }'
```

```json
{
  "rows": [
    {
      "dimensionValues": [ { "value": "/pricing" }, { "value": "newsletter" }, { "value": "email" }, { "value": "nov-launch" }, { "value": "cta-top" } ],
      "metricValues": [ { "value": "310" }, { "value": "287" } ]
    }
  ],
  "rowCount": 1,
  "kind": "analyticsData#runReport"
}
```

Goal call:

```bash
curl -s -X POST "https://analyticsdata.googleapis.com/v1beta/properties/123456789:runReport" \
  -H "Authorization: Bearer $GA4_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [ { "startDate": "2026-11-01", "endDate": "2026-11-14" } ],
    "dimensions": [ { "name": "landingPage" }, { "name": "sessionSource" }, { "name": "sessionMedium" }, { "name": "sessionCampaignName" }, { "name": "sessionManualAdContent" } ],
    "metrics": [ { "name": "eventCount" } ],
    "dimensionFilter": {
      "andGroup": {
        "expressions": [
          { "filter": { "fieldName": "sessionSource", "stringFilter": { "matchType": "EXACT", "value": "newsletter" } } },
          { "filter": { "fieldName": "sessionMedium", "stringFilter": { "matchType": "EXACT", "value": "email" } } },
          { "filter": { "fieldName": "eventName", "stringFilter": { "matchType": "EXACT", "value": "signup_completed" } } }
        ]
      }
    }
  }'
```

```json
{
  "rows": [
    {
      "dimensionValues": [ { "value": "/pricing" }, { "value": "newsletter" }, { "value": "email" }, { "value": "nov-launch" }, { "value": "cta-top" } ],
      "metricValues": [ { "value": "19" } ]
    }
  ],
  "rowCount": 1,
  "kind": "analyticsData#runReport"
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
