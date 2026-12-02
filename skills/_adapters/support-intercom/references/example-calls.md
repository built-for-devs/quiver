Responses show the documented shape with invented values.

## list_tickets

Lists open conversations updated since 2026-11-20T00:00:00Z (unix 1763596800), 25 per page.

```bash
curl -s -X POST "https://api.intercom.io/conversations/search" \
  -H "Authorization: Bearer $INTERCOM_ACCESS_TOKEN" \
  -H "Intercom-Version: 2.14" \
  -H "Content-Type: application/json" \
  -d '{
    "query": {
      "operator": "AND",
      "value": [
        { "field": "updated_at", "operator": ">", "value": 1763596800 },
        { "field": "state", "operator": "=", "value": "open" }
      ]
    },
    "pagination": { "per_page": 25 },
    "sort": { "field": "updated_at", "order": "descending" }
  }'
```

```json
{
  "type": "conversation.list",
  "total_count": 41,
  "conversations": [
    {
      "type": "conversation",
      "id": "215471900123",
      "title": "Webhook deliveries stopped after key rotation",
      "state": "open",
      "created_at": 1763457242,
      "updated_at": 1764088811,
      "contacts": { "type": "contact.list", "contacts": [ { "type": "contact", "id": "6762f0d01bb69f9f2193bb7d" } ] },
      "tags": { "type": "tag.list", "tags": [ { "type": "tag", "id": "7522907", "name": "webhooks" } ] },
      "source": { "type": "conversation", "subject": "Webhook deliveries stopped", "body": "<p>Our webhooks stopped arriving.</p>" }
    }
  ],
  "pages": {
    "type": "pages",
    "page": 1,
    "per_page": 25,
    "total_pages": 2,
    "next": { "page": 2, "starting_after": "WzE3NjQwODg4MTEwMDAsMjE1NDcxOTAwMTIzLDJd" }
  }
}
```

```json
{
  "tickets": [
    {
      "id": "215471900123",
      "subject": "Webhook deliveries stopped after key rotation",
      "status": "open",
      "requester_id": "6762f0d01bb69f9f2193bb7d",
      "tags": ["webhooks"],
      "created_at": "2025-11-18T09:14:02Z",
      "updated_at": "2025-11-25T16:40:11Z",
      "url": "https://app.intercom.com/a/inbox/abc123/inbox/conversation/215471900123"
    }
  ],
  "next_cursor": "WzE3NjQwODg4MTEwMDAsMjE1NDcxOTAwMTIzLDJd"
}
```

## read_ticket

Reads conversation 215471900123 as plain text, then its first contact. Two requests.

```bash
curl -s "https://api.intercom.io/conversations/215471900123?display_as=plaintext" \
  -H "Authorization: Bearer $INTERCOM_ACCESS_TOKEN" \
  -H "Intercom-Version: 2.14"

curl -s "https://api.intercom.io/contacts/6762f0d01bb69f9f2193bb7d" \
  -H "Authorization: Bearer $INTERCOM_ACCESS_TOKEN" \
  -H "Intercom-Version: 2.14"
```

```json
{
  "conversation": {
    "type": "conversation",
    "id": "215471900123",
    "title": "Webhook deliveries stopped after key rotation",
    "state": "open",
    "created_at": 1763457242,
    "updated_at": 1764088811,
    "contacts": { "type": "contact.list", "contacts": [ { "type": "contact", "id": "6762f0d01bb69f9f2193bb7d" } ] },
    "tags": { "type": "tag.list", "tags": [ { "type": "tag", "id": "7522907", "name": "webhooks" } ] },
    "source": {
      "type": "conversation",
      "subject": "Webhook deliveries stopped",
      "body": "Our webhooks stopped arriving after we rotated the signing key.",
      "author": { "type": "user", "id": "6762f0d01bb69f9f2193bb7d", "name": "Dana Okafor", "email": "dana@example.com" }
    },
    "conversation_parts": {
      "type": "conversation_part.list",
      "total_count": 2,
      "conversation_parts": [
        { "type": "conversation_part", "id": "9001", "part_type": "comment", "body": "Thanks Dana. Can you confirm the new key is set on the receiving endpoint?", "created_at": 1763460313, "author": { "type": "admin", "id": "780", "name": "Priya Raman" } },
        { "type": "conversation_part", "id": "9002", "part_type": "note", "body": "Internal: check the endpoint secret.", "created_at": 1763460400, "author": { "type": "admin", "id": "780", "name": "Priya Raman" } }
      ]
    }
  },
  "contact": { "type": "contact", "id": "6762f0d01bb69f9f2193bb7d", "name": "Dana Okafor", "email": "dana@example.com", "role": "user" }
}
```

```json
{
  "id": "215471900123",
  "subject": "Webhook deliveries stopped after key rotation",
  "status": "open",
  "requester": { "id": "6762f0d01bb69f9f2193bb7d", "name": "Dana Okafor", "email": "dana@example.com" },
  "tags": ["webhooks"],
  "url": "https://app.intercom.com/a/inbox/abc123/inbox/conversation/215471900123",
  "messages": [
    { "id": "215471900123", "author_role": "customer", "body": "Our webhooks stopped arriving after we rotated the signing key.", "created_at": "2025-11-18T09:14:02Z" },
    { "id": "9001", "author_role": "agent", "body": "Thanks Dana. Can you confirm the new key is set on the receiving endpoint?", "created_at": "2025-11-18T10:05:13Z" }
  ]
}
```

## tag

Adds the tag `needs-docs` to conversation 215471900123 as admin 780. Run only on a decision answered yes or by the calling skill's declared carry-out. Two requests, then a read.

```bash
curl -s -X POST "https://api.intercom.io/tags" \
  -H "Authorization: Bearer $INTERCOM_ACCESS_TOKEN" \
  -H "Intercom-Version: 2.14" \
  -H "Content-Type: application/json" \
  -d '{"name": "needs-docs"}'

curl -s -X POST "https://api.intercom.io/conversations/215471900123/tags" \
  -H "Authorization: Bearer $INTERCOM_ACCESS_TOKEN" \
  -H "Intercom-Version: 2.14" \
  -H "Content-Type: application/json" \
  -d '{"id": "7522944", "admin_id": "780"}'
```

```json
{ "type": "tag", "id": "7522944", "name": "needs-docs", "applied_at": 1764090000, "applied_by": { "type": "admin", "id": "780" } }
```

```json
{ "ticket_id": "215471900123", "tags": ["webhooks", "needs-docs"] }
```
