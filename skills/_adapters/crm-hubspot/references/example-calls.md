# HubSpot example calls

Requests run as written with `HUBSPOT_TOKEN` set to a token that has the contact and company scopes. Responses are representative of the shape documented at https://developers.hubspot.com/docs/api-reference/legacy/crm/search-the-crm and https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/contacts/guide, trimmed to the fields the adapter reads.

Example mapping used in every call below (`integrations.crm.hubspot`):

```json
{
  "contact_fields": { "email": "email", "first_name": "firstname", "last_name": "lastname", "role": "jobtitle", "stage": "lifecyclestage", "source": "lead_source", "notes": "intake_notes" },
  "company_fields": { "domain": "domain", "name": "name", "stage": "lifecyclestage", "source": "lead_source", "notes": "intake_notes" },
  "stage": {
    "contact_order": ["subscriber", "lead", "marketingqualifiedlead", "salesqualifiedlead", "opportunity", "customer"],
    "company_order": ["lead", "opportunity", "customer"]
  }
}
```

## upsert_contact

Interface input: `{ "email": "ada@example.com", "name": "Ada Lovelace", "role": "Staff Engineer", "company_domain": "example.com", "stage": "salesqualifiedlead", "source": "webinar", "notes": "Asked about SSO" }`.

Step 1, look for an existing contact:

```bash
curl -s -X POST "https://api.hubapi.com/crm/v3/objects/contacts/search" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filterGroups":[{"filters":[{"propertyName":"email","operator":"EQ","value":"ada@example.com"}]}],"properties":["email","firstname","lastname","jobtitle","lifecyclestage","lead_source","intake_notes"],"limit":1}'
```

Vendor response, no match:

```json
{ "total": 0, "results": [] }
```

Step 3, create:

```bash
curl -s -X POST "https://api.hubapi.com/crm/v3/objects/contacts" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"properties":{"email":"ada@example.com","firstname":"Ada","lastname":"Lovelace","jobtitle":"Staff Engineer","lifecyclestage":"salesqualifiedlead","lead_source":"webinar","intake_notes":"Asked about SSO"}}'
```

Vendor response:

```json
{
  "id": "512",
  "properties": { "email": "ada@example.com", "firstname": "Ada", "lastname": "Lovelace", "lifecyclestage": "salesqualifiedlead" },
  "createdAt": "2026-11-27T10:15:02.114Z",
  "updatedAt": "2026-11-27T10:15:02.114Z",
  "archived": false
}
```

Step 4, find the company by domain:

```bash
curl -s -X POST "https://api.hubapi.com/crm/v3/objects/companies/search" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filterGroups":[{"filters":[{"propertyName":"domain","operator":"EQ","value":"example.com"}]}],"properties":["domain","name","lifecyclestage"],"limit":1}'
```

Vendor response:

```json
{
  "total": 1,
  "results": [
    { "id": "7788", "properties": { "domain": "example.com", "name": "Example Systems", "lifecyclestage": "lead" }, "archived": false }
  ]
}
```

Associate the contact with that company:

```bash
curl -s -X PUT "https://api.hubapi.com/crm/v4/objects/contact/512/associations/default/company/7788" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN"
```

Interface return (the create response carries no `url`, so it is null):

```json
{ "id": "512", "created": true, "url": null }
```

When step 1 returns contact `512` with `lifecyclestage` `customer` and the caller sends `salesqualifiedlead`, the adapter leaves `lifecyclestage` out and sends `PATCH /crm/v3/objects/contacts/512`, and `created` is false:

```bash
curl -s -X PATCH "https://api.hubapi.com/crm/v3/objects/contacts/512" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"properties":{"jobtitle":"Staff Engineer","lead_source":"webinar","intake_notes":"Asked about SSO"}}'
```

## upsert_company

Interface input: `{ "domain": "example.com", "name": "Example Systems", "stage": "lead", "source": "outbound", "notes": "Platform team of 40" }`.

```bash
curl -s -X POST "https://api.hubapi.com/crm/v3/objects/companies/search" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filterGroups":[{"filters":[{"propertyName":"domain","operator":"EQ","value":"example.com"}]}],"properties":["domain","name","lifecyclestage","lead_source","intake_notes"],"limit":1}'
```

Vendor response, no match:

```json
{ "total": 0, "results": [] }
```

```bash
curl -s -X POST "https://api.hubapi.com/crm/v3/objects/companies" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"properties":{"domain":"example.com","name":"Example Systems","lifecyclestage":"lead","lead_source":"outbound","intake_notes":"Platform team of 40"}}'
```

Vendor response:

```json
{
  "id": "7788",
  "properties": { "domain": "example.com", "name": "Example Systems", "lifecyclestage": "lead" },
  "createdAt": "2026-11-27T10:16:40.502Z",
  "updatedAt": "2026-11-27T10:16:40.502Z",
  "archived": false
}
```

Interface return:

```json
{ "id": "7788", "created": true, "url": null }
```

Existing company `7788` found by the search, input stage `opportunity`, current stage `lead`: the adapter sends the stage because it ranks higher.

```bash
curl -s -X PATCH "https://api.hubapi.com/crm/v3/objects/companies/7788" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"properties":{"name":"Example Systems","lifecyclestage":"opportunity"}}'
```

Interface return: `{ "id": "7788", "created": false, "url": null }`.

## find

Interface input: `{ "kind": "contact", "email": "ada@example.com" }`.

```bash
curl -s -X POST "https://api.hubapi.com/crm/v3/objects/contacts/search" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filterGroups":[{"filters":[{"propertyName":"email","operator":"EQ","value":"ada@example.com"}]}],"properties":["email","firstname","lastname","lifecyclestage"],"limit":50}'
```

Vendor response:

```json
{
  "total": 1,
  "results": [
    {
      "id": "512",
      "properties": { "email": "ada@example.com", "firstname": "Ada", "lastname": "Lovelace", "lifecyclestage": "salesqualifiedlead" },
      "createdAt": "2026-11-27T10:15:02.114Z",
      "updatedAt": "2026-11-27T10:15:02.114Z",
      "archived": false
    }
  ]
}
```

Interface return:

```json
{ "matches": [ { "id": "512", "kind": "contact", "email": "ada@example.com", "domain": null, "name": "Ada Lovelace", "stage": "salesqualifiedlead", "url": null } ] }
```

Contact by name, input `{ "kind": "contact", "name": "Ada Lovelace" }`:

```bash
curl -s -X POST "https://api.hubapi.com/crm/v3/objects/contacts/search" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query":"Ada Lovelace","properties":["email","firstname","lastname","lifecyclestage"],"limit":50}'
```

The adapter keeps only results whose `firstname` and `lastname` read "Ada" and "Lovelace" (ignoring case). An empty `results` array returns `{ "matches": [] }`.

## list_by_stage

Interface input: `{ "kind": "company", "stage": "lead", "limit": 2 }`.

```bash
curl -s -X POST "https://api.hubapi.com/crm/v3/objects/companies/search" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filterGroups":[{"filters":[{"propertyName":"lifecyclestage","operator":"EQ","value":"lead"}]}],"properties":["domain","name","lifecyclestage"],"limit":2}'
```

Vendor response:

```json
{
  "total": 5,
  "results": [
    { "id": "7788", "properties": { "domain": "example.com", "name": "Example Systems", "lifecyclestage": "lead" }, "archived": false },
    { "id": "7791", "properties": { "domain": "example.org", "name": "Example Labs", "lifecyclestage": "lead" }, "archived": false }
  ],
  "paging": { "next": { "after": "2" } }
}
```

Interface return:

```json
{
  "records": [
    { "id": "7788", "kind": "company", "email": null, "domain": "example.com", "name": "Example Systems", "stage": "lead", "url": null },
    { "id": "7791", "kind": "company", "email": null, "domain": "example.org", "name": "Example Labs", "stage": "lead", "url": null }
  ],
  "next_cursor": "2"
}
```

Next page, input `{ "kind": "company", "stage": "lead", "limit": 2, "cursor": "2" }`:

```bash
curl -s -X POST "https://api.hubapi.com/crm/v3/objects/companies/search" \
  -H "Authorization: Bearer $HUBSPOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filterGroups":[{"filters":[{"propertyName":"lifecyclestage","operator":"EQ","value":"lead"}]}],"properties":["domain","name","lifecyclestage"],"limit":2,"after":"2"}'
```

A response with no `paging` object ends the list and the interface return has `"next_cursor": null`.
