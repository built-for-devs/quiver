# Example calls: Common Room (REST path)

The vendor responses are representative of the shape documented at https://api.commonroom.io/docs/api-v2.html, trimmed to the fields the adapter reads. Values are illustrative. Every request is read-only. The environment variable `COMMONROOM_TOKEN` holds an API token created under Settings, API tokens in Common Room.

## get_mentions

Inputs: `terms: ["Hookline", "hookline.dev"]`, `since: 2026-11-20T00:00:00Z`, `limit: 2`.

```bash
curl -s -G "https://api.commonroom.io/api/v2/activities" \
  -H "Authorization: Bearer $COMMONROOM_TOKEN" \
  --data-urlencode "startDate=2026-11-20T00:00:00Z" \
  --data-urlencode "sort=activityTime" \
  --data-urlencode "direction=desc" \
  --data-urlencode "limit=2" \
  --data-urlencode "cols=contactId,content,providerName,sentiment,url" \
  --data-urlencode 'lightFilter={"type":"and","clauses":[{"type":"stringListFilter","field":"activityKeyword","params":{"op":"any","value":["Hookline","hookline.dev"]}},{"type":"booleanFilter","field":"activityIsTeamMember","params":{"op":"eq","value":false}}]}'
```

Vendor response:

```json
{
  "success": true,
  "data": [
    {
      "id": "a_1048213",
      "type": "reddit_post",
      "activityTime": "2026-11-25T16:42:10.000Z",
      "contactId": "c_20931",
      "content": "We moved our retries to Hookline last month and the replay UI saved us twice.",
      "providerName": "Reddit",
      "sentiment": "Positive",
      "url": "https://www.reddit.com/r/devops/comments/1abcd12/webhook_retries/"
    },
    {
      "id": "a_1047760",
      "type": "slack_message",
      "activityTime": "2026-11-24T09:05:44.000Z",
      "contactId": "c_20455",
      "content": "Does hookline.dev support signing secrets per endpoint?",
      "providerName": "Community Slack",
      "sentiment": null,
      "url": "https://example-community.slack.com/archives/C01ABC/p1764061544"
    }
  ],
  "meta": { "nextCursor": "eyJpZCI6MTA0Nzc2MH0" }
}
```

Author lookup, once per distinct `contactId`:

```bash
curl -s "https://api.commonroom.io/api/v2/contacts/c_20931" \
  -H "Authorization: Bearer $COMMONROOM_TOKEN"
```

```json
{ "success": true, "data": { "id": "c_20931", "name": "Priya Raman" } }
```

The second contact, `c_20455`, returns `{ "success": true, "data": { "id": "c_20455", "name": "Tomas Lindqvist" } }`.

Interface return:

```json
{
  "items": [
    {
      "id": "a_1048213",
      "source": "Reddit",
      "url": "https://www.reddit.com/r/devops/comments/1abcd12/webhook_retries/",
      "author": "Priya Raman",
      "text": "We moved our retries to Hookline last month and the replay UI saved us twice.",
      "posted_at": "2026-11-25T16:42:10.000Z",
      "matched_term": "Hookline",
      "sentiment": "positive"
    },
    {
      "id": "a_1047760",
      "source": "Community Slack",
      "url": "https://example-community.slack.com/archives/C01ABC/p1764061544",
      "author": "Tomas Lindqvist",
      "text": "Does hookline.dev support signing secrets per endpoint?",
      "posted_at": "2026-11-24T09:05:44.000Z",
      "matched_term": "hookline.dev",
      "sentiment": null
    }
  ]
}
```

## get_pain_signals

Inputs: `topics: ["webhook retries", "duplicate deliveries"]`, `since: 2026-11-20T00:00:00Z`, `limit: 1`, with `user_initiated_only: true` in the mapping.

```bash
curl -s -G "https://api.commonroom.io/api/v2/activities" \
  -H "Authorization: Bearer $COMMONROOM_TOKEN" \
  --data-urlencode "startDate=2026-11-20T00:00:00Z" \
  --data-urlencode "sort=activityTime" \
  --data-urlencode "direction=desc" \
  --data-urlencode "limit=1" \
  --data-urlencode "cols=contactId,content,providerName,sentiment,url" \
  --data-urlencode 'lightFilter={"type":"and","clauses":[{"type":"stringListFilter","field":"activityKeyword","params":{"op":"any","value":["webhook retries","duplicate deliveries"]}},{"type":"booleanFilter","field":"activityIsTeamMember","params":{"op":"eq","value":false}},{"type":"booleanFilter","field":"activityIsUserInitiated","params":{"op":"eq","value":true}}]}'
```

Vendor response:

```json
{
  "success": true,
  "data": [
    {
      "id": "a_1049002",
      "type": "discourse_topic",
      "activityTime": "2026-11-26T11:20:03.000Z",
      "contactId": "c_21770",
      "content": "Our consumer gets duplicate deliveries whenever the provider retries after a timeout. How do you dedupe?",
      "providerName": "Forum",
      "sentiment": "Negative",
      "url": "https://forum.example.org/t/duplicate-deliveries-after-timeout/5521"
    }
  ],
  "meta": { "nextCursor": "eyJpZCI6MTA0OTAwMn0" }
}
```

Author lookup (`GET /contacts/c_21770`) returns `{ "success": true, "data": { "id": "c_21770", "name": "Dana Okafor" } }`.

Interface return:

```json
{
  "items": [
    {
      "id": "a_1049002",
      "source": "Forum",
      "url": "https://forum.example.org/t/duplicate-deliveries-after-timeout/5521",
      "author": "Dana Okafor",
      "text": "Our consumer gets duplicate deliveries whenever the provider retries after a timeout. How do you dedupe?",
      "posted_at": "2026-11-26T11:20:03.000Z",
      "matched_topic": "duplicate deliveries"
    }
  ]
}
```

## get_competitor_signals

Inputs: `competitors: ["Relaywire"]`, `since: 2026-11-01T00:00:00Z`, `limit: 6`.

Step 1, activities that mention the competitor:

```bash
curl -s -G "https://api.commonroom.io/api/v2/activities" \
  -H "Authorization: Bearer $COMMONROOM_TOKEN" \
  --data-urlencode "startDate=2026-11-01T00:00:00Z" \
  --data-urlencode "sort=activityTime" \
  --data-urlencode "direction=desc" \
  --data-urlencode "limit=2" \
  --data-urlencode "cols=contactId,content,providerName,sentiment,url" \
  --data-urlencode 'lightFilter={"type":"and","clauses":[{"type":"stringListFilter","field":"activityKeyword","params":{"op":"any","value":["Relaywire"]}},{"type":"booleanFilter","field":"activityIsTeamMember","params":{"op":"eq","value":false}}]}'
```

```json
{
  "success": true,
  "data": [
    {
      "id": "a_1046001",
      "type": "x_post",
      "activityTime": "2026-11-18T08:14:00.000Z",
      "contactId": "c_19002",
      "content": "Thinking about switching from Relaywire, their dashboard times out on every large replay.",
      "providerName": "X",
      "sentiment": "Negative",
      "url": "https://x.com/example_dev/status/1858012345678901234"
    },
    {
      "id": "a_1045120",
      "type": "github_issue",
      "activityTime": "2026-11-12T14:30:00.000Z",
      "contactId": "c_18544",
      "content": "Relaywire SDK 4.2 changes the signature header name.",
      "providerName": "GitHub",
      "sentiment": "Neutral",
      "url": "https://github.com/example-org/example-app/issues/311"
    }
  ],
  "meta": { "nextCursor": null }
}
```

Step 2, resolve the organization (exact name match):

```bash
curl -s -G "https://api.commonroom.io/api/v2/organizations" \
  -H "Authorization: Bearer $COMMONROOM_TOKEN" \
  --data-urlencode "name=Relaywire" \
  --data-urlencode "limit=2"
```

```json
{
  "success": true,
  "data": [ { "id": "o_5521", "name": "Relaywire", "primaryDomain": "relaywire.example" } ],
  "meta": { "nextCursor": null }
}
```

Step 3, launch news:

```bash
curl -s -G "https://api.commonroom.io/api/v2/news-items" \
  -H "Authorization: Bearer $COMMONROOM_TOKEN" \
  --data-urlencode "organizationId=o_5521" \
  --data-urlencode "sort=publishedAt" \
  --data-urlencode "direction=desc" \
  --data-urlencode "limit=2" \
  --data-urlencode 'lightFilter={"type":"and","clauses":[{"type":"stringListFilter","field":"newsCategory","params":{"op":"any","value":["launches"]}},{"type":"dateRangeFilter","field":"newsPublishedAt","params":{"op":"after","value":null,"min":"2026-11-01T00:00:00Z","max":null}}]}'
```

```json
{
  "success": true,
  "data": [
    {
      "id": "n_88213",
      "title": "Relaywire launches managed webhook gateway",
      "url": "https://news.example.org/relaywire-managed-gateway",
      "publishedAt": "2026-11-19T10:00:00.000Z",
      "category": "launches",
      "articleSentence": "Relaywire launched a managed gateway that terminates webhooks for customers."
    }
  ],
  "meta": { "nextCursor": null }
}
```

Step 4, open job openings:

```bash
curl -s -G "https://api.commonroom.io/api/v2/job-openings" \
  -H "Authorization: Bearer $COMMONROOM_TOKEN" \
  --data-urlencode "organizationId=o_5521" \
  --data-urlencode "sort=firstSeenAt" \
  --data-urlencode "direction=desc" \
  --data-urlencode "limit=2" \
  --data-urlencode 'lightFilter={"type":"and","clauses":[{"type":"stringFilter","field":"jobOpeningStatus","params":{"op":"eq","value":"open"}},{"type":"dateRangeFilter","field":"jobOpeningFirstSeen","params":{"op":"after","value":null,"min":"2026-11-01T00:00:00Z","max":null}}]}'
```

```json
{
  "success": true,
  "data": [
    {
      "id": "j_7714420",
      "jobTitle": "Staff Engineer, Webhook Platform",
      "url": "https://jobs.example.org/relaywire/staff-engineer-webhook-platform",
      "firstSeenAt": "2026-11-15T00:00:00.000Z",
      "isClosed": false,
      "location": "Remote, US"
    }
  ],
  "meta": { "nextCursor": null }
}
```

Interface return (the author lookups for `c_19002` and `c_18544` returned the names Marta Quinn and Idris Bello):

```json
{
  "items": [
    {
      "id": "a_1046001",
      "source": "X",
      "url": "https://x.com/example_dev/status/1858012345678901234",
      "author": "Marta Quinn",
      "text": "Thinking about switching from Relaywire, their dashboard times out on every large replay.",
      "posted_at": "2026-11-18T08:14:00.000Z",
      "competitor": "Relaywire",
      "signal": "switching"
    },
    {
      "id": "a_1045120",
      "source": "GitHub",
      "url": "https://github.com/example-org/example-app/issues/311",
      "author": "Idris Bello",
      "text": "Relaywire SDK 4.2 changes the signature header name.",
      "posted_at": "2026-11-12T14:30:00.000Z",
      "competitor": "Relaywire",
      "signal": "mention"
    },
    {
      "id": "n_88213",
      "source": "common-room-news",
      "url": "https://news.example.org/relaywire-managed-gateway",
      "author": null,
      "text": "Relaywire launched a managed gateway that terminates webhooks for customers.",
      "posted_at": "2026-11-19T10:00:00.000Z",
      "competitor": "Relaywire",
      "signal": "launch"
    },
    {
      "id": "j_7714420",
      "source": "common-room-jobs",
      "url": "https://jobs.example.org/relaywire/staff-engineer-webhook-platform",
      "author": null,
      "text": "Staff Engineer, Webhook Platform (Remote, US)",
      "posted_at": "2026-11-15T00:00:00.000Z",
      "competitor": "Relaywire",
      "signal": "hiring"
    }
  ]
}
```

## MCP path

Inputs as in `get_mentions`. The adapter first calls `commonroom_get_catalog` with no arguments, then `commonroom_list_objects`:

```json
{
  "objectType": "Activity",
  "filter": {
    "type": "and",
    "clauses": [
      { "type": "dateRangeFilter", "field": "activityTime", "params": { "op": "after", "value": null, "min": "2026-11-20T00:00:00Z", "max": null } },
      { "type": "stringListFilter", "field": "activityKeyword", "params": { "op": "any", "value": ["Hookline", "hookline.dev"] } },
      { "type": "booleanFilter", "field": "activityIsTeamMember", "params": { "op": "eq", "value": false } }
    ]
  },
  "sort": "activityTime",
  "direction": "desc",
  "limit": 2,
  "properties": ["contactId", "content", "providerName", "url"]
}
```

The result carries the same activity fields and a `nextCursor`; the mapping to the interface return is the one shown for `get_mentions`.
