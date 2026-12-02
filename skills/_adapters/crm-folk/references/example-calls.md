# folk adapter: example calls

Requests use `$FOLK_API_KEY`. Responses are representative of folk's documented shape, trimmed to the fields the adapter reads. All people, companies and ids are invented. The mapping used throughout (`integrations.crm.folk`):

```json
{
  "group_id": "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2",
  "contact": { "stage_field": "Stage", "stages": ["Lead", "Engaged", "Qualified", "Customer"], "source_field": "Source" },
  "company": { "stage_field": "Stage", "stages": ["Lead", "Engaged", "Qualified", "Customer"], "source_field": "Source" },
  "notes_visibility": "public"
}
```

## `find` (contact by email)

Request:

```bash
curl -sG "https://api.folk.app/v1/people" \
  -H "Authorization: Bearer $FOLK_API_KEY" \
  --data-urlencode "filter[emails][eq]=ada@example.com" \
  --data-urlencode "limit=20"
```

folk response:

```json
{
  "data": {
    "items": [
      {
        "id": "per_55175e81-9a52-4ac3-930e-82792c23499b",
        "fullName": "Ada Example",
        "jobTitle": "Platform Engineer",
        "emails": ["ada@example.com"],
        "companies": [{ "id": "com_9c1d3a5e-2b7f-4e10-8a64-1f0d5c7b2e31", "name": "Example Labs" }],
        "groups": [{ "id": "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2", "name": "Pipeline" }],
        "customFieldValues": { "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2": { "Stage": "Engaged", "Source": "Webinar" } }
      }
    ],
    "pagination": {}
  }
}
```

Interface return:

```json
{ "matches": [ { "id": "per_55175e81-9a52-4ac3-930e-82792c23499b", "kind": "contact", "email": "ada@example.com", "domain": null, "name": "Ada Example", "stage": "Engaged", "url": null } ] }
```

## `find` (company by domain)

Request:

```bash
curl -sG "https://api.folk.app/v1/companies" \
  -H "Authorization: Bearer $FOLK_API_KEY" \
  --data-urlencode "filter[urls][like]=examplelabs.dev" \
  --data-urlencode "limit=20"
```

folk response:

```json
{
  "data": {
    "items": [
      {
        "id": "com_9c1d3a5e-2b7f-4e10-8a64-1f0d5c7b2e31",
        "name": "Example Labs",
        "emails": [],
        "urls": ["https://examplelabs.dev"],
        "customFieldValues": { "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2": { "Stage": "Lead" } }
      }
    ],
    "pagination": {}
  }
}
```

Interface return:

```json
{ "matches": [ { "id": "com_9c1d3a5e-2b7f-4e10-8a64-1f0d5c7b2e31", "kind": "company", "email": null, "domain": "examplelabs.dev", "name": "Example Labs", "stage": "Lead", "url": null } ] }
```

## `upsert_contact` (new person)

The email search above returned no items, and the company lookup found `com_9c1d3a5e-2b7f-4e10-8a64-1f0d5c7b2e31`. Request:

```bash
curl -s -X POST "https://api.folk.app/v1/people" \
  -H "Authorization: Bearer $FOLK_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 6f1c2a1e-7b52-4d0e-9d57-2d8a4f0c91aa" \
  -d '{
    "fullName": "Grace Sample",
    "emails": ["grace@examplelabs.dev"],
    "jobTitle": "Staff Engineer",
    "companies": [{ "id": "com_9c1d3a5e-2b7f-4e10-8a64-1f0d5c7b2e31" }],
    "groups": [{ "id": "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2" }],
    "customFieldValues": { "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2": { "Stage": "Lead", "Source": "Conference" } }
  }'
```

folk response:

```json
{
  "data": {
    "id": "per_0b8e6f3a-41c2-4d7e-b5a9-73e2c1d09f64",
    "fullName": "Grace Sample",
    "emails": ["grace@examplelabs.dev"],
    "customFieldValues": { "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2": { "Stage": "Lead", "Source": "Conference" } }
  }
}
```

Interface return:

```json
{ "id": "per_0b8e6f3a-41c2-4d7e-b5a9-73e2c1d09f64", "created": true, "url": null }
```

## `upsert_contact` (existing person, stage raised, note added)

The search found `per_55175e81-9a52-4ac3-930e-82792c23499b` at stage `Engaged`, in one group. The caller sends stage `Qualified` (after the current stage in the list, so it is applied). Request:

```bash
curl -s -X PATCH "https://api.folk.app/v1/people/per_55175e81-9a52-4ac3-930e-82792c23499b" \
  -H "Authorization: Bearer $FOLK_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 0d4b8c52-3a1f-4f6e-8b7d-5e9a2c1f7d30" \
  -d '{
    "groups": [{ "id": "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2" }],
    "customFieldValues": { "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2": { "Stage": "Qualified" } }
  }'
```

Then the note:

```bash
curl -s -X POST "https://api.folk.app/v1/notes" \
  -H "Authorization: Bearer $FOLK_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: c3a9e7d1-52b4-4a08-96fe-1b7d0e4a8c25" \
  -d '{
    "entity": { "id": "per_55175e81-9a52-4ac3-930e-82792c23499b" },
    "visibility": "public",
    "content": "Asked for a security review after the webinar."
  }'
```

folk response (PATCH):

```json
{
  "data": {
    "id": "per_55175e81-9a52-4ac3-930e-82792c23499b",
    "customFieldValues": { "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2": { "Stage": "Qualified", "Source": "Webinar" } }
  }
}
```

Interface return:

```json
{ "id": "per_55175e81-9a52-4ac3-930e-82792c23499b", "created": false, "url": null }
```

## `upsert_company` (new company)

Neither the domain search nor the name search found a record. Request:

```bash
curl -s -X POST "https://api.folk.app/v1/companies" \
  -H "Authorization: Bearer $FOLK_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 8e2f5b90-6c14-4d3a-a7e1-0f9c3b5d2a47" \
  -d '{
    "name": "Sample Systems",
    "urls": ["https://samplesystems.io"],
    "groups": [{ "id": "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2" }],
    "customFieldValues": { "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2": { "Stage": "Lead", "Source": "Outbound" } }
  }'
```

folk response:

```json
{
  "data": {
    "id": "com_41d7a0c9-8e35-4b62-9f1a-6c2e5d8b0a73",
    "name": "Sample Systems",
    "urls": ["https://samplesystems.io"],
    "customFieldValues": { "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2": { "Stage": "Lead", "Source": "Outbound" } }
  }
}
```

Interface return:

```json
{ "id": "com_41d7a0c9-8e35-4b62-9f1a-6c2e5d8b0a73", "created": true, "url": null }
```

## `list_by_stage`

Request (contacts at `Qualified`, 2 per page):

```bash
curl -sG "https://api.folk.app/v1/people" \
  -H "Authorization: Bearer $FOLK_API_KEY" \
  --data-urlencode "filter[customFieldValues.grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2.Stage][in]=Qualified" \
  --data-urlencode "limit=2"
```

folk response:

```json
{
  "data": {
    "items": [
      {
        "id": "per_55175e81-9a52-4ac3-930e-82792c23499b",
        "fullName": "Ada Example",
        "emails": ["ada@example.com"],
        "customFieldValues": { "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2": { "Stage": "Qualified" } }
      },
      {
        "id": "per_7a3c9e12-d4b8-4f50-8e26-b1c05a7d3f98",
        "fullName": "Linus Demo",
        "emails": ["linus@demo.example"],
        "customFieldValues": { "grp_5fa60242-0756-4e31-8cca-30c2c5ff1ac2": { "Stage": "Qualified" } }
      }
    ],
    "pagination": { "nextLink": "https://api.folk.app/v1/people?limit=2&cursor=eyJvIjoyfQ" }
  }
}
```

Interface return:

```json
{
  "records": [
    { "id": "per_55175e81-9a52-4ac3-930e-82792c23499b", "kind": "contact", "email": "ada@example.com", "domain": null, "name": "Ada Example", "stage": "Qualified", "url": null },
    { "id": "per_7a3c9e12-d4b8-4f50-8e26-b1c05a7d3f98", "kind": "contact", "email": "linus@demo.example", "domain": null, "name": "Linus Demo", "stage": "Qualified", "url": null }
  ],
  "next_cursor": "eyJvIjoyfQ"
}
```

The next call passes `--data-urlencode "cursor=eyJvIjoyfQ"` with the same filter and limit.
