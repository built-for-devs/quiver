---
name: crm-hubspot
description: "Adapter: HubSpot for the crm interface. Load when an Artemis skill needs crm and the workspace's integrations config names HubSpot. Not for direct use."
metadata:
  artemis-adapter-category: "crm"
  artemis-adapter-tool: "hubspot"
  artemis-adapter-operations: "upsert_contact, upsert_company, find, list_by_stage"
  artemis-adapter-connector: "HubSpot CRM API v3 (https://api.hubapi.com), Bearer token in $HUBSPOT_TOKEN"
---

# HubSpot adapter for crm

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

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.crm.hubspot`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "HubSpot is connected but not mapped. Run `/artemis:onboarding` to map its fields."

Keys the adapter reads. HubSpot fields are CRM properties, named by their internal property name.

| Key | Holds |
|---|---|
| `contact_fields.email` | Property used as the match key (`email`). |
| `contact_fields.first_name`, `contact_fields.last_name` | Properties that hold the two halves of `name` (`firstname`, `lastname`). |
| `contact_fields.role` | Property for the role (`jobtitle`). |
| `contact_fields.stage` | Enumeration property that holds the contact stage (`lifecyclestage` or a custom property). |
| `contact_fields.source`, `contact_fields.notes` | Properties for source and notes. |
| `company_fields.domain` | Property used as the match key (`domain`). |
| `company_fields.name`, `company_fields.stage`, `company_fields.source`, `company_fields.notes` | Properties on companies. |
| `stage.contact_order`, `stage.company_order` | The stage option internal values from lowest to highest. Enumeration filters are case-sensitive, so these are the internal values, not display labels. |

A mapped field the workspace left out is skipped on write and returned as null on read.

## Auth

Header `Authorization: Bearer $HUBSPOT_TOKEN`, plus `Content-Type: application/json` on requests with a body. The token is a private app access token or an OAuth access token. Scopes: `crm.objects.contacts.read` for contact queries, and the matching read and write scopes for contacts and companies on writes and company reads. The vendor lists scopes per endpoint under "Required Scopes" on each reference page; confirm them there when granting a token.

Docs: https://developers.hubspot.com/docs/api-reference/legacy/crm/search-the-crm

## Calls

Base URL `https://api.hubapi.com`.

### `find`

`POST /crm/v3/objects/{contacts|companies}/search`. Body `{ "filterGroups": [ { "filters": [ <filter> ] } ], "properties": [<mapped properties>], "limit": 50 }`. Filters by input:

| Input | Request |
|---|---|
| `email` (contact) | filter `{ "propertyName": "<contact_fields.email>", "operator": "EQ", "value": "<email>" }` |
| `domain` (company) | filter `{ "propertyName": "<company_fields.domain>", "operator": "EQ", "value": "<domain>" }` |
| `name` (company) | filter `{ "propertyName": "<company_fields.name>", "operator": "EQ", "value": "<name>" }` |
| `name` (contact) | no filter group; body `{ "query": "<name>", "properties": [<mapped properties>], "limit": 50 }`, which searches the default text properties (`firstname`, `lastname`, `email`, `phone`, `company` and others); keep results whose first and last name properties equal the input, ignoring case |

Without `properties` the search returns only default properties, so list every mapped property. Response `results[]` map as: `id` to `id`; `properties.<email>` to `email`; `properties.<domain>` to `domain`; the name from `properties.<first_name>` plus `properties.<last_name>` for contacts or `properties.<company_fields.name>` for companies; `properties.<stage>` to `stage`; `url` to `url` when HubSpot returns it, else null. Empty `results` returns `{ matches: [] }`.

Filter values are case-insensitive except enumeration properties. Newly created or updated records can take a few moments to appear in search results.

Docs: https://developers.hubspot.com/docs/api-reference/legacy/crm/search-the-crm

### `list_by_stage`

`POST /crm/v3/objects/{contacts|companies}/search` with `{ "filterGroups": [ { "filters": [ { "propertyName": "<stage property>", "operator": "EQ", "value": "<stage>" } ] } ], "properties": [<mapped properties>], "limit": <limit>, "after": "<cursor>" }`. `limit` is at most 200 (default 10 when omitted, so always send it). Omit `after` on the first page. `next_cursor` is `paging.next.after` from the response, and null when `paging.next` is absent. The cursor is an integer in string form. Map `results[]` as in `find`.

Docs: https://developers.hubspot.com/docs/api-reference/legacy/crm/search-the-crm

### `upsert_contact`

1. Search as in `find` by `email`, requesting the stage property. A hit gives the contact `id` and its current stage; no hit means create.
2. Build `properties` from the fields the caller sent and the mapping names: email, first and last name (all words but the last, then the last word), role, source, notes, and stage. Leave `stage` out when its rank in `stage.contact_order` is below the current stage and the caller did not ask to lower it. HubSpot's own `lifecyclestage` also moves only forward; setting it backward needs the existing value cleared first.
3. No hit: `POST /crm/v3/objects/contacts` with `{ "properties": <the properties from step 2> }`; `created` is true. Hit: `PATCH /crm/v3/objects/contacts/{id}` with the same body; only the properties sent change, and `created` is false.
4. When `company_domain` is sent: run the company search by domain. If a company is found, `PUT /crm/v4/objects/contact/{contact id}/associations/default/company/{company id}` with no body. If none is found, skip the association and leave the company to `upsert_company`.
5. Return `{ id, created, url }` with `url` from the write response when present, else null.

The batch upsert endpoint `POST /crm/v3/objects/contacts/batch/upsert` (inputs `[ { "id": "<email>", "idProperty": "email", "properties": <the properties from step 2> } ]`, response `results[].new`) also exists, but the vendor warns that partial upserts are not supported with `email` as `idProperty`, so this adapter reads first and writes with create or update.

Docs: https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/contacts/guide and https://developers.hubspot.com/docs/api-reference/legacy/crm/associations/associate-records/guide

### `upsert_company`

1. Search by `domain` as in `find`, requesting the stage property.
2. Build `properties` as for contacts: domain, name, source, notes, stage under the never-lower rule with `stage.company_order`. A new company needs at least `name` or `domain`.
3. No hit: `POST /crm/v3/objects/companies` with `{ "properties": <the properties from step 2> }`. Hit: `PATCH /crm/v3/objects/companies/{id}`.
4. Return `{ id, created, url }`.

Docs: https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/companies/guide

## Rate limits

HubSpot documents burst limits per 10 seconds and daily limits by app type and tier: privately distributed apps get 100 per 10 seconds per app and 250,000 per day per account on Free and Starter, 190 per 10 seconds and 625,000 per day on Professional, 190 per 10 seconds and 1,000,000 per day on Enterprise; apps distributed through the marketplace get 110 per 10 seconds per installing account, excluding CRM search. The CRM search endpoints are limited to five requests per second per account. Responses carry `X-HubSpot-RateLimit-Max`, `X-HubSpot-RateLimit-Remaining` and `X-HubSpot-RateLimit-Interval-Milliseconds` (the two daily headers are absent on OAuth requests).

Docs: https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines and https://developers.hubspot.com/docs/api-reference/legacy/crm/search-the-crm

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. The 429 body has `status: "error"`, `errorType: "RATE_LIMIT"`, `message`, `policyName` (`DAILY` or the per-second policy) and `correlationId`. The daily limit resets at midnight in the account's time zone.
- **Not found:** return an empty result, never a guessed one.
- **Error body:** `status`, `message`, `category`, `correlationId`, and an `errors` array with detail per problem. Report `message` and `correlationId`. A search with too many filter groups returns `VALIDATION_ERROR` (limits: 5 filter groups, 6 filters per group, 18 filters in total).
- **Create rejected as a duplicate or invalid:** report HubSpot's `message` and do not retry blind; run the search again, because a record created moments earlier may not have appeared in the first search.

Docs: https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.
