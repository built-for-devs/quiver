---
name: email-loops
description: "Adapter: Loops for the email interface. Load when an Artemis skill needs email and the workspace's integrations config names loops. Not for direct use."
metadata:
  artemis-adapter-category: "email"
  artemis-adapter-tool: "loops"
  artemis-adapter-operations: "create_sequence, send_to_list, transactional"
  artemis-adapter-connector: "Loops REST API, https://app.loops.so/api"
---

# Loops adapter for email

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

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.email.loops`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Loops is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `add_to_audience` | `true` to create a Loops contact for the recipient when none exists; `false` or absent to send only to existing contacts | `transactional` |

## Calls

### Auth

Header `Authorization: Bearer $LOOPS_API_KEY` and `Content-Type: application/json`. Base URL `https://app.loops.so/api`. Keys are created in Settings > API in Loops. `GET /v1/api-key` tests a key.

Docs: https://loops.so/docs/api-reference/intro

### create_sequence

Not supported by Loops' API: `POST /v1/workflows` creates a draft with only a blank trigger and an exit node, the node-create endpoint cannot create trigger nodes and gives new nodes default settings with no per-node fields, and email content is set only as LMX (Loops' own markup, not HTML) through the email message endpoint. The interface passes HTML bodies, delays and an audience. Return `{ "error": "unsupported", "detail": "Loops workflows cannot be created with a trigger, timed steps and HTML email bodies through the API; content is accepted as LMX only." }`.

Docs: https://loops.so/docs/api-reference/create-workflow and https://loops.so/docs/api-reference/create-workflow-node

### send_to_list

Not supported by Loops' API: `POST /v1/campaigns` creates a draft campaign and `POST /v1/campaigns/{campaignId}` sets the mailing list and schedule, but the email body is set through `POST /v1/email-messages/{emailMessageId}` in the `lmx` field. LMX has no raw HTML passthrough and no documented way to submit HTML. The interface passes `body_html`. Return `{ "error": "unsupported", "detail": "Loops campaign content is accepted as LMX only; HTML bodies cannot be submitted through the API." }`.

Docs: https://loops.so/docs/api-reference/update-email-message and https://loops.so/docs/creating-emails/lmx

### transactional

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

`POST /v1/transactional`. Supported with `template_id`. When the caller passes inline `subject`, `body_html` and `body_text` instead, return `{ "error": "unsupported", "detail": "Loops sends transactional email from a saved transactional template (transactionalId); inline content is not accepted." }`.

| Interface input | Loops field |
|---|---|
| `to` | `email` (required) |
| `template_id` | `transactionalId` (required) |
| `data` | `dataVariables` (values must be string or number; optional variables can be omitted or set to `""`; array variables need an array) |
| `idempotency_key` | header `Idempotency-Key` (a unique string, 100 characters at most; Loops recommends a V4 UUID). Reusing a key within 24 hours returns 409. |
| config `add_to_audience` | `addToAudience` |

The response is `{ "success": true }` with no message id. Return `message_id` = `null` and `status` = `accepted` (adapter-assigned). On 409 return `status` = `duplicate` and treat the earlier send as the one that counts.

Docs: https://loops.so/docs/api-reference/send-transactional-email

## Rate limits

10 requests per second per team. Responses include `x-ratelimit-limit` and `x-ratelimit-remaining`. At the limit the API returns 429; Loops recommends exponential backoff and names no `Retry-After` header. Stop and report the limit. The content endpoints (campaigns, workflows, transactional email management and others) have a separate limit of 60 requests per 60 seconds per team; this adapter does not call them.

Docs: https://loops.so/docs/api-reference/intro

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.

Loops statuses on `POST /v1/transactional`: 400 with `success: false` and a `message` (variants add `error.path` and `error.message` or `error.reason`, and for data variable errors the `transactionalId`); 404 when the transactional email does not exist; 405 for a wrong method; 409 for a reused idempotency key, with `success: false` and a `message`. Report the `message` text.

Docs: https://loops.so/docs/api-reference/send-transactional-email

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns a status and, when the API gives one, an id. It never copies message bodies, recipient addresses beyond the one the calling skill passed, or data variable values.
