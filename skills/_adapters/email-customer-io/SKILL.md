---
name: email-customer-io
description: "Adapter: Customer.io for the email interface. Load when an Artemis skill needs email and the workspace's integrations config names customer-io. Not for direct use."
metadata:
  artemis-adapter-category: "email"
  artemis-adapter-tool: "customer-io"
  artemis-adapter-operations: "create_sequence, send_to_list, transactional"
  artemis-adapter-connector: "Customer.io App API, https://api.customer.io (US) or https://api-eu.customer.io (EU)"
---

# Customer.io adapter for email

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `email` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `create_sequence` | `name`, `steps` (list of `{ subject, body_html, body_text, delay_days }`), `audience_id` | `{ sequence_id, status, url }` where `status` is draft or active |
| `send_to_list` | `audience_id`, `from`, `subject`, `body_html`, `body_text`, `schedule_at` (optional) | `{ send_id, status, url }` |
| `transactional` | `to`, `template_id` or (`subject`, `body_html`, `body_text`), `data` (object, optional), `idempotency_key` | `{ message_id, status }` |

An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.email.customer-io`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Customer.io is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `region` | `us` for `https://api.customer.io` or `eu` for `https://api-eu.customer.io` | all |
| `from_address` | A verified sender, with an optional display name, for example `Acme <hello@example.com>`; when absent the call omits `from` and Customer.io applies the template or workspace default | `transactional` |
| `subscription_topic_id` | The integer id of the subscription topic, set when the workspace has a subscription center enabled | `send_to_list` |

## Calls

### Auth

Header `Authorization: Bearer $CUSTOMERIO_API_KEY` (a private key starting `sk_`) and `Content-Type: application/json`. Use the base URL for the configured `region`. A service-account token (`sa_live_`) also needs the header `X-Workspace-Id` with the numeric workspace id; a workspace private key does not.

Docs: https://docs.customer.io/integrations/api/app/ and https://docs.customer.io/files/journeys-app.json

### create_sequence

Not supported by Customer.io's API: the App API campaigns group only reads campaigns and updates the content of existing campaign actions (`GET /v1/campaigns`, `GET /v1/campaigns/{campaign_id}`, `GET` and `PUT /v1/campaigns/{campaign_id}/actions/{action_id}`); no endpoint creates a campaign or its steps. Return `{ "error": "unsupported", "detail": "Customer.io's App API cannot create campaigns or multi-step workflows; it only reads campaigns and edits the content of existing actions." }`.

Docs: https://docs.customer.io/integrations/api/app/ and https://docs.customer.io/files/journeys-app.json

### send_to_list

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

`POST /v1/newsletters` (Customer.io calls a one-time send a newsletter). One call creates the one-time send and sends it, schedules it, or leaves a draft.

| Interface input | Customer.io field |
|---|---|
| `audience_id` | `recipients`: `{ "and": [ { "or": [ { "segment": { "id": <audience_id> } } ] } ] }`. `audience_id` is a Customer.io segment id (integer). |
| `from` | `from`, format `Name <email@domain.com>`, an address from the workspace's sender identities. Without it Customer.io uses the oldest verified sending address. |
| `subject` | `subject` (required) |
| `body_html` | `body` (required; standard HTML and CSS only, no Design Studio syntax) |
| `body_text` | `body_plain` (overrides the generated plain text) |
| `schedule_at` | `scheduled_at` as a Unix timestamp in seconds, after the current time. When absent, send `send_now: true`. The two fields cannot be combined. |
| none | `type`: `email` (required); `name` (required, 190 characters at most): the subject truncated to 190 characters |
| config `subscription_topic_id` | `subscription_topic_id` (required when a subscription center is enabled) |

The request must be under 1 MB. The response is `{ "newsletter": { "id", "name", "type", "send_state", "scheduled_at", "sent_at", "recipient_segment_ids", "content_ids" } }` (more fields are returned). Return `send_id` = `newsletter.id` as a string and `status` = `newsletter.send_state` (one of `drafted`, `scheduled`, `sending`, `sent`, `paused`, `stopped`, `failed`, `awaiting_winner`). The response has no URL, so `url` is `null`. If a recipient segment is still building, the request is accepted and the send is held, reporting `sending` or `scheduled`. The documentation describes no idempotency key for this endpoint: after a timeout with no response, do not repeat the call; report the failure to the caller. No endpoint edits a one-time send's name or audience.

Docs: https://docs.customer.io/integrations/api/app/tag/newsletters/createNewsletter/

### transactional

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

`POST /v1/send/email`.

| Interface input | Customer.io field |
|---|---|
| `to` | `to` (required; up to 15 recipients across `to`, `cc`, `bcc`) and `identifiers`: `{ "email": <to> }` (required; exactly one of `id`, `email`, `cio_id`) |
| `template_id` | `transactional_message_id` (the numeric template id or the trigger name). Omitting it attributes metrics to id 1. |
| `data` | `message_data` (referenced in the template as `{{trigger.<key>}}`) |
| `subject` | `subject` (required when the message has no template content) |
| `body_html` | `body` (required when the message has no template content) |
| `body_text` | `body_plain` |
| config `from_address` | `from` (must be a verified sender) |
| `idempotency_key` | not sent: the documentation lists no idempotency header on this endpoint |

The response is `{ "delivery_id", "queued_at" }` (Unix seconds; `send_at` appears only for a scheduled send). Return `message_id` = `delivery_id` and `status` = `queued` (adapter-assigned). Because the endpoint takes no idempotency key, do not repeat a send that returned no response; report the failure to the caller. Request size limit 2,548 KB; attachments are not used.

Docs: https://docs.customer.io/integrations/api/app/tag/send-messages/sendEmail/

## Rate limits

10 requests per second on most App API endpoints, including `POST /v1/newsletters`; at the limit the API returns 429 and the `Retry-After` header gives the seconds to wait. Transactional messages are documented as not rate limited. The API-triggered broadcast endpoint has its own limit of one request per 10 seconds per workspace; this adapter does not call it. At a 429, stop, read `Retry-After` and report it to the caller.

Docs: https://docs.customer.io/integrations/api/app/ and https://docs.customer.io/integrations/api/app/tag/newsletters/createNewsletter/

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.

Customer.io statuses on the calls above: `POST /v1/newsletters` returns 400 (no valid channel, no recipients, malformed body) and 422 (missing or invalid `subscription_topic_id`, invalid or unverified `from`, both `from` and `from_id`, missing content fields). `POST /v1/send/email` returns 400 (malformed request or attachment not base64; the body is `{ "meta": { "error": "<text>" } }`), 403 for an unrecognized attachment type, and 413 for an oversized attachment. Report the error text.

Docs: https://docs.customer.io/integrations/api/app/tag/newsletters/createNewsletter/ and https://docs.customer.io/integrations/api/app/tag/send-messages/sendEmail/

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns send ids and states. It never copies message bodies, recipient addresses beyond the one the calling skill passed, or message data values.
