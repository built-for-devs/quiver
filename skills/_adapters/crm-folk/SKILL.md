---
name: crm-folk
description: "Adapter: folk for the crm interface. Load when an Artemis skill needs crm and the workspace's integrations config names folk. Not for direct use."
metadata:
  artemis-adapter-category: "crm"
  artemis-adapter-tool: "folk"
  artemis-adapter-operations: "upsert_contact, upsert_company, find, list_by_stage"
  artemis-adapter-connector: "folk REST API at https://api.folk.app (bearer API key)"
---

# folk adapter for crm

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

The upserts change records in a third party's CRM. This adapter runs them only when the calling skill has a decision answered yes where `artemis:conventions` requires one. The adapter never decides.

## Field mapping

The mapping between the interface's fields and folk's fields lives in Quiver, in the workspace's integrations config under `integrations.crm.folk`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

Keys the adapter reads:

| Key | Holds |
|---|---|
| `group_id` | The folk group (an id starting `grp_`) that carries the stage and source fields. Custom fields in folk belong to a group, so a record has a stage only while it is in this group. |
| `contact.stage_field` | Name of the single-select custom field in that group, for people. |
| `contact.stages` | The option labels of that field, ordered from earliest to latest. The order defines "lower" and "higher". |
| `contact.source_field` | Name of the custom field (text or single select) that holds `source` for people. |
| `company.stage_field`, `company.stages`, `company.source_field` | The same three, for companies. |
| `notes_visibility` | `public` or `private`, used when `notes` is written as a folk note. |

Interface field to folk field:

| Interface field | folk field |
|---|---|
| contact `email` | `emails[0]` (first entry is the primary email) |
| contact `name` | `fullName` |
| contact `role` | `jobTitle` |
| contact `company_domain` | the entry in `companies` whose `urls` hold that domain |
| company `domain` | `urls` (the adapter stores `https://<domain>`) |
| company `name` | `name` (unique across the workspace) |
| `stage` | `customFieldValues.<group_id>.<stage_field>` |
| `source` | `customFieldValues.<group_id>.<source_field>` |
| `notes` | a folk note on the record (`POST /v1/notes`) |

When the mapping is missing, stop and say: "folk is connected but not mapped. Run `/artemis:onboarding` to map its fields."

## Auth

Header: `Authorization: Bearer $FOLK_API_KEY`. Keys are created in the folk workspace settings under API. The vendor documents no scopes or permission levels for keys; a key acts as its user, and a 403 means that user lacks access to the record or group.

Docs: https://developer.folk.app/api-reference/authentication.md

Every call sends `Content-Type: application/json` on bodies. Unknown body fields are rejected, so send only the fields listed below. Writes send an `Idempotency-Key` header (a UUID, up to 255 characters, kept 24 hours by folk) so a retry after a timeout does not repeat the write.

## Calls

Base URL: `https://api.folk.app`. Lists come back as an object with `data.items` (the records) and `data.pagination.nextLink`; `nextLink` is omitted on the last page. A single record comes back as an object with the record under `data`.

folk's MCP server lists these tools in its docs: `folk_search_people`, `folk_get_person`, `folk_create_people`, `folk_update_people`, `folk_search_companies`, `folk_get_company`, `folk_create_companies`, `folk_update_companies`, `folk_create_note`, `folk_get_workspace_structure`. REST is the path this adapter uses.
Docs: https://developer.folk.app/mcp/tools.md

folk returns no web address for a record. Every `url` in a return is `null`.
No verified endpoint: a record's browser URL in the folk app.

### `upsert_contact`

1. Find the person: `GET /v1/people?filter[emails][eq]=<email>&limit=2`. Zero items: go to step 3. One or more: use the first and go to step 4.
2. If `company_domain` is set, resolve the company with the `find` company lookup below. Use its `id` when found. When not found, do not create a company here; send the company only through `upsert_company`.
3. Create: `POST /v1/people` with `{ "fullName", "emails": [email], "jobTitle", "companies": [{ "id" }], "groups": [{ "id": group_id }], "customFieldValues": { group_id: { stage_field: stage, source_field: source } } }`. Omit every key the caller did not send. Return `created: true`. folk checks duplicates on create and may merge the new person into an existing one; the adapter avoids this by searching first.
4. Update: `PATCH /v1/people/{personId}`. Send only changed fields. The list fields `groups`, `companies` and `emails` replace the old value, so send the full list: the existing ids from step 1 plus the new entry. The group must be in `groups` for `customFieldValues` to validate; add `group_id` to the existing group ids. Compare the existing stage (from step 1's `customFieldValues`) with the new one by position in `contact.stages`. Send `stage` only when it comes after the current stage in the list, or when the caller passed an explicit allow-lower flag. Return `created: false`.
5. If `notes` is set: `POST /v1/notes` with `{ "entity": { "id": personId }, "visibility": notes_visibility, "content": notes }`.
6. Return `{ id: data.id, created, url: null }`.

Docs: https://developer.folk.app/api-reference/people/create-a-person.md, https://developer.folk.app/api-reference/people/update-a-person.md, https://developer.folk.app/api-reference/notes/create-a-note.md, https://developer.folk.app/api-reference/filtering.md

No verified endpoint: matching a person by email through an operator other than `eq`; the filtering page lists `emails` as filterable and `eq` as an operator, with no email example.

### `upsert_company`

1. Find by domain: `GET /v1/companies?filter[urls][like]=<domain>&limit=20`. Keep only items whose `urls` hold a host equal to the domain (the filter is a text match, so check the host). If none, find by name: `GET /v1/companies?filter[name][eq]=<name>&limit=2`.
2. None found: `POST /v1/companies` with `{ "name", "urls": ["https://<domain>"], "groups": [{ "id": group_id }], "customFieldValues": { group_id: { stage_field: stage, source_field: source } } }`. Return `created: true`. Company names are unique in a folk workspace; creating a name that exists returns the existing company, which is why step 1 searches by name first.
3. Found: `PATCH /v1/companies/{companyId}` with only changed fields. `groups` and `urls` replace the old list, so send existing plus new. Apply the same stage rule as contacts, using `company.stages`. Return `created: false`.
4. If `notes` is set: `POST /v1/notes` with the company id as `entity.id`.
5. Return `{ id: data.id, created, url: null }`.

Docs: https://developer.folk.app/api-reference/companies/create-a-company.md, https://developer.folk.app/api-reference/companies/update-a-company.md, https://developer.folk.app/api-reference/companies/list-companies.md

### `find`

- `kind: contact`, `email`: `GET /v1/people?filter[emails][eq]=<email>&limit=20`.
- `kind: contact`, `name`: `GET /v1/people?filter[fullName][like]=<name>&limit=20`.
- `kind: contact`, `domain`: resolve the company as below, then `GET /v1/people?filter[companies][in]=<companyId>&limit=20`.
- `kind: company`, `domain`: `GET /v1/companies?filter[urls][like]=<domain>&limit=20`, then keep items whose `urls` hold that host.
- `kind: company`, `name`: `GET /v1/companies?filter[name][eq]=<name>&limit=20`.

Mapping of each item: `id` = `id`; `email` = `emails[0]` (people) or `emails[0]` (companies) or null; `domain` = host of `urls[0]` for companies, null for people; `name` = `fullName` (people) or `name` (companies); `stage` = `customFieldValues[group_id][stage_field]` or null; `url` = null. No items returns `{ matches: [] }`.

Docs: https://developer.folk.app/api-reference/people/list-people.md, https://developer.folk.app/api-reference/companies/list-companies.md, https://developer.folk.app/api-reference/filtering.md

### `list_by_stage`

1. `GET /v1/people` (kind `contact`) or `GET /v1/companies` (kind `company`) with `filter[customFieldValues.<group_id>.<stage_field>][in]=<stage>`, `limit` = the caller's limit capped at 100, and `cursor` when the caller passed one.
2. `records` are the items, mapped as in `find`.
3. `next_cursor` is the value of the `cursor` query parameter inside `data.pagination.nextLink`, or null when `nextLink` is absent. Pass that value back as `cursor`; folk accepts up to 512 characters.

The filtering page shows the `in` operator on a single-select custom field of a custom object (`filter[customFieldValues.Status][in]=Qualified`) and `customFieldValues.<groupId>.<field>` as the people and company form.

Docs: https://developer.folk.app/api-reference/filtering.md, https://developer.folk.app/api-reference/pagination.md

## Rate limits

Per user, shared by all of that user's keys: `default` 600 requests per one-minute window and `burst` 20 requests per two-second window. A request counts against both, and a rejected request still uses quota from the other policy. Headers on every response: `RateLimit-Policy`, `RateLimit` (`r` remaining, `t` seconds to reset), and `X-RateLimit-*` per policy. A 429 carries `Retry-After` in seconds. The vendor states the limits may change, so pace from the headers.

Docs: https://developer.folk.app/api-reference/rate-limits.md

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **Body shape:** every error is `{ "error": { "code", "message", "documentationUrl", "requestId", "timestamp", "details" } }`. Report `code` and `requestId`.
- **422:** `error.details.issues` lists the failing fields. A stage label that is not in the mapping's `stages` is rejected by the adapter before the call, because folk creates a new select option for an unknown label.
- **409:** the same `Idempotency-Key` is still processing. Wait the `Retry-After` seconds and retry with the same key.
- **429 body:** `details` names the exceeded `policy` and carries `retryAfter`.
- **503:** retry with backoff and the same `Idempotency-Key`.

Docs: https://developer.folk.app/api-reference/errors.md

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.
