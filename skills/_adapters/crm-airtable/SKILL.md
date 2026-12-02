---
name: crm-airtable
description: "Adapter: Airtable for the crm interface. Load when an Artemis skill needs crm and the workspace's integrations config names Airtable. Not for direct use."
metadata:
  artemis-adapter-category: "crm"
  artemis-adapter-tool: "airtable"
  artemis-adapter-operations: "upsert_contact, upsert_company, find, list_by_stage"
  artemis-adapter-connector: "Airtable Web API (https://api.airtable.com/v0), Bearer token in $AIRTABLE_TOKEN"
---

# Airtable adapter for crm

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

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.crm.airtable`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Airtable is connected but not mapped. Run `/artemis:onboarding` to map its fields."

Keys the adapter reads. Airtable has no fixed CRM schema, so every name comes from the mapping.

| Key | Holds |
|---|---|
| `base_id` | The base id (starts with `app`). |
| `contact_table`, `company_table` | Table id (starts with `tbl`; the vendor recommends ids over names). |
| `contact_fields.email` | Field used as the match key. Text, long text, single select, multiple select, number or date; computed fields cannot be merge keys. |
| `contact_fields.name`, `contact_fields.role`, `contact_fields.source`, `contact_fields.notes` | Fields for those inputs. |
| `contact_fields.company` | Linked-record field that points at the company table. |
| `contact_fields.stage` | Single select field that holds the stage. |
| `company_fields.domain` | Field used as the match key. |
| `company_fields.name`, `company_fields.stage`, `company_fields.source`, `company_fields.notes` | Fields on companies. |
| `stage.contact_order`, `stage.company_order` | The single select option names from lowest to highest, exactly as spelled. |
| `contact_record_url_template`, `company_record_url_template` | Optional. A URL with `{record_id}` where the record id goes, supplied by the workspace for each table. When absent, `url` is null. |

Field names in `fields` are used as written in the mapping. A mapped field the workspace left out is skipped on write and returned as null on read.

## Auth

Header `Authorization: Bearer $AIRTABLE_TOKEN`, plus `Content-Type: application/json` on requests with a body. The token is a personal access token or an OAuth access token, sent over HTTPS only. Scopes: `data.records:read` for reads and `data.records:write` for writes. Writes need base editor access, reads need base read-only access.

Docs: https://airtable.com/developers/web/api/authentication

## Calls

Base URL `https://api.airtable.com/v0/{base_id}/{table}`. Where a call lists records with a formula, the formula goes in `filterByFormula` and must be URL-encoded; with curl use `-G --data-urlencode`. Field references use curly braces, `LOWER()` makes a string lowercase, and a double quote inside a value is escaped with a backslash.

If the encoded URL grows long, the same parameters go in the body of `POST /v0/{base_id}/{table}/listRecords`. Airtable accepts URLs shorter than 16,000 characters.

Docs: https://airtable.com/developers/web/api/list-records and https://support.airtable.com/docs/formula-field-reference

### `find`

`GET /v0/{base_id}/{table}` with query `filterByFormula=<formula>`, one `fields[]=<field>` per mapped field, `pageSize=50`. Formulas by input:

| Input | Formula |
|---|---|
| `email` (contact) | `LOWER({<contact_fields.email>})="<email lowercased>"` |
| `domain` (company) | `LOWER({<company_fields.domain>})="<domain lowercased>"` |
| `name` | `LOWER({<name field>})="<name lowercased>"` |

Response `records[]` each have `id`, `createdTime`, `fields`. Map: `id` to `id`; `fields.<email>`, `fields.<domain>`, `fields.<name>`, `fields.<stage>` (a single select returns the option name as a string) to the interface fields, null when the key is absent (Airtable omits empty cells); `url` from the table's record URL template with the id filled in, else null. An empty `records` array returns `{ matches: [] }`.

Docs: https://airtable.com/developers/web/api/list-records

### `list_by_stage`

`GET /v0/{base_id}/{table}` with `filterByFormula={<stage field>}="<stage>"`, `pageSize=<limit>` (at most 100, so a larger `limit` is capped at 100), `fields[]` as above, and `offset=<cursor>` when a cursor is given. `next_cursor` is the response's `offset` value, which is present only when more records exist, and null otherwise. Map `records[]` as in `find`.

Docs: https://airtable.com/developers/web/api/list-records

### `upsert_contact`

1. Read the existing record as in `find` by `email`, requesting the stage and company link fields. Keep its id, its current stage and its current link ids.
2. Build `fields` from what the caller sent and the mapping names: name, role, source, notes, and `stage` as the option name. Leave `stage` out when its rank in `stage.contact_order` is below the current stage and the caller did not ask to lower it. Do not set `typecast`: without it an unknown option name fails with `INVALID_MULTIPLE_CHOICE_OPTIONS` and creates no new option.
3. When `company_domain` is sent, read the company table as in `find` by `domain`. If a company exists, set the link field to the existing link ids plus the company's record id, because an array-valued field is replaced on update. If none exists, skip the link and leave the company to `upsert_company`.
4. Write: `PATCH /v0/{base_id}/{contact_table}` with body `{ "performUpsert": { "fieldsToMergeOn": ["<contact_fields.email>"] }, "records": [ { "fields": <fields from steps 2 and 3, including the email> } ] }`. `PATCH` changes only the fields included; a `PUT` would clear the rest and is never used. If the upsert matches more than one record it fails.
5. Response has `records[]`, `createdRecords` (ids created) and `updatedRecords` (ids updated). Return `{ id: records[0].id, created: records[0].id is in createdRecords, url }`.

Docs: https://airtable.com/developers/web/api/update-multiple-records and https://airtable.com/developers/web/api/field-model

### `upsert_company`

1. Read the existing record by `domain` as in `find`, requesting the stage field.
2. Build `fields`: name, source, notes, stage under the never-lower rule with `stage.company_order`, and the domain.
3. `PATCH /v0/{base_id}/{company_table}` with `{ "performUpsert": { "fieldsToMergeOn": ["<company_fields.domain>"] }, "records": [ { "fields": <fields from step 2> } ] }`.
4. Return `{ id, created, url }` as for contacts.

Docs: https://airtable.com/developers/web/api/update-multiple-records

No verified endpoint: an Airtable-hosted record URL. The vendor's reference pages document no URL in record responses, so `url` comes only from the mapping's record URL templates.

## Rate limits

Airtable documents 5 requests per second per base, and 50 requests per second for all traffic using personal access tokens from one user. Exceeding either returns 429, after which requests succeed again only after a 30 second wait.

Docs: https://airtable.com/developers/web/api/rate-limits

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). A 403 has `INVALID_PERMISSIONS_OR_MODEL_NOT_FOUND` (the token lacks access or the base or table id is wrong) or `INVALID_PERMISSIONS`; name the mapping keys `base_id` and the table key in the message.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. The 429 error type is `RATE_LIMIT_REACHED`, and the wait is 30 seconds.
- **Not found:** return an empty result, never a guessed one. A 404 has error `NOT_FOUND` and means the table id in the mapping is wrong: stop and name the key.
- **422:** `INVALID_REQUEST_UNKNOWN`. Report `error.message`; typical causes are an unknown field name in the mapping, an unknown select option, or an upsert whose merge field is a computed field. Do not retry with changed data.
- **503:** `RETRIABLE_ERROR`, safe to retry with back-off, and may carry a `Retry-After` header. 502 is also safe to retry.
- **Error body:** `{ "error": { "type": "...", "message": "..." } }`; a 404 may carry `error` as a plain string.

Docs: https://airtable.com/developers/web/api/errors

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.
