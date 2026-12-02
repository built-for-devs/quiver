# Resend example calls

Responses show the documented shape with invented values.

## create_sequence

Resend cannot create this from the interface's inputs, so the adapter returns the unsupported shape without calling the API.

```json
{
  "error": "unsupported",
  "detail": "Resend automations start on an event and send saved templates; they cannot be created from inline step bodies and an audience."
}
```

## send_to_list

Creates a broadcast to a segment and schedules it.

```bash
curl -X POST 'https://api.resend.com/broadcasts' \
  -H "Authorization: Bearer $RESEND_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "segment_id": "78261eea-8f8b-4381-83c6-79fa7120f1cf",
    "from": "Acme <hello@example.dev>",
    "subject": "Webhook retries are now visible",
    "html": "<p>Hello {{{contact.first_name|there}}}, retries now show in the delivery log.</p>",
    "text": "Hello, retries now show in the delivery log.",
    "send": true,
    "scheduled_at": "2026-12-03T15:00:00.000Z"
  }'
```

```json
{
  "object": "broadcast",
  "id": "49a3999c-0ce1-4ea6-ab68-afcd6dc2e794"
}
```

```json
{
  "send_id": "49a3999c-0ce1-4ea6-ab68-afcd6dc2e794",
  "status": "scheduled",
  "url": null
}
```

## transactional

Sends one email from a published template with variables and an idempotency key.

```bash
curl -X POST 'https://api.resend.com/emails' \
  -H "Authorization: Bearer $RESEND_API_KEY" \
  -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: welcome-user-4821' \
  -d '{
    "from": "Acme <hello@example.dev>",
    "to": "dana@example.com",
    "template": {
      "id": "order-confirmation",
      "variables": { "ORDER_ID": "ord_20481", "PLAN": "Team" }
    }
  }'
```

```json
{
  "id": "5d3f0c1e-7a52-4b8e-9c1d-2f6a8b4e9d10"
}
```

```json
{
  "message_id": "5d3f0c1e-7a52-4b8e-9c1d-2f6a8b4e9d10",
  "status": "accepted"
}
```
