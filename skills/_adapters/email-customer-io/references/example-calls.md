# Customer.io example calls

Responses show the documented shape with invented values.

## create_sequence

Customer.io cannot create this from the interface's inputs, so the adapter returns the unsupported shape without calling the API.

```json
{
  "error": "unsupported",
  "detail": "Customer.io's App API cannot create campaigns or multi-step workflows; it only reads campaigns and edits the content of existing actions."
}
```

## send_to_list

Creates a one-time send to segment 42 and schedules it for 2026-12-03 15:00 UTC.

```bash
curl -X POST 'https://api.customer.io/v1/newsletters' \
  -H "Authorization: Bearer $CUSTOMERIO_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "type": "email",
    "name": "Webhook retries are now visible",
    "subject": "Webhook retries are now visible",
    "body": "<html><body><p>Retries now show in the delivery log.</p></body></html>",
    "body_plain": "Retries now show in the delivery log.",
    "from": "Acme <hello@example.com>",
    "recipients": { "and": [ { "or": [ { "segment": { "id": 42 } } ] } ] },
    "scheduled_at": 1796310000,
    "subscription_topic_id": 5
  }'
```

```json
{
  "newsletter": {
    "id": 118,
    "name": "Webhook retries are now visible",
    "type": "email",
    "content_ids": [301],
    "recipient_segment_ids": [42],
    "subscription_topic_id": 5,
    "tags": [],
    "scheduled_at": 1796310000,
    "sent_at": null,
    "send_state": "scheduled",
    "created": 1795900000,
    "updated": 1795900000,
    "deduplicate_id": "118:1795900000"
  }
}
```

```json
{
  "send_id": "118",
  "status": "scheduled",
  "url": null
}
```

## transactional

Sends one transactional email from template 7 with message data.

```bash
curl -X POST 'https://api.customer.io/v1/send/email' \
  -H "Authorization: Bearer $CUSTOMERIO_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "to": "dana@example.com",
    "identifiers": { "email": "dana@example.com" },
    "transactional_message_id": 7,
    "from": "Acme <hello@example.com>",
    "message_data": { "order_id": "ord_20481", "plan": "Team" }
  }'
```

```json
{
  "delivery_id": "RPILAgUBcRhIBqSfeiIwdIYJKxTY",
  "queued_at": 1795900123
}
```

```json
{
  "message_id": "RPILAgUBcRhIBqSfeiIwdIYJKxTY",
  "status": "queued"
}
```
