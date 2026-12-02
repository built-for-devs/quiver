---
name: support-intercom
description: "Adapter: Intercom for the support interface. Load when an Artemis skill needs support and the workspace's integrations config names Intercom. Not for direct use."
metadata:
  artemis-adapter-category: "support"
  artemis-adapter-tool: "intercom"
  artemis-adapter-operations: "list_tickets, read_ticket, tag"
  artemis-adapter-connector: "Intercom REST API, https://api.intercom.io (US), https://api.eu.intercom.io (EU), https://api.au.intercom.io (AU)"
---

# Intercom adapter for support

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `support` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it. Timestamps are ISO 8601 UTC strings. `limit` defaults to the config key `default_limit`, else 50. An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`.

| Operation | Inputs | Returns |
|---|---|---|
| `list_tickets` | `status` (open, pending, solved, any), `since`, `limit`, `cursor` (optional) | `{ tickets: [{ id, subject, status, requester_id, tags, created_at, updated_at, url }], next_cursor }` |
| `read_ticket` | `ticket_id` | `{ id, subject, status, requester: { id, name, email }, tags, url, messages: [{ id, author_role, body, created_at }] }` where `author_role` is customer, agent or bot |
| `tag` | `ticket_id`, `add` (list of strings), `remove` (list of strings, optional) | `{ ticket_id, tags }` |

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.support.intercom`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Intercom is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `api_base_url` | `https://api.intercom.io`, `https://api.eu.intercom.io` or `https://api.au.intercom.io`, matching the workspace's data region | every call |
| `api_version` | Value sent in the `Intercom-Version` header | every call |
| `admin_id` | Id of the Intercom admin recorded as the person applying or removing a tag | `tag` |
| `conversation_url_template` | Inbox link with `{id}` in place of the conversation id | `list_tickets`, `read_ticket` |
| `default_limit` | Page size when `limit` is not passed | `list_tickets` |

## Calls

### Auth

Header `Authorization: Bearer $INTERCOM_ACCESS_TOKEN`, plus `Intercom-Version: <api_version>`. The token comes from the host's environment, never from config. The token's reach is limited by the conversation access of the teammate it was issued to.

Docs: https://developers.intercom.com/docs/build-an-integration/learn-more/authentication/

Intercom calls tickets "conversations". Status vocabulary: Intercom `open` is `open`, `snoozed` is `pending`, `closed` is `solved`. The adapter treats `pending` as snoozed because Intercom has no pending state; the calling skill sees the same three values as with every support tool.

### `list_tickets`

`POST /conversations/search`.

- Body `query`: a composite `{ "operator": "AND", "value": [<filters>] }`. `since` adds `{ "field": "updated_at", "operator": ">", "value": <unix seconds> }`. `status` adds `{ "field": "state", "operator": "=", "value": "open" | "snoozed" | "closed" }` for open, pending and solved; `any` adds nothing. When only the date filter applies, send it as the single `query` filter.
- Body `pagination`: `{ "per_page": <limit, at most 150>, "starting_after": <cursor> }`. Intercom's default `per_page` is 20.
- Body `sort`: `{ "field": "updated_at", "order": "descending" }`.
- Response: each item in `conversations` maps `id`, `title` (falls back to `source.subject`) to `subject`, `state` (normalised as above) to `status`, the first `contacts.contacts[].id` to `requester_id`, the names of `tags.tags[]` to `tags`, `created_at` and `updated_at` (unix seconds, converted to ISO 8601 UTC). `url` is built from `conversation_url_template`. `next_cursor` is `pages.next.starting_after`, null when `pages.next` is absent.

Docs: https://developers.intercom.com/docs/references/rest-api/api.intercom.io/conversations/searchconversations

### `read_ticket`

1. `GET /conversations/{ticket_id}?display_as=plaintext` for `id`, `title`, `state`, `tags`, `contacts`, `source` and `conversation_parts`. Without `page`, the response returns the 500 most recent parts; to read every part, pass `page` and `per_page` (1 to 500) and follow `conversation_parts.pages.next`.
2. `GET /contacts/{contact_id}` for the first contact: `id`, `name`, `email`. A 410 means the contact was merged; follow the canonical contact named in the `Link` header.
3. Messages: `source` is the first message (author `source.author`, body `source.body`, time the conversation's `created_at`, id the conversation id). Each `conversation_parts` entry whose `part_type` is `comment` is one message (`id`, `body`, `created_at`). `author_role` from the author `type`: `user` and `lead` are `customer`; `admin` is `agent`; `bot` is `bot`. Parts of other types are skipped.

Docs: https://developers.intercom.com/docs/references/rest-api/api.intercom.io/conversations/retrieveconversation and https://developers.intercom.com/docs/references/rest-api/api.intercom.io/contacts/showcontact and https://developers.intercom.com/docs/references/2.11/rest-api/api.intercom.io/models/conversation_part_author

### `tag`

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

1. Add, for each name in `add`: `POST /tags` with `{ "name": "<name>" }`. The vendor documents this as create-or-find (names are case-insensitive, at most 191 characters) and it returns the tag `id`. Then `POST /conversations/{ticket_id}/tags` with `{ "id": "<tag id>", "admin_id": "<admin_id>" }`.
2. Remove, for each name in `remove`: `GET /tags` and match the name to get the tag `id` (a name with no match is skipped), then `DELETE /conversations/{ticket_id}/tags/{tag_id}` with body `{ "admin_id": "<admin_id>" }`.
3. Read the conversation again with `GET /conversations/{ticket_id}` and return `{ ticket_id, tags }` from its `tags`.

Docs: https://developers.intercom.com/docs/references/rest-api/api.intercom.io/conversations/attachtagtoconversation and https://developers.intercom.com/docs/references/rest-api/api.intercom.io/conversations/detachtagfromconversation and https://developers.intercom.com/docs/references/rest-api/api.intercom.io/tags/createtag and https://developers.intercom.com/docs/references/rest-api/api.intercom.io/tags/listtags

## Rate limits

Private apps: 10,000 calls per minute per workspace, shared by every private app in it. Public apps: 10,000 per minute per app. The workspace limit across all apps is 25,000 per minute. The per-minute limit is enforced in 10-second windows. Headers on authenticated responses: `X-RateLimit-Limit` (the per-window limit), `X-RateLimit-Remaining`, `X-RateLimit-Reset` (UNIX timestamp for the window end). A 429 has the code `rate_limit_exceeded` and sometimes lacks these headers. At the limit the adapter stops the operation and reports the reset time when the header is present.

Docs: https://developers.intercom.com/docs/references/rest-api/errors/rate-limiting

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **403:** the vendor documents 403 on a conversation read as a plan restriction. Report it as a refused permission.
- **404 on `tag`:** the conversation (`not_found`) or the tag (`tag_not_found`) does not exist. Return the error with that code.
- **422:** invalid search filter or pagination parameter. Report the vendor's message and stop.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

Fields this category returns: conversation ids, subjects, states, tag names, timestamps, contact id, name and email, and message bodies from `read_ticket`. Never copied: internal note bodies, attachments, contact attributes beyond name and email, or linked ticket details.
