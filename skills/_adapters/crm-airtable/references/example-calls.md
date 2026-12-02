# Airtable example calls

Requests run as written with `AIRTABLE_TOKEN` set to a token that has `data.records:read` and `data.records:write` on the base. Responses are representative of the shape documented at https://airtable.com/developers/web/api/list-records and https://airtable.com/developers/web/api/update-multiple-records, trimmed to the fields the adapter reads.

Example mapping used in every call below (`integrations.crm.airtable`):

```json
{
  "base_id": "appK3m9XqT2LrW7Zd",
  "contact_table": "tblPq8Vn4Hc1JxS6y",
  "company_table": "tblB5dRf0WuY2aGe9",
  "contact_fields": { "email": "Email", "name": "Name", "role": "Role", "company": "Company", "stage": "Stage", "source": "Source", "notes": "Notes" },
  "company_fields": { "domain": "Domain", "name": "Name", "stage": "Stage", "source": "Source", "notes": "Notes" },
  "stage": { "contact_order": ["Lead", "Qualified", "Customer"], "company_order": ["Lead", "Qualified", "Customer"] },
  "contact_record_url_template": "https://airtable.com/appK3m9XqT2LrW7Zd/tblPq8Vn4Hc1JxS6y/{record_id}"
}
```

## upsert_contact

Interface input: `{ "email": "ada@example.com", "name": "Ada Lovelace", "role": "Staff Engineer", "company_domain": "example.com", "stage": "Qualified", "source": "webinar", "notes": "Asked about SSO" }`.

Step 1, read an existing contact:

```bash
curl -s -G "https://api.airtable.com/v0/appK3m9XqT2LrW7Zd/tblPq8Vn4Hc1JxS6y" \
  -H "Authorization: Bearer $AIRTABLE_TOKEN" \
  --data-urlencode 'filterByFormula=LOWER({Email})="ada@example.com"' \
  --data-urlencode "fields[]=Email" --data-urlencode "fields[]=Name" \
  --data-urlencode "fields[]=Stage" --data-urlencode "fields[]=Company" \
  --data-urlencode "pageSize=1"
```

Vendor response, no match:

```json
{ "records": [] }
```

Step 3, find the company by domain:

```bash
curl -s -G "https://api.airtable.com/v0/appK3m9XqT2LrW7Zd/tblB5dRf0WuY2aGe9" \
  -H "Authorization: Bearer $AIRTABLE_TOKEN" \
  --data-urlencode 'filterByFormula=LOWER({Domain})="example.com"' \
  --data-urlencode "fields[]=Domain" --data-urlencode "pageSize=1"
```

Vendor response:

```json
{
  "records": [
    { "id": "recT4nQw8LzV1pXk2", "createdTime": "2026-11-20T09:02:11.000Z", "fields": { "Domain": "example.com" } }
  ]
}
```

Step 4, upsert on the email field:

```bash
curl -s -X PATCH "https://api.airtable.com/v0/appK3m9XqT2LrW7Zd/tblPq8Vn4Hc1JxS6y" \
  -H "Authorization: Bearer $AIRTABLE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"performUpsert":{"fieldsToMergeOn":["Email"]},"records":[{"fields":{"Email":"ada@example.com","Name":"Ada Lovelace","Role":"Staff Engineer","Stage":"Qualified","Source":"webinar","Notes":"Asked about SSO","Company":["recT4nQw8LzV1pXk2"]}}]}'
```

Vendor response:

```json
{
  "createdRecords": ["recA9cHs3KdM7vNb1"],
  "updatedRecords": [],
  "records": [
    {
      "id": "recA9cHs3KdM7vNb1",
      "createdTime": "2026-11-27T10:15:02.000Z",
      "fields": { "Email": "ada@example.com", "Name": "Ada Lovelace", "Stage": "Qualified" }
    }
  ]
}
```

Interface return (the id is in `createdRecords`, so `created` is true):

```json
{ "id": "recA9cHs3KdM7vNb1", "created": true, "url": "https://airtable.com/appK3m9XqT2LrW7Zd/tblPq8Vn4Hc1JxS6y/recA9cHs3KdM7vNb1" }
```

When step 1 returns a record whose `Stage` is `Customer` and the caller sends `Qualified`, the adapter leaves `Stage` out of `fields`; the id then appears in `updatedRecords` and `created` is false.

## upsert_company

Interface input: `{ "domain": "example.com", "name": "Example Systems", "stage": "Lead", "source": "outbound", "notes": "Platform team of 40" }`.

```bash
curl -s -G "https://api.airtable.com/v0/appK3m9XqT2LrW7Zd/tblB5dRf0WuY2aGe9" \
  -H "Authorization: Bearer $AIRTABLE_TOKEN" \
  --data-urlencode 'filterByFormula=LOWER({Domain})="example.com"' \
  --data-urlencode "fields[]=Domain" --data-urlencode "fields[]=Stage" \
  --data-urlencode "pageSize=1"
```

Vendor response, no match:

```json
{ "records": [] }
```

```bash
curl -s -X PATCH "https://api.airtable.com/v0/appK3m9XqT2LrW7Zd/tblB5dRf0WuY2aGe9" \
  -H "Authorization: Bearer $AIRTABLE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"performUpsert":{"fieldsToMergeOn":["Domain"]},"records":[{"fields":{"Domain":"example.com","Name":"Example Systems","Stage":"Lead","Source":"outbound","Notes":"Platform team of 40"}}]}'
```

Vendor response:

```json
{
  "createdRecords": ["recT4nQw8LzV1pXk2"],
  "updatedRecords": [],
  "records": [
    {
      "id": "recT4nQw8LzV1pXk2",
      "createdTime": "2026-11-27T10:16:40.000Z",
      "fields": { "Domain": "example.com", "Name": "Example Systems", "Stage": "Lead" }
    }
  ]
}
```

The mapping has no `company_record_url_template`, so `url` is null:

```json
{ "id": "recT4nQw8LzV1pXk2", "created": true, "url": null }
```

## find

Interface input: `{ "kind": "contact", "email": "ada@example.com" }`.

```bash
curl -s -G "https://api.airtable.com/v0/appK3m9XqT2LrW7Zd/tblPq8Vn4Hc1JxS6y" \
  -H "Authorization: Bearer $AIRTABLE_TOKEN" \
  --data-urlencode 'filterByFormula=LOWER({Email})="ada@example.com"' \
  --data-urlencode "fields[]=Email" --data-urlencode "fields[]=Name" --data-urlencode "fields[]=Stage" \
  --data-urlencode "pageSize=50"
```

Vendor response:

```json
{
  "records": [
    {
      "id": "recA9cHs3KdM7vNb1",
      "createdTime": "2026-11-27T10:15:02.000Z",
      "fields": { "Email": "ada@example.com", "Name": "Ada Lovelace", "Stage": "Qualified" }
    }
  ]
}
```

Interface return:

```json
{ "matches": [ { "id": "recA9cHs3KdM7vNb1", "kind": "contact", "email": "ada@example.com", "domain": null, "name": "Ada Lovelace", "stage": "Qualified", "url": "https://airtable.com/appK3m9XqT2LrW7Zd/tblPq8Vn4Hc1JxS6y/recA9cHs3KdM7vNb1" } ] }
```

Company by name, input `{ "kind": "company", "name": "Example Systems" }`:

```bash
curl -s -G "https://api.airtable.com/v0/appK3m9XqT2LrW7Zd/tblB5dRf0WuY2aGe9" \
  -H "Authorization: Bearer $AIRTABLE_TOKEN" \
  --data-urlencode 'filterByFormula=LOWER({Name})="example systems"' \
  --data-urlencode "fields[]=Domain" --data-urlencode "fields[]=Name" --data-urlencode "fields[]=Stage" \
  --data-urlencode "pageSize=50"
```

A response of `{ "records": [] }` returns `{ "matches": [] }`.

## list_by_stage

Interface input: `{ "kind": "contact", "stage": "Qualified", "limit": 2 }`.

```bash
curl -s -G "https://api.airtable.com/v0/appK3m9XqT2LrW7Zd/tblPq8Vn4Hc1JxS6y" \
  -H "Authorization: Bearer $AIRTABLE_TOKEN" \
  --data-urlencode 'filterByFormula={Stage}="Qualified"' \
  --data-urlencode "fields[]=Email" --data-urlencode "fields[]=Name" --data-urlencode "fields[]=Stage" \
  --data-urlencode "pageSize=2"
```

Vendor response:

```json
{
  "records": [
    { "id": "recA9cHs3KdM7vNb1", "createdTime": "2026-11-27T10:15:02.000Z", "fields": { "Email": "ada@example.com", "Name": "Ada Lovelace", "Stage": "Qualified" } },
    { "id": "recJ2wPz6RqY4tUc8", "createdTime": "2026-11-26T14:40:09.000Z", "fields": { "Email": "grace@example.org", "Name": "Grace Hopper", "Stage": "Qualified" } }
  ],
  "offset": "itrXy1Qm4NfGh7aZb/recJ2wPz6RqY4tUc8"
}
```

Interface return:

```json
{
  "records": [
    { "id": "recA9cHs3KdM7vNb1", "kind": "contact", "email": "ada@example.com", "domain": null, "name": "Ada Lovelace", "stage": "Qualified", "url": "https://airtable.com/appK3m9XqT2LrW7Zd/tblPq8Vn4Hc1JxS6y/recA9cHs3KdM7vNb1" },
    { "id": "recJ2wPz6RqY4tUc8", "kind": "contact", "email": "grace@example.org", "domain": null, "name": "Grace Hopper", "stage": "Qualified", "url": "https://airtable.com/appK3m9XqT2LrW7Zd/tblPq8Vn4Hc1JxS6y/recJ2wPz6RqY4tUc8" }
  ],
  "next_cursor": "itrXy1Qm4NfGh7aZb/recJ2wPz6RqY4tUc8"
}
```

Next page, input `{ "kind": "contact", "stage": "Qualified", "limit": 2, "cursor": "itrXy1Qm4NfGh7aZb/recJ2wPz6RqY4tUc8" }`:

```bash
curl -s -G "https://api.airtable.com/v0/appK3m9XqT2LrW7Zd/tblPq8Vn4Hc1JxS6y" \
  -H "Authorization: Bearer $AIRTABLE_TOKEN" \
  --data-urlencode 'filterByFormula={Stage}="Qualified"' \
  --data-urlencode "fields[]=Email" --data-urlencode "fields[]=Name" --data-urlencode "fields[]=Stage" \
  --data-urlencode "pageSize=2" \
  --data-urlencode "offset=itrXy1Qm4NfGh7aZb/recJ2wPz6RqY4tUc8"
```

A response with no `offset` key ends the list and the interface return has `"next_cursor": null`.
