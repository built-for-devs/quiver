---
name: support-zendesk
description: "Adapter: Zendesk for the support interface. Load when an Artemis skill needs support and the workspace's integrations config names Zendesk. Not for direct use."
metadata:
  artemis-adapter-category: "support"
  artemis-adapter-tool: "zendesk"
  artemis-adapter-operations: "list_tickets, read_ticket, tag"
  artemis-adapter-connector: "Zendesk Support REST API, https://{subdomain}.zendesk.com/api/v2"
---

# Zendesk adapter for support

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `support` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it. Timestamps are ISO 8601 UTC strings. `limit` defaults to the config key `default_limit`, else 50. An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`.

| Operation | Inputs | Returns |
|---|---|---|
| `list_tickets` | `status` (open, pending, solved, any), `since`, `limit`, `cursor` (optional) | `{ tickets: [{ id, subject, status, requester_id, tags, created_at, updated_at, url }], next_cursor }` |
| `read_ticket` | `ticket_id` | `{ id, subject, status, requester: { id, name, email }, tags, url, messages: [{ id, author_role, body, created_at }] }` where `author_role` is customer, agent or bot |
| `tag` | `ticket_id`, `add` (list of strings), `remove` (list of strings, optional) | `{ ticket_id, tags }` |

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.support.zendesk`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Zendesk is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `subdomain` | The Zendesk account subdomain in `https://{subdomain}.zendesk.com` | every call |
| `ticket_url_template` | Agent-facing ticket link with `{id}` in place of the ticket id; when absent the adapter returns the ticket's API `url` field | `list_tickets`, `read_ticket` |
| `default_limit` | Page size when `limit` is not passed | `list_tickets` |

## Calls

### Auth

Header `Authorization: Bearer $ZENDESK_ACCESS_TOKEN` (an OAuth access token). The vendor documents API-token Basic auth (`{email_address}/token:{api_token}`) as deprecated and recommends OAuth bearer tokens. The token comes from the host's environment, never from config. Base URL `https://{subdomain}.zendesk.com/api/v2`.

Docs: https://developer.zendesk.com/api-reference/introduction/security-and-auth/

Status vocabulary: the adapter returns `open` for Zendesk `new`, `open` and `hold`; `pending` for `pending`; `solved` for `solved` and `closed`.

### `list_tickets`

`GET /api/v2/search/export` with `filter[type]=ticket`, `page[size]`, `page[after]` and a `query`. Do not put `type:` in `query`; the vendor documents that it causes an error.

- `status`: `open` adds `status:open`, `pending` adds `status:pending`, `solved` adds `status:solved`, `any` adds nothing.
- `since`: adds `updated>{since}` using an ISO 8601 timestamp with no spaces around the operator.
- `limit`: `page[size]` (the vendor documents a maximum of 1,000 and recommends 100; the adapter caps it at 100).
- `cursor`: the previous `meta.after_cursor`, passed as `page[after]`. The cursor expires one hour after it is returned.
- Response: each item in `results` maps `id`, `subject`, `status` (normalised as above), `requester_id`, `tags`, `created_at`, `updated_at`; `url` is built from `ticket_url_template` or taken from the ticket's `url`. `next_cursor` is `meta.after_cursor` when `meta.has_more` is true, else null. Results are ordered by `created_at` only.

Docs: https://developer.zendesk.com/api-reference/ticketing/ticket-management/search/ and https://developer.zendesk.com/api-reference/introduction/pagination/ and https://support.zendesk.com/hc/en-us/articles/4408886879258-Zendesk-Support-search-reference

### `read_ticket`

Three reads:

1. `GET /api/v2/tickets/{ticket_id}` for `id`, `subject`, `status`, `requester_id`, `tags`. The response does not include the comment thread.
2. `GET /api/v2/users/{requester_id}` for the requester's `id`, `name`, `email`.
3. `GET /api/v2/tickets/{ticket_id}/comments?include=users&page[size]=100&sort=created_at`. Follow `links.next` while `meta.has_more` is true. Each comment maps `id`, `plain_body` to `body`, `created_at`. `author_role` comes from the side-loaded user whose `id` equals the comment's `author_id`: role `end-user` is `customer`; `agent` and `admin` are `agent`. Comments with `public: false` are internal notes and are skipped.

Docs: https://developer.zendesk.com/api-reference/ticketing/tickets/tickets/ and https://developer.zendesk.com/api-reference/ticketing/users/users/ and https://developer.zendesk.com/api-reference/ticketing/tickets/ticket_comments/

### `tag`

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

1. `GET /api/v2/tickets/{ticket_id}` to read the ticket's current `updated_at`.
2. Add: `PUT /api/v2/tickets/{ticket_id}/tags` with body `{ "tags": [<add>], "updated_stamp": "<updated_at>", "safe_update": "true" }`. The response is `{ "tags": [<resulting tags>] }` with the resulting tags. A stale `updated_stamp` returns 409; read the ticket again and retry once.
3. Remove (when `remove` is passed): `DELETE /api/v2/tickets/{ticket_id}/tags` with body `{ "tags": [<remove>], "updated_stamp": "<updated_at read again with GET /api/v2/tickets/{ticket_id}>", "safe_update": "true" }`. The response is `{ "tags": [<resulting tags>] }`.
4. Return `{ ticket_id, tags }` from the last response.

The vendor documents that these endpoints cannot change tags on closed tickets. Return the vendor's error message in `detail` with `{ "error": "closed_ticket" }`.

Docs: https://developer.zendesk.com/api-reference/ticketing/ticket-management/tags/

## Rate limits

Requests per minute by plan: Team 200, Growth 400, Professional 400, Enterprise 700, Enterprise Plus 2,500, High Volume API add-on 2,500. The search export endpoint allows 100 requests per minute per account. Headers: `X-Rate-Limit`, `X-Rate-Limit-Remaining`; a 429 carries `Retry-After` in seconds. At the limit the adapter stops the operation and reports the `Retry-After` value.

Docs: https://developer.zendesk.com/api-reference/introduction/rate-limits/ and https://developer.zendesk.com/api-reference/ticketing/ticket-management/search/

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **409 on `tag`:** the ticket changed between the read and the write. Read it again and retry once, then report.
- **Closed ticket on `tag`:** the vendor documents that tags on closed tickets cannot be changed with these endpoints. Return `{ "error": "closed_ticket", "detail": "<vendor message>" }`.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

Fields this category returns: ticket ids, subjects, statuses, tags, timestamps, requester id, name and email, and message bodies from `read_ticket`. Never copied: internal notes (`public: false`), attachments, custom field values, and requester phone numbers or addresses.
