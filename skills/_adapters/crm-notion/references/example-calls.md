# Notion adapter: example calls

Requests use `$NOTION_API_KEY`. Responses are representative of Notion's documented page and list shapes, trimmed to the fields the adapter reads. Names, domains and ids are invented. The mapping used throughout (`integrations.crm.notion`):

```json
{
  "contact": {
    "data_source_id": "d9824bdc-8445-4327-be8b-5b47500af6ce",
    "properties": {
      "name": { "name": "Name", "type": "title" },
      "email": { "name": "Email", "type": "email" },
      "role": { "name": "Role", "type": "rich_text" },
      "company_domain": { "name": "Company domain", "type": "rich_text" },
      "stage": { "name": "Stage", "type": "select" },
      "source": { "name": "Source", "type": "select" },
      "notes": { "name": "Notes", "type": "rich_text" }
    },
    "stages": ["Lead", "Engaged", "Qualified", "Customer"]
  },
  "company": {
    "data_source_id": "3b5f1c70-92de-4a18-b6c4-0e7d8a21f549",
    "properties": {
      "name": { "name": "Name", "type": "title" },
      "domain": { "name": "Domain", "type": "rich_text" },
      "stage": { "name": "Stage", "type": "select" },
      "source": { "name": "Source", "type": "select" },
      "notes": { "name": "Notes", "type": "rich_text" }
    },
    "stages": ["Lead", "Engaged", "Qualified", "Customer"]
  }
}
```

## `find` (contact by email)

Request:

```bash
curl -s -X POST "https://api.notion.com/v1/data_sources/d9824bdc-8445-4327-be8b-5b47500af6ce/query" \
  -H "Authorization: Bearer $NOTION_API_KEY" \
  -H "Notion-Version: 2026-03-11" \
  -H "Content-Type: application/json" \
  -d '{ "filter": { "property": "Email", "email": { "ends_with": "ada@example.com" } }, "page_size": 20 }'
```

Notion response:

```json
{
  "object": "list",
  "results": [
    {
      "object": "page",
      "id": "5e2a7c14-0b93-4d6f-8a1e-c3f9d0b72a68",
      "url": "https://www.notion.so/Ada-Example-5e2a7c140b934d6f8a1ec3f9d0b72a68",
      "properties": {
        "Name": { "type": "title", "title": [ { "plain_text": "Ada Example" } ] },
        "Email": { "type": "email", "email": "ada@example.com" },
        "Stage": { "type": "select", "select": { "name": "Engaged" } }
      }
    }
  ],
  "has_more": false,
  "next_cursor": null
}
```

Interface return (the adapter checked that the email equals the input):

```json
{ "matches": [ { "id": "5e2a7c14-0b93-4d6f-8a1e-c3f9d0b72a68", "kind": "contact", "email": "ada@example.com", "domain": null, "name": "Ada Example", "stage": "Engaged", "url": "https://www.notion.so/Ada-Example-5e2a7c140b934d6f8a1ec3f9d0b72a68" } ] }
```

## `find` (company by domain)

Request:

```bash
curl -s -X POST "https://api.notion.com/v1/data_sources/3b5f1c70-92de-4a18-b6c4-0e7d8a21f549/query" \
  -H "Authorization: Bearer $NOTION_API_KEY" \
  -H "Notion-Version: 2026-03-11" \
  -H "Content-Type: application/json" \
  -d '{ "filter": { "property": "Domain", "rich_text": { "equals": "examplelabs.dev" } }, "page_size": 20 }'
```

Notion response:

```json
{
  "object": "list",
  "results": [
    {
      "object": "page",
      "id": "a47d9e03-6c21-4b58-93f0-2d1e8c5b7a14",
      "url": "https://www.notion.so/Example-Labs-a47d9e036c214b5893f02d1e8c5b7a14",
      "properties": {
        "Name": { "type": "title", "title": [ { "plain_text": "Example Labs" } ] },
        "Domain": { "type": "rich_text", "rich_text": [ { "plain_text": "examplelabs.dev" } ] },
        "Stage": { "type": "select", "select": { "name": "Lead" } }
      }
    }
  ],
  "has_more": false,
  "next_cursor": null
}
```

Interface return:

```json
{ "matches": [ { "id": "a47d9e03-6c21-4b58-93f0-2d1e8c5b7a14", "kind": "company", "email": null, "domain": "examplelabs.dev", "name": "Example Labs", "stage": "Lead", "url": "https://www.notion.so/Example-Labs-a47d9e036c214b5893f02d1e8c5b7a14" } ] }
```

## `upsert_contact` (new contact)

The email query returned no results. Request:

```bash
curl -s -X POST "https://api.notion.com/v1/pages" \
  -H "Authorization: Bearer $NOTION_API_KEY" \
  -H "Notion-Version: 2026-03-11" \
  -H "Content-Type: application/json" \
  -d '{
    "parent": { "type": "data_source_id", "data_source_id": "d9824bdc-8445-4327-be8b-5b47500af6ce" },
    "properties": {
      "Name": { "title": [ { "text": { "content": "Grace Sample" } } ] },
      "Email": { "email": "grace@examplelabs.dev" },
      "Role": { "rich_text": [ { "text": { "content": "Staff Engineer" } } ] },
      "Company domain": { "rich_text": [ { "text": { "content": "examplelabs.dev" } } ] },
      "Stage": { "select": { "name": "Lead" } },
      "Source": { "select": { "name": "Conference" } }
    }
  }'
```

Notion response:

```json
{
  "object": "page",
  "id": "c8f1b6a2-3d47-4e90-a5b7-9e0d2f4c6813",
  "url": "https://www.notion.so/Grace-Sample-c8f1b6a23d474e90a5b79e0d2f4c6813"
}
```

Interface return:

```json
{ "id": "c8f1b6a2-3d47-4e90-a5b7-9e0d2f4c6813", "created": true, "url": "https://www.notion.so/Grace-Sample-c8f1b6a23d474e90a5b79e0d2f4c6813" }
```

## `upsert_contact` (existing contact, stage raised, note appended)

The query found page `5e2a7c14-0b93-4d6f-8a1e-c3f9d0b72a68` at `Engaged` with one existing note item. The caller sends `Qualified` (after the current stage in the list, so it is applied) and a note. The existing note item is sent back first, so the array replacement keeps it. Request:

```bash
curl -s -X PATCH "https://api.notion.com/v1/pages/5e2a7c14-0b93-4d6f-8a1e-c3f9d0b72a68" \
  -H "Authorization: Bearer $NOTION_API_KEY" \
  -H "Notion-Version: 2026-03-11" \
  -H "Content-Type: application/json" \
  -d '{
    "properties": {
      "Stage": { "select": { "name": "Qualified" } },
      "Notes": { "rich_text": [
        { "text": { "content": "Met at the webinar." } },
        { "text": { "content": "\nAsked for a security review." } }
      ] }
    }
  }'
```

Notion response:

```json
{
  "object": "page",
  "id": "5e2a7c14-0b93-4d6f-8a1e-c3f9d0b72a68",
  "url": "https://www.notion.so/Ada-Example-5e2a7c140b934d6f8a1ec3f9d0b72a68"
}
```

Interface return:

```json
{ "id": "5e2a7c14-0b93-4d6f-8a1e-c3f9d0b72a68", "created": false, "url": "https://www.notion.so/Ada-Example-5e2a7c140b934d6f8a1ec3f9d0b72a68" }
```

## `upsert_company` (new company)

The domain query returned no results. Request:

```bash
curl -s -X POST "https://api.notion.com/v1/pages" \
  -H "Authorization: Bearer $NOTION_API_KEY" \
  -H "Notion-Version: 2026-03-11" \
  -H "Content-Type: application/json" \
  -d '{
    "parent": { "type": "data_source_id", "data_source_id": "3b5f1c70-92de-4a18-b6c4-0e7d8a21f549" },
    "properties": {
      "Name": { "title": [ { "text": { "content": "Sample Systems" } } ] },
      "Domain": { "rich_text": [ { "text": { "content": "samplesystems.io" } } ] },
      "Stage": { "select": { "name": "Lead" } },
      "Source": { "select": { "name": "Outbound" } }
    }
  }'
```

Notion response:

```json
{
  "object": "page",
  "id": "e19b4d70-5a8c-4f23-b6d1-7c0a3e9f2b85",
  "url": "https://www.notion.so/Sample-Systems-e19b4d705a8c4f23b6d17c0a3e9f2b85"
}
```

Interface return:

```json
{ "id": "e19b4d70-5a8c-4f23-b6d1-7c0a3e9f2b85", "created": true, "url": "https://www.notion.so/Sample-Systems-e19b4d705a8c4f23b6d17c0a3e9f2b85" }
```

## `list_by_stage`

Request (contacts at `Qualified`, 1 per page):

```bash
curl -s -X POST "https://api.notion.com/v1/data_sources/d9824bdc-8445-4327-be8b-5b47500af6ce/query" \
  -H "Authorization: Bearer $NOTION_API_KEY" \
  -H "Notion-Version: 2026-03-11" \
  -H "Content-Type: application/json" \
  -d '{ "filter": { "property": "Stage", "select": { "equals": "Qualified" } }, "page_size": 1 }'
```

Notion response:

```json
{
  "object": "list",
  "results": [
    {
      "object": "page",
      "id": "5e2a7c14-0b93-4d6f-8a1e-c3f9d0b72a68",
      "url": "https://www.notion.so/Ada-Example-5e2a7c140b934d6f8a1ec3f9d0b72a68",
      "properties": {
        "Name": { "type": "title", "title": [ { "plain_text": "Ada Example" } ] },
        "Email": { "type": "email", "email": "ada@example.com" },
        "Stage": { "type": "select", "select": { "name": "Qualified" } }
      }
    }
  ],
  "has_more": true,
  "next_cursor": "7f3c1a9e-2b64-4d08-95ea-b0c41d7e6a23"
}
```

Interface return:

```json
{
  "records": [
    { "id": "5e2a7c14-0b93-4d6f-8a1e-c3f9d0b72a68", "kind": "contact", "email": "ada@example.com", "domain": null, "name": "Ada Example", "stage": "Qualified", "url": "https://www.notion.so/Ada-Example-5e2a7c140b934d6f8a1ec3f9d0b72a68" }
  ],
  "next_cursor": "7f3c1a9e-2b64-4d08-95ea-b0c41d7e6a23"
}
```

The next call repeats the request with `"start_cursor": "7f3c1a9e-2b64-4d08-95ea-b0c41d7e6a23"` added to the body.
