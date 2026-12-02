# Loops example calls

Responses show the documented shape with invented values.

## create_sequence

Loops cannot create this from the interface's inputs, so the adapter returns the unsupported shape without calling the API.

```json
{
  "error": "unsupported",
  "detail": "Loops workflows cannot be created with a trigger, timed steps and HTML email bodies through the API; content is accepted as LMX only."
}
```

## send_to_list

Loops cannot create this from the interface's inputs, so the adapter returns the unsupported shape without calling the API.

```json
{
  "error": "unsupported",
  "detail": "Loops campaign content is accepted as LMX only; HTML bodies cannot be submitted through the API."
}
```

## transactional

Sends one saved transactional email with data variables and an idempotency key.

```bash
curl -X POST 'https://app.loops.so/api/v1/transactional' \
  -H "Authorization: Bearer $LOOPS_API_KEY" \
  -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: 6f1d2c9e-3b7a-4f58-8a41-0d9e5c2b7a13' \
  -d '{
    "email": "dana@example.com",
    "transactionalId": "clfq6dinn000yl70fgwwyp82l",
    "addToAudience": false,
    "dataVariables": { "orderId": "ord_20481", "plan": "Team" }
  }'
```

```json
{
  "success": true
}
```

```json
{
  "message_id": null,
  "status": "accepted"
}
```
