Responses show the documented shape with invented values.

## list_tickets

Lists threads in status TODO updated since 2026-11-20, 25 per page.

```bash
curl -s -X POST "https://core-api.uk.plain.com/graphql/v1" \
  -H "Authorization: Bearer $PLAIN_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query ListThreads($filters: ThreadsFilter, $first: Int, $after: String) { threads(filters: $filters, sortBy: { field: STATUS_CHANGED_AT, direction: DESC }, first: $first, after: $after) { pageInfo { hasNextPage endCursor } edges { node { id ref title status customer { id } labels { id labelType { id name } } createdAt { iso8601 } updatedAt { iso8601 } } } } }",
    "variables": { "filters": { "statuses": ["TODO"], "updatedAt": { "after": "2026-11-20T00:00:00Z" } }, "first": 25 }
  }'
```

```json
{
  "data": {
    "threads": {
      "pageInfo": { "hasNextPage": true, "endCursor": "eyJpZCI6InRoXzAxSFhaN1FHIn0" },
      "edges": [
        {
          "node": {
            "id": "th_01HXZ7QG4M2K8W5R9T3B6N1C0D",
            "ref": "T-1042",
            "title": "Webhook deliveries stopped after key rotation",
            "status": "TODO",
            "customer": { "id": "c_01HXZ7P2V8Q4N6M1J5K3R9T7B2" },
            "labels": [ { "id": "lt_01HXZ7R5A1B2C3D4E5F6G7H8J9", "labelType": { "id": "lbt_01HXZ6X9Y8W7V6U5T4S3R2Q1P0", "name": "webhooks" } } ],
            "createdAt": { "iso8601": "2026-11-18T09:14:02.000Z" },
            "updatedAt": { "iso8601": "2026-11-25T16:40:11.000Z" }
          }
        }
      ]
    }
  }
}
```

```json
{
  "tickets": [
    {
      "id": "th_01HXZ7QG4M2K8W5R9T3B6N1C0D",
      "subject": "Webhook deliveries stopped after key rotation",
      "status": "open",
      "requester_id": "c_01HXZ7P2V8Q4N6M1J5K3R9T7B2",
      "tags": ["webhooks"],
      "created_at": "2026-11-18T09:14:02Z",
      "updated_at": "2026-11-25T16:40:11Z",
      "url": "https://app.plain.com/workspace/w_01HXZ5A1B2C3D4E5F6G7H8J9K0/thread/th_01HXZ7QG4M2K8W5R9T3B6N1C0D/"
    }
  ],
  "next_cursor": "eyJpZCI6InRoXzAxSFhaN1FHIn0"
}
```

## read_ticket

Reads one thread with its customer, labels and message entries.

```bash
curl -s -X POST "https://core-api.uk.plain.com/graphql/v1" \
  -H "Authorization: Bearer $PLAIN_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query ReadThread($threadId: ID!, $first: Int, $after: String) { thread(threadId: $threadId) { id ref title status customer { id fullName email { email } } labels { id labelType { id name } } timelineEntries(filters: { isMessage: true }, first: $first, after: $after) { pageInfo { hasNextPage endCursor } edges { node { id timestamp { iso8601 } actor { __typename } llmText } } } } }",
    "variables": { "threadId": "th_01HXZ7QG4M2K8W5R9T3B6N1C0D", "first": 50 }
  }'
```

```json
{
  "data": {
    "thread": {
      "id": "th_01HXZ7QG4M2K8W5R9T3B6N1C0D",
      "ref": "T-1042",
      "title": "Webhook deliveries stopped after key rotation",
      "status": "TODO",
      "customer": { "id": "c_01HXZ7P2V8Q4N6M1J5K3R9T7B2", "fullName": "Dana Okafor", "email": { "email": "dana@example.com" } },
      "labels": [ { "id": "lt_01HXZ7R5A1B2C3D4E5F6G7H8J9", "labelType": { "id": "lbt_01HXZ6X9Y8W7V6U5T4S3R2Q1P0", "name": "webhooks" } } ],
      "timelineEntries": {
        "pageInfo": { "hasNextPage": false, "endCursor": "eyJpZCI6InRlXzAyIn0" },
        "edges": [
          { "node": { "id": "te_01HXZ7QG5A", "timestamp": { "iso8601": "2026-11-18T09:14:02.000Z" }, "actor": { "__typename": "CustomerActor" }, "llmText": "Our webhooks stopped arriving after we rotated the signing key." } },
          { "node": { "id": "te_01HXZ7QG5B", "timestamp": { "iso8601": "2026-11-18T10:05:13.000Z" }, "actor": { "__typename": "UserActor" }, "llmText": "Thanks Dana. Can you confirm the new key is set on the receiving endpoint?" } }
        ]
      }
    }
  }
}
```

```json
{
  "id": "th_01HXZ7QG4M2K8W5R9T3B6N1C0D",
  "subject": "Webhook deliveries stopped after key rotation",
  "status": "open",
  "requester": { "id": "c_01HXZ7P2V8Q4N6M1J5K3R9T7B2", "name": "Dana Okafor", "email": "dana@example.com" },
  "tags": ["webhooks"],
  "url": "https://app.plain.com/workspace/w_01HXZ5A1B2C3D4E5F6G7H8J9K0/thread/th_01HXZ7QG4M2K8W5R9T3B6N1C0D/",
  "messages": [
    { "id": "te_01HXZ7QG5A", "author_role": "customer", "body": "Our webhooks stopped arriving after we rotated the signing key.", "created_at": "2026-11-18T09:14:02Z" },
    { "id": "te_01HXZ7QG5B", "author_role": "agent", "body": "Thanks Dana. Can you confirm the new key is set on the receiving endpoint?", "created_at": "2026-11-18T10:05:13Z" }
  ]
}
```

## tag

Adds the label type `needs-docs` to a thread. Run only on a decision answered yes or by the calling skill's declared carry-out. The label type id comes from the `labelTypes` query in the adapter's Calls section; the example shows the mutation.

```bash
curl -s -X POST "https://core-api.uk.plain.com/graphql/v1" \
  -H "Authorization: Bearer $PLAIN_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation AddLabels($input: AddLabelsInput!) { addLabels(input: $input) { labels { id labelType { id name } } thread { id labels { id labelType { id name } } } error { message type code fields { field message type } } } }",
    "variables": { "input": { "threadId": "th_01HXZ7QG4M2K8W5R9T3B6N1C0D", "labelTypeIds": ["lbt_01HXZ6X9Y8W7V6U5T4S3R2Q1P1"] } }
  }'
```

```json
{
  "data": {
    "addLabels": {
      "labels": [ { "id": "lt_01HXZ8B2C3D4E5F6G7H8J9K0L1", "labelType": { "id": "lbt_01HXZ6X9Y8W7V6U5T4S3R2Q1P1", "name": "needs-docs" } } ],
      "thread": {
        "id": "th_01HXZ7QG4M2K8W5R9T3B6N1C0D",
        "labels": [
          { "id": "lt_01HXZ7R5A1B2C3D4E5F6G7H8J9", "labelType": { "id": "lbt_01HXZ6X9Y8W7V6U5T4S3R2Q1P0", "name": "webhooks" } },
          { "id": "lt_01HXZ8B2C3D4E5F6G7H8J9K0L1", "labelType": { "id": "lbt_01HXZ6X9Y8W7V6U5T4S3R2Q1P1", "name": "needs-docs" } }
        ]
      },
      "error": null
    }
  }
}
```

```json
{ "ticket_id": "th_01HXZ7QG4M2K8W5R9T3B6N1C0D", "tags": ["webhooks", "needs-docs"] }
```
