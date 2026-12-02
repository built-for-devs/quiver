---
name: crm-attio
description: "Adapter: Attio for the crm interface. Load when an Artemis skill needs crm and the workspace's integrations config names Attio. Not for direct use."
metadata:
  artemis-adapter-category: "crm"
  artemis-adapter-tool: "attio"
  artemis-adapter-operations: "upsert_contact, upsert_company, find, list_by_stage"
  artemis-adapter-connector: "Attio REST API v2 (https://api.attio.com), Bearer token in $ATTIO_TOKEN"
---

# Attio adapter for crm

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `crm` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `upsert_contact` | `email` (the match key), `name`, `role`, `company_domain`, `stage`, `source`, `notes` (optional) | `{ id, created, url }` |
| `upsert_company` | `domain` (the match key), `name`, `stage`, `source`, `notes` (optional) | `{ id, created, url }` |
| `find` | `kind` (`contact` or `company`) and one of `email`, `domain`, `name` | `{ matches: [ { id, kind, email, domain, name, stage, url } ] }`, empty list when none |
| `list_by_stage` | `kind`, `stage`, `limit` (default 50), `cursor` (optional) | `{ records: [ { id, kind, email, domain, name, stage, url } ], next_cursor }`, `next_cursor` null at the end |

`stage` values are the workspace's own, listed in the mapping. An upsert never lowers a record's stage unless the caller says so, never blanks a field the caller did not send, and returns `created: true` only when it made a new record.

An upsert runs only when the calling skill has a decision answered yes where `artemis:conventions` requires one. The adapter never decides.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.crm.attio`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Attio is connected but not mapped. Run `/artemis:onboarding` to map its fields."

Keys the adapter reads:

| Key | Holds |
|---|---|
| `contact_object` | Object slug or id for contacts (a person object, `people` in a standard workspace). |
| `company_object` | Object slug or id for companies (`companies` in a standard workspace). |
| `contact_fields.email` | Slug of the email-address attribute used as the match key (`email_addresses` on the standard person object). |
| `contact_fields.name` | Slug of the personal-name attribute. |
| `contact_fields.role` | Slug of the text attribute that holds the role. |
| `contact_fields.company` | Slug of the record-reference attribute that links a contact to a company. |
| `contact_fields.stage`, `contact_fields.source`, `contact_fields.notes` | Slugs of the stage, source and notes attributes on contacts. |
| `company_fields.domain` | Slug of the domain attribute used as the match key (`domains` on the standard company object). |
| `company_fields.name`, `company_fields.stage`, `company_fields.source`, `company_fields.notes` | Slugs on companies. |
| `stage.type` | `select` or `status`: the attribute type of the stage attributes. Both are written and filtered by option title. |
| `stage.order` | The workspace's stage titles from lowest to highest, exactly as Attio spells them. |

A mapped field the workspace left out is skipped on write and returned as null on read.

## Auth

Header `Authorization: Bearer $ATTIO_TOKEN`, plus `Content-Type: application/json` on requests with a body. The token is a workspace API key or an OAuth access token. Scopes: `record_permission:read-write` and `object_configuration:read` for upserts, `record_permission:read` and `object_configuration:read` for queries. Both token levels, `workspace` and `user`, are accepted by these endpoints.

Docs: https://docs.attio.com/rest-api/guides/authentication

## Calls

Base URL `https://api.attio.com`. Attio's upsert response does not say whether the record already existed, so each upsert starts with a query on the match key and the adapter derives `created` from that query.

Attio also publishes a hosted MCP server at `https://mcp.attio.com/mcp` with tools `search-records`, `list-records`, `upsert-record` and `list-attribute-definitions`. This adapter uses the REST endpoints below because they expose the match behavior and the response fields the interface needs.

Docs: https://docs.attio.com/mcp/overview

### `upsert_contact`

1. Query for an existing record: `POST /v2/objects/{contact_object}/records/query` with body `{ "filter": { "<contact_fields.email>": "<email>" }, "limit": 1 }`. A non-empty `data` array means the record exists; keep its current stage from `values.<contact_fields.stage>[0]` (`option.title` for `select`, `status.title` for `status`).
2. Build `data.values` from the fields the caller sent and that the mapping names:
   - `<contact_fields.email>`: `["<email>"]`
   - `<contact_fields.name>`: with two or more words, `{ "first_name": "<all words but the last>", "last_name": "<last word>", "full_name": "<name>" }` (the object form needs all three properties); with one word, the plain string (text without a comma is read as a first name)
   - `<contact_fields.role>`, `<contact_fields.source>`, `<contact_fields.notes>`: the string
   - `<contact_fields.stage>`: the option title as a string, omitted when it ranks below the current stage in `stage.order` and the caller did not ask to lower it
   - `<contact_fields.company>` when `company_domain` is sent: `[ { "target_object": "<company_object>", "target_record_reference": { "match": { "<company_fields.domain>": ["<company_domain>"] }, "if_unmatched": "ignore", "if_multiple_matches": "error" } } ]`. With `if_unmatched: "ignore"` a missing company leaves the link empty and creates nothing.
3. Upsert: `PUT /v2/objects/{contact_object}/records?matching_attribute=<contact_fields.email>` with body `{ "data": { "values": <the object built in step 2> } }`.
4. Return `{ id: data.id.record_id, created: <step 1 found nothing>, url: data.web_url }`.

The match attribute may be non-unique, but a value that matches more than one record is rejected; the mapping names a unique attribute. A multiselect match attribute such as `email_addresses` adds new values and keeps existing ones.

Docs: https://docs.attio.com/rest-api/endpoint-reference/records/upsert-a-record and https://docs.attio.com/rest-api/attribute-types/attribute-types-record-reference

### `upsert_company`

1. Query: `POST /v2/objects/{company_object}/records/query` with `{ "filter": { "<company_fields.domain>": { "domain": { "$eq": "<domain>" } } }, "limit": 1 }`.
2. Build `data.values`: `<company_fields.domain>`: `["<domain>"]`; name, source and notes as strings; stage as the option title under the same never-lower rule.
3. Upsert: `PUT /v2/objects/{company_object}/records?matching_attribute=<company_fields.domain>` with `{ "data": { "values": <the object built in step 2> } }`.
4. Return `{ id: data.id.record_id, created, url: data.web_url }`.

On the standard company object `domains` is unique and `name` is not, so `domains` is the match attribute.

Docs: https://docs.attio.com/rest-api/endpoint-reference/records/upsert-a-record and https://docs.attio.com/rest-api/attribute-types/attribute-types-domain

### `find`

`POST /v2/objects/{contact_object or company_object}/records/query` with `{ "filter": <filter>, "limit": 50 }`. The filter by input:

| Input | Filter |
|---|---|
| `email` (contact) | `{ "<contact_fields.email>": "<email>" }` |
| `domain` (company) | `{ "<company_fields.domain>": { "domain": { "$eq": "<domain>" } } }` |
| `name` (contact) | `{ "<contact_fields.name>": "<name>" }` (matches `full_name` exactly) |
| `name` (company) | `{ "<company_fields.name>": "<name>" }` (exact match) |

Map each item in `data` with the record mapping below. An empty `data` array returns `{ matches: [] }`.

Docs: https://docs.attio.com/rest-api/endpoint-reference/records/list-records and https://docs.attio.com/rest-api/guides/filtering-and-sorting

### `list_by_stage`

`POST /v2/objects/{object}/records/query` with `{ "filter": { "<fields.stage>": "<stage>" }, "limit": <limit>, "offset": <offset> }`. The endpoint paginates by limit and offset (default limit 500, default offset 0). The interface `cursor` is the offset as a string; an absent cursor means offset 0. Keep `limit` and `filter` the same across pages. When the page holds fewer records than `limit`, `next_cursor` is null; otherwise it is the string of `offset + limit`.

Docs: https://docs.attio.com/rest-api/endpoint-reference/records/list-records and https://docs.attio.com/rest-api/guides/pagination

### Record mapping

Each Attio record maps to an interface record:

| Interface field | Attio source |
|---|---|
| `id` | `id.record_id` |
| `email` | `values.<contact_fields.email>[0].email_address` (null for companies) |
| `domain` | `values.<company_fields.domain>[0].domain` (null for contacts) |
| `name` | `values.<contact_fields.name>[0].full_name` for contacts, `values.<company_fields.name>[0].value` for companies |
| `stage` | `values.<fields.stage>[0].option.title` for `select`, `.status.title` for `status`; null when the array is empty |
| `url` | `web_url` |

Every value is an array; the active value has `active_until: null`.

## Rate limits

Attio documents 100 read requests per second and 25 write requests per second. It may lower these during incidents or for specific high-volume endpoints. A rejected request returns 429 with a `Retry-After` header holding the date the limit resets, usually the next second; the server did not process the request, so it is safe to retry after that time.

Docs: https://docs.attio.com/rest-api/guides/rate-limiting

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). A 403 from the upsert endpoint has `type: "auth_error"`, `code: "unauthorized"`.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time from `Retry-After`.
- **Not found:** return an empty result, never a guessed one. An upsert 404 (`invalid_request_error`, `not_found`) means the object slug in the mapping is wrong: stop and name the key.
- **400:** body has `status_code`, `type: "invalid_request_error"`, `code` and `message`. Documented codes on upsert: `value_not_found` (for example an unknown stage title or a missing match attribute), `validation_type`, `duplicate_values`, `multiple_match_results` (the match value hits more than one record), `limit_reached`, `merge_in_progress`. Report `code` and `message`; do not retry with changed data.
- **409:** body has the same shape. Documented codes: `concurrent_write_conflict` (another request changed the record during validation; re-run the query and the upsert once), `multiple_match_results`, `uniqueness_conflict`. Report `code` and `message`.

Docs: https://docs.attio.com/rest-api/endpoint-reference/records/upsert-a-record

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.
