Responses show the documented shape with invented values.

## list_tickets

Lists open tickets updated since 2026-11-20, 25 per page.

```bash
curl -s -G "https://acme-dev.zendesk.com/api/v2/search/export" \
  -H "Authorization: Bearer $ZENDESK_ACCESS_TOKEN" \
  --data-urlencode "query=status:open updated>2026-11-20T00:00:00Z" \
  --data-urlencode "filter[type]=ticket" \
  --data-urlencode "page[size]=25"
```

```json
{
  "results": [
    {
      "id": 48213,
      "url": "https://acme-dev.zendesk.com/api/v2/tickets/48213.json",
      "subject": "Webhook deliveries stopped after key rotation",
      "status": "open",
      "requester_id": 90210775,
      "tags": ["webhooks", "api"],
      "created_at": "2026-11-18T09:14:02Z",
      "updated_at": "2026-11-25T16:40:11Z"
    }
  ],
  "meta": { "has_more": true, "after_cursor": "eyJvIjoiY3JlYXRlZF9hdCIsInYiOiJhUWNBQUFBQUFBQUEifQ==" },
  "links": {
    "prev": null,
    "next": "https://acme-dev.zendesk.com/api/v2/search/export?filter%5Btype%5D=ticket&page%5Bafter%5D=eyJvIjoiY3JlYXRlZF9hdCIsInYiOiJhUWNBQUFBQUFBQUEifQ%3D%3D&page%5Bsize%5D=25&query=status%3Aopen+updated%3E2026-11-20T00%3A00%3A00Z"
  }
}
```

```json
{
  "tickets": [
    {
      "id": "48213",
      "subject": "Webhook deliveries stopped after key rotation",
      "status": "open",
      "requester_id": "90210775",
      "tags": ["webhooks", "api"],
      "created_at": "2026-11-18T09:14:02Z",
      "updated_at": "2026-11-25T16:40:11Z",
      "url": "https://acme-dev.zendesk.com/agent/tickets/48213"
    }
  ],
  "next_cursor": "eyJvIjoiY3JlYXRlZF9hdCIsInYiOiJhUWNBQUFBQUFBQUEifQ=="
}
```

## read_ticket

Reads ticket 48213 with its requester and public comments. Three requests.

```bash
curl -s "https://acme-dev.zendesk.com/api/v2/tickets/48213" \
  -H "Authorization: Bearer $ZENDESK_ACCESS_TOKEN"

curl -s "https://acme-dev.zendesk.com/api/v2/users/90210775" \
  -H "Authorization: Bearer $ZENDESK_ACCESS_TOKEN"

curl -s -G "https://acme-dev.zendesk.com/api/v2/tickets/48213/comments" \
  -H "Authorization: Bearer $ZENDESK_ACCESS_TOKEN" \
  --data-urlencode "include=users" \
  --data-urlencode "page[size]=100" \
  --data-urlencode "sort=created_at"
```

```json
{
  "ticket": {
    "id": 48213,
    "url": "https://acme-dev.zendesk.com/api/v2/tickets/48213.json",
    "subject": "Webhook deliveries stopped after key rotation",
    "status": "open",
    "requester_id": 90210775,
    "tags": ["webhooks", "api"],
    "created_at": "2026-11-18T09:14:02Z",
    "updated_at": "2026-11-25T16:40:11Z"
  },
  "user": { "id": 90210775, "name": "Dana Okafor", "email": "dana@example.com", "role": "end-user" },
  "comments": {
    "comments": [
      { "id": 7001, "author_id": 90210775, "plain_body": "Our webhooks stopped arriving after we rotated the signing key.", "public": true, "created_at": "2026-11-18T09:14:02Z" },
      { "id": 7002, "author_id": 31554820, "plain_body": "Internal: check the endpoint secret.", "public": false, "created_at": "2026-11-18T10:02:40Z" },
      { "id": 7003, "author_id": 31554820, "plain_body": "Thanks Dana. Can you confirm the new key is set on the receiving endpoint?", "public": true, "created_at": "2026-11-18T10:05:13Z" }
    ],
    "users": [
      { "id": 90210775, "name": "Dana Okafor", "role": "end-user" },
      { "id": 31554820, "name": "Priya Raman", "role": "agent" }
    ],
    "meta": { "has_more": false, "after_cursor": null },
    "links": { "prev": null, "next": null }
  }
}
```

```json
{
  "id": "48213",
  "subject": "Webhook deliveries stopped after key rotation",
  "status": "open",
  "requester": { "id": "90210775", "name": "Dana Okafor", "email": "dana@example.com" },
  "tags": ["webhooks", "api"],
  "url": "https://acme-dev.zendesk.com/agent/tickets/48213",
  "messages": [
    { "id": "7001", "author_role": "customer", "body": "Our webhooks stopped arriving after we rotated the signing key.", "created_at": "2026-11-18T09:14:02Z" },
    { "id": "7003", "author_role": "agent", "body": "Thanks Dana. Can you confirm the new key is set on the receiving endpoint?", "created_at": "2026-11-18T10:05:13Z" }
  ]
}
```

## tag

Adds the tag `needs-docs` to ticket 48213 with a safe update. Run only on a decision answered yes or by the calling skill's declared carry-out.

```bash
curl -s -X PUT "https://acme-dev.zendesk.com/api/v2/tickets/48213/tags" \
  -H "Authorization: Bearer $ZENDESK_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tags": ["needs-docs"], "updated_stamp": "2026-11-25T16:40:11Z", "safe_update": "true"}'
```

```json
{ "tags": ["webhooks", "api", "needs-docs"] }
```

```json
{ "ticket_id": "48213", "tags": ["webhooks", "api", "needs-docs"] }
```
