# Attio example calls

Requests run as written with `ATTIO_TOKEN` set to a token that has the scopes listed in `SKILL.md`. Responses are representative of the shape documented at https://docs.attio.com/rest-api/endpoint-reference/records/upsert-a-record and https://docs.attio.com/rest-api/endpoint-reference/records/list-records, trimmed to the fields the adapter reads.

Example mapping used in every call below (`integrations.crm.attio`):

```json
{
  "contact_object": "people",
  "company_object": "companies",
  "contact_fields": { "email": "email_addresses", "name": "name", "role": "job_title", "company": "company", "stage": "lifecycle_stage", "source": "lead_source", "notes": "notes" },
  "company_fields": { "domain": "domains", "name": "name", "stage": "lifecycle_stage", "source": "lead_source", "notes": "notes" },
  "stage": { "type": "select", "order": ["Lead", "Qualified", "Customer"] }
}
```

## upsert_contact

Interface input: `{ "email": "ada@example.com", "name": "Ada Lovelace", "role": "Staff Engineer", "company_domain": "example.com", "stage": "Qualified", "source": "webinar", "notes": "Asked about SSO" }`.

Step 1, look for an existing record:

```bash
curl -s -X POST "https://api.attio.com/v2/objects/people/records/query" \
  -H "Authorization: Bearer $ATTIO_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filter":{"email_addresses":"ada@example.com"},"limit":1}'
```

Vendor response, no match:

```json
{ "data": [] }
```

Step 3, the upsert:

```bash
curl -s -X PUT "https://api.attio.com/v2/objects/people/records?matching_attribute=email_addresses" \
  -H "Authorization: Bearer $ATTIO_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"data":{"values":{"email_addresses":["ada@example.com"],"name":{"first_name":"Ada","last_name":"Lovelace","full_name":"Ada Lovelace"},"job_title":"Staff Engineer","lifecycle_stage":"Qualified","lead_source":"webinar","notes":"Asked about SSO","company":[{"target_object":"companies","target_record_reference":{"match":{"domains":["example.com"]},"if_unmatched":"ignore","if_multiple_matches":"error"}}]}}}'
```

Vendor response:

```json
{
  "data": {
    "id": {
      "workspace_id": "14beef7a-99f7-4534-a87e-70b564330a4c",
      "object_id": "97052eb9-e65e-443f-a297-f2d9a4a7f795",
      "record_id": "bf071e1f-6035-429d-b874-d83ea64ea13b"
    },
    "created_at": "2026-11-27T10:15:02.114000000Z",
    "web_url": "https://app.attio.com/example-workspace/person/bf071e1f-6035-429d-b874-d83ea64ea13b"
  }
}
```

Interface return (step 1 found nothing, so `created` is true):

```json
{ "id": "bf071e1f-6035-429d-b874-d83ea64ea13b", "created": true, "url": "https://app.attio.com/example-workspace/person/bf071e1f-6035-429d-b874-d83ea64ea13b" }
```

When step 1 returns a record whose stage is `Customer` and the caller sends `Qualified`, the adapter leaves `lifecycle_stage` out of `values`, and `created` is false.

## upsert_company

Interface input: `{ "domain": "example.com", "name": "Example Systems", "stage": "Lead", "source": "outbound", "notes": "Platform team of 40" }`.

```bash
curl -s -X POST "https://api.attio.com/v2/objects/companies/records/query" \
  -H "Authorization: Bearer $ATTIO_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filter":{"domains":{"domain":{"$eq":"example.com"}}},"limit":1}'
```

Vendor response, no match:

```json
{ "data": [] }
```

```bash
curl -s -X PUT "https://api.attio.com/v2/objects/companies/records?matching_attribute=domains" \
  -H "Authorization: Bearer $ATTIO_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"data":{"values":{"domains":["example.com"],"name":"Example Systems","lifecycle_stage":"Lead","lead_source":"outbound","notes":"Platform team of 40"}}}'
```

Vendor response:

```json
{
  "data": {
    "id": {
      "workspace_id": "14beef7a-99f7-4534-a87e-70b564330a4c",
      "object_id": "7c430b6d-fa5b-48c6-bfa7-9520c088c7bc",
      "record_id": "5d1e4c0a-2b7f-4a39-9d52-7a1f0a3b8c11"
    },
    "created_at": "2026-11-27T10:16:40.502000000Z",
    "web_url": "https://app.attio.com/example-workspace/company/5d1e4c0a-2b7f-4a39-9d52-7a1f0a3b8c11"
  }
}
```

Interface return:

```json
{ "id": "5d1e4c0a-2b7f-4a39-9d52-7a1f0a3b8c11", "created": true, "url": "https://app.attio.com/example-workspace/company/5d1e4c0a-2b7f-4a39-9d52-7a1f0a3b8c11" }
```

## find

Interface input: `{ "kind": "contact", "email": "ada@example.com" }`.

```bash
curl -s -X POST "https://api.attio.com/v2/objects/people/records/query" \
  -H "Authorization: Bearer $ATTIO_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filter":{"email_addresses":"ada@example.com"},"limit":50}'
```

Vendor response:

```json
{
  "data": [
    {
      "id": { "record_id": "bf071e1f-6035-429d-b874-d83ea64ea13b" },
      "web_url": "https://app.attio.com/example-workspace/person/bf071e1f-6035-429d-b874-d83ea64ea13b",
      "values": {
        "email_addresses": [ { "active_until": null, "attribute_type": "email-address", "email_address": "ada@example.com" } ],
        "name": [ { "active_until": null, "attribute_type": "personal-name", "full_name": "Ada Lovelace" } ],
        "lifecycle_stage": [ { "active_until": null, "attribute_type": "select", "option": { "title": "Qualified" } } ]
      }
    }
  ]
}
```

Interface return:

```json
{ "matches": [ { "id": "bf071e1f-6035-429d-b874-d83ea64ea13b", "kind": "contact", "email": "ada@example.com", "domain": null, "name": "Ada Lovelace", "stage": "Qualified", "url": "https://app.attio.com/example-workspace/person/bf071e1f-6035-429d-b874-d83ea64ea13b" } ] }
```

Company by domain, input `{ "kind": "company", "domain": "example.com" }`:

```bash
curl -s -X POST "https://api.attio.com/v2/objects/companies/records/query" \
  -H "Authorization: Bearer $ATTIO_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filter":{"domains":{"domain":{"$eq":"example.com"}}},"limit":50}'
```

Vendor response with no match is `{ "data": [] }`; the interface return is `{ "matches": [] }`.

## list_by_stage

Interface input: `{ "kind": "contact", "stage": "Qualified", "limit": 2 }`.

```bash
curl -s -X POST "https://api.attio.com/v2/objects/people/records/query" \
  -H "Authorization: Bearer $ATTIO_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filter":{"lifecycle_stage":"Qualified"},"limit":2,"offset":0}'
```

Vendor response:

```json
{
  "data": [
    {
      "id": { "record_id": "bf071e1f-6035-429d-b874-d83ea64ea13b" },
      "web_url": "https://app.attio.com/example-workspace/person/bf071e1f-6035-429d-b874-d83ea64ea13b",
      "values": {
        "email_addresses": [ { "active_until": null, "email_address": "ada@example.com" } ],
        "name": [ { "active_until": null, "full_name": "Ada Lovelace" } ],
        "lifecycle_stage": [ { "active_until": null, "option": { "title": "Qualified" } } ]
      }
    },
    {
      "id": { "record_id": "0c9d7a52-61f4-4e0b-8b2e-3f6a9d1e5b77" },
      "web_url": "https://app.attio.com/example-workspace/person/0c9d7a52-61f4-4e0b-8b2e-3f6a9d1e5b77",
      "values": {
        "email_addresses": [ { "active_until": null, "email_address": "grace@example.org" } ],
        "name": [ { "active_until": null, "full_name": "Grace Hopper" } ],
        "lifecycle_stage": [ { "active_until": null, "option": { "title": "Qualified" } } ]
      }
    }
  ]
}
```

Two records came back and `limit` is 2, so the page may not be the last; the interface return carries the next offset as the cursor:

```json
{
  "records": [
    { "id": "bf071e1f-6035-429d-b874-d83ea64ea13b", "kind": "contact", "email": "ada@example.com", "domain": null, "name": "Ada Lovelace", "stage": "Qualified", "url": "https://app.attio.com/example-workspace/person/bf071e1f-6035-429d-b874-d83ea64ea13b" },
    { "id": "0c9d7a52-61f4-4e0b-8b2e-3f6a9d1e5b77", "kind": "contact", "email": "grace@example.org", "domain": null, "name": "Grace Hopper", "stage": "Qualified", "url": "https://app.attio.com/example-workspace/person/0c9d7a52-61f4-4e0b-8b2e-3f6a9d1e5b77" }
  ],
  "next_cursor": "2"
}
```

Next page, input `{ "kind": "contact", "stage": "Qualified", "limit": 2, "cursor": "2" }`:

```bash
curl -s -X POST "https://api.attio.com/v2/objects/people/records/query" \
  -H "Authorization: Bearer $ATTIO_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filter":{"lifecycle_stage":"Qualified"},"limit":2,"offset":2}'
```

A response with fewer than 2 records ends the list and the interface return has `"next_cursor": null`.
