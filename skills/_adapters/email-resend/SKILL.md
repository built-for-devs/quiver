---
name: email-resend
description: "Adapter: Resend for the email interface. Load when an Artemis skill needs email and the workspace's integrations config names resend. Not for direct use."
metadata:
  artemis-adapter-category: "email"
  artemis-adapter-tool: "resend"
  artemis-adapter-operations: "create_sequence, send_to_list, transactional"
  artemis-adapter-connector: "Resend REST API, https://api.resend.com"
---

# Resend adapter for email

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

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.email.resend`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Resend is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `from_address` | The sender, with an optional display name, on a verified Resend domain, for example `Acme <hello@example.dev>` | `transactional` |

## Calls

### Auth

Header `Authorization: Bearer $RESEND_API_KEY` and `Content-Type: application/json`. Base URL `https://api.resend.com`; HTTPS only.

Docs: https://resend.com/docs/api-reference/introduction

### create_sequence

Not supported by Resend's API: an automation is created with `POST /automations` from a trigger step that starts on an event name (`config.event_name`) and `send_email` steps that each reference a saved template (`config.template.id`). The interface passes inline bodies and an audience, and the automation API has no step that takes inline subject or body and no audience-wide trigger. Return `{ "error": "unsupported", "detail": "Resend automations start on an event and send saved templates; they cannot be created from inline step bodies and an audience." }`.

Docs: https://resend.com/docs/api-reference/automations/create-automation and https://resend.com/docs/dashboard/automations/steps

### send_to_list

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

`POST /broadcasts` with `send: true`. One call creates the broadcast and sends or schedules it.

| Interface input | Resend field |
|---|---|
| `audience_id` | `segment_id` (the docs state audiences are now called segments; the create page documents `segment_id`, not `audience_id`) |
| `from` | `from` (required) |
| `subject` | `subject` (required) |
| `body_html` | `html` |
| `body_text` | `text` (when omitted Resend generates it from the HTML) |
| `schedule_at` | `scheduled_at` (ISO 8601 or natural language; documented as requiring `send: true`) |

The response is `{ "object": "broadcast", "id": "<uuid>" }`. Return `send_id` = `id`. The API returns no status and no URL on this call, so `status` is adapter-assigned: `scheduled` when `schedule_at` was passed, else `accepted`. `url` is `null`. Contact properties such as `{{{contact.first_name|there}}}` work inside the HTML of a broadcast. A broadcast created through the API can be sent through `POST /broadcasts/{id}/send`; this adapter does not use that call.

Docs: https://resend.com/docs/api-reference/broadcasts/create-broadcast and https://resend.com/docs/api-reference/broadcasts/send-broadcast

### transactional

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

`POST /emails`.

| Interface input | Resend field |
|---|---|
| `to` | `to` (one address; the API accepts up to 50) |
| `template_id` | `template.id` (id or alias of a published template). With `template`, `html` and `text` must not be sent. |
| `data` | `template.variables` (object; keys are letters, numbers and underscores, 50 characters at most; reserved keys `FIRST_NAME`, `LAST_NAME`, `EMAIL`, `UNSUBSCRIBE_URL`; string values 2,000 characters at most). Ignored with inline content. |
| `subject` | `subject` (required) |
| `body_html` | `html` |
| `body_text` | `text` |
| `idempotency_key` | header `Idempotency-Key` (1 to 256 characters; Resend keeps keys for 24 hours) |
| config `from_address` | `from` (required) |

The response is `{ "id": "<uuid>" }`. Return `message_id` = `id` and `status` = `accepted` (adapter-assigned; the call returns only an id). Reusing a key with a changed body returns 409 `invalid_idempotent_request`; a request in flight with the same key returns 409 `concurrent_idempotent_requests`.

Docs: https://resend.com/docs/api-reference/emails/send-email

## Rate limits

10 requests per second per team, shared across the team's API keys. Responses carry `ratelimit-limit`, `ratelimit-remaining`, `ratelimit-reset` and `retry-after`. At the limit the API returns 429 `rate_limit_exceeded`: stop, read `retry-after`, and report it to the caller. Sending quotas return 429 `daily_quota_exceeded` (Free plan, resets at midnight UTC) or `monthly_quota_exceeded`; report them and stop.

Docs: https://resend.com/docs/api-reference/rate-limit

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.

Resend error codes the adapter reports by name (each with its HTTP status): `missing_api_key` 401; `restricted_api_key` 401 or 403; `invalid_permission` 403; `validation_error` 400, 401 or 403 (for example "Domain is not verified"); `invalid_idempotency_key` 400; `concurrent_idempotent_requests` 409; `invalid_idempotent_request` 409; `missing_required_field` 422; `invalid_parameter` 422; `rate_limit_exceeded`, `daily_quota_exceeded`, `monthly_quota_exceeded` 429; `application_error` 500; `service_unavailable` 503. A 403 on a broadcast can also mean the contact quota is exceeded.

Docs: https://resend.com/docs/api-reference/errors

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns send ids, adapter-assigned statuses and a url when the API gives one. It never copies message bodies, recipient addresses beyond the one the calling skill passed, or template variable values.
