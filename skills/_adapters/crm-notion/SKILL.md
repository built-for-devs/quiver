---
name: crm-notion
description: "Adapter: a Notion database used as a CRM, for the crm interface. Load when an Artemis skill needs crm and the workspace's integrations config names notion. Not for direct use."
metadata:
  artemis-adapter-category: "crm"
  artemis-adapter-tool: "notion"
  artemis-adapter-operations: "upsert_contact, upsert_company, find, list_by_stage"
  artemis-adapter-connector: "Notion REST API at https://api.notion.com (bearer integration token)"
---

# Notion adapter for crm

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

The upserts change records in a third party's workspace. This adapter runs them only when the calling skill has a decision answered yes where `artemis:conventions` requires one. The adapter never decides.

## Field mapping

The mapping between the interface's fields and the Notion database's properties lives in Quiver, in the workspace's integrations config under `integrations.crm.notion`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's property names here.

A Notion CRM is one data source for contacts and one for companies (they may be the same data source when a property tells them apart; the mapping says which). Keys the adapter reads:

| Key | Holds |
|---|---|
| `contact.data_source_id` | The data source (id) that holds contacts. |
| `company.data_source_id` | The data source (id) that holds companies. |
| `<kind>.properties.<field>` | For each interface field (`name`, `email`, `role`, `company_domain`, `domain`, `stage`, `source`, `notes`), an object `{ "name": <property name>, "type": <property type> }`. |
| `<kind>.stages` | The stage values, ordered from earliest to latest. The order defines "lower" and "higher". |

Property types the adapter writes and reads, and the match rules it relies on:

| Interface field | Allowed property types | Match filter |
|---|---|---|
| contact `name`, company `name` | `title` | `starts_with`, then exact check on the returned text |
| contact `email` | `email` or `rich_text` | `ends_with` the full address on `email`, `equals` on `rich_text`, then exact check on the returned value |
| company `domain`, contact `company_domain` | `rich_text` | `equals` |
| `role`, `notes` | `rich_text` | not matched |
| `stage` | `select` or `status` | `equals` |
| `source` | `select` or `rich_text` | not matched |

A `url` property type is not used for match keys: the filter conditions for `url` and for `email` `equals` are not in the filter reference the adapter was checked against. When the workspace stores the domain in a `url` property, onboarding records that and the adapter stops with a message asking for a `rich_text` domain property.

When the mapping is missing, stop and say: "Notion is connected but not mapped. Run `/artemis:onboarding` to map its fields."

## Auth

Headers on every call: `Authorization: Bearer $NOTION_API_KEY`, `Notion-Version: 2026-03-11`, `Content-Type: application/json`. The token is an internal integration token or an OAuth token. The database must be shared with the connection, or calls return 404 or 403. Capabilities the docs name: read content for queries, update content for page updates. The create page doc names none; grant insert content so creates succeed.

Docs: https://developers.notion.com/reference/post-database-query (deprecated query page that names the sharing rule), https://developers.notion.com/reference/query-a-data-source, https://developers.notion.com/reference/patch-page

No MCP tool names are used here; the Notion MCP docs fetched list categories, not tool names. REST is the path.

## Calls

Base URL: `https://api.notion.com`. Queries target a data source, not a database id. Text fields are rich text arrays; reading a property joins the `plain_text` values.

### `upsert_contact`

1. Find a matching page: `POST /v1/data_sources/{contact.data_source_id}/query` with a filter on the email property (see `find`), `page_size` 2. Zero results: step 2. Otherwise use the first result: step 3.
2. Create: `POST /v1/pages` with `parent` `{ "type": "data_source_id", "data_source_id": "<contact.data_source_id>" }` and `properties` holding only the fields the caller sent, in the shapes below. Return `created: true`.
3. Update: `PATCH /v1/pages/{page_id}` with only the changed properties; omitted properties keep their values. Stage: compare the page's current stage (from step 1) with the new one by position in `contact.stages`; send it only when it comes after the current stage, or when the caller says to lower it. `notes`: an array value replaces the whole array, so send the existing `rich_text` items followed by one new item that starts with a line break. Return `created: false`.
4. Return `{ id: page.id, created, url: page.url }`.

Property value shapes the docs give:

| Type | Value |
|---|---|
| `title` | `{ "title": [ { "text": { "content": "Ada Example" } } ] }` |
| `rich_text` | `{ "rich_text": [ { "text": { "content": "Platform Engineer" } } ] }` |
| `email` | `{ "email": "ada@example.com" }` |
| `select` | `{ "select": { "name": "Qualified" } }` |
| `status` | `{ "status": { "name": "Qualified" } }` |

A `rich_text` item holds at most 2000 characters; split longer `notes` across items. Notion has no unique constraint on a property, so two concurrent upserts can create two pages; the adapter runs one write at a time.

Docs: https://developers.notion.com/reference/post-page, https://developers.notion.com/reference/patch-page, https://developers.notion.com/reference/request-limits

### `upsert_company`

Same as `upsert_contact` against `company.data_source_id`, with the match on the `domain` property (`rich_text`, `equals`). The adapter stores the bare domain (`examplelabs.dev`), lowercase, without scheme. Stage ordering uses `company.stages`. Return `{ id, created, url }`.

### `find`

`POST /v1/data_sources/{data_source_id}/query`, `page_size` 20, with one filter:

| Input | Filter |
|---|---|
| contact `email` (type `email`) | `{ "property": <email property>, "email": { "ends_with": "ada@example.com" } }` |
| contact `email` (type `rich_text`) | `{ "property": <email property>, "rich_text": { "equals": "ada@example.com" } }` |
| company `domain` | `{ "property": <domain property>, "rich_text": { "equals": "examplelabs.dev" } }` |
| `name` | `{ "property": <name property>, "title": { "starts_with": "Example" } }` |

The adapter then keeps only results whose property value equals the input (case-insensitive for email and domain), so `starts_with` and `ends_with` act as a narrowing step. Contact lookup by `domain` filters the `company_domain` property with `rich_text` `equals`.

Mapping of each result page: `id` = `id`; `url` = `url`; `kind` = the kind queried; `email`, `domain`, `name`, `stage` = the plain text, `email` value, or `select.name` / `status.name` of the mapped properties, null when empty. No results: `{ matches: [] }`.

Docs: https://developers.notion.com/reference/query-a-data-source, https://developers.notion.com/reference/filter-data-source-entries

No verified endpoint: filter conditions for `title` other than `starts_with`, for `email` other than `ends_with`, and for `url`. The adapter uses only the conditions shown above.

### `list_by_stage`

`POST /v1/data_sources/{data_source_id}/query` with body `{ "filter": { "property": <stage property>, "select": { "equals": "Qualified" } }, "page_size": <limit capped at 100>, "start_cursor": <cursor when given> }`. Use `status` in place of `select` when the stage property type is `status`. Records map as in `find`. `next_cursor` = the response's `next_cursor` (null at the end); check `has_more`, since a page can hold fewer results than `page_size`. A query stops at 10,000 results and says so in `request_status` (`incomplete`, reason `query_result_limit_reached`).

Docs: https://developers.notion.com/reference/query-a-data-source, https://developers.notion.com/reference/pagination

## Rate limits

Per connection: 600 requests per minute on Business and Enterprise plans, 180 per minute on other plans. Querying a data source: about 3 requests per second per connection. A workspace-wide budget is shared across its connections. A 429 has code `rate_limited` and a `Retry-After` header in seconds (at most 60 for the per-connection limit); the body repeats it as `additional_data.retry_after`.

Docs: https://developers.notion.com/reference/request-limits

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Notion codes: `unauthorized` (401), `restricted_resource` (403).
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Code `rate_limited`; read `Retry-After`. `public_api_request_blocked` in `additional_data.rate_limit_reason` means the connection is restricted and retrying does not help.
- **Not found:** return an empty result, never a guessed one. Notion code `object_not_found` (404) also means the database is not shared with the connection; say so.
- **400 `validation_error`:** the body does not match the data source schema (for example a property name or a select value that does not exist). Report `message`.
- **409 `conflict_error`:** retry once with current parameters.
- **503 and 529:** retry reads with backoff. Before retrying a write that returned 503, query for the record, because the write may have been saved.

Error bodies carry `code` and `message`, and sometimes `request_id` and `additional_data`.

Docs: https://developers.notion.com/reference/status-codes

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.
