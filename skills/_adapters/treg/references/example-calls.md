# Example calls: treg adapter

Requests are runnable with a Treg token in `TREG_TOKEN`. With a personal sign-in token, add `-H "X-Treg-Org: $TREG_ORG"` to each `curl`. Responses are representative of the shapes in Treg's docs (https://treg.to/skill.md) and DataForSEO's docs (https://docs.dataforseo.com/v3/), trimmed to the fields the adapter reads. Each example shows the vendor response and the interface return it maps to.

## call_provider: a routed AI-search answer

```bash
curl -sS -D - -X POST "https://treg.to/call/treg.ai-search.chatgpt.scrape" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -H "X-Treg-Route-Max-Cost: 0.05" \
  -d '{"q":"best form builder for a small business","country":"US"}'
```

Vendor response (headers, then body):

```http
HTTP/2 200
x-treg-cost-micro: 2800
x-treg-call-id: c_4d7e91ab20
x-treg-served-by: cloro
```

```json
{
  "output": {
    "answer": "For a small business, look for a form builder with free submissions, conditional logic and integrations. Common picks are Tally, Google Forms and Fillout.",
    "markdown": "For a small business, look for a form builder with **free submissions**, conditional logic and integrations.",
    "sources": [
      { "position": 1, "label": "Tally", "url": "https://tally.so/", "footnote": true },
      { "position": 2, "label": "Google Forms", "url": "https://forms.google.com/", "footnote": true }
    ]
  },
  "_treg": { "served_by": "cloro", "charged_micro": 2800 }
}
```

Interface return:

```json
{
  "body": {
    "output": {
      "answer": "For a small business, look for a form builder with free submissions, conditional logic and integrations. Common picks are Tally, Google Forms and Fillout.",
      "markdown": "For a small business, look for a form builder with **free submissions**, conditional logic and integrations.",
      "sources": [
        { "position": 1, "label": "Tally", "url": "https://tally.so/", "footnote": true },
        { "position": 2, "label": "Google Forms", "url": "https://forms.google.com/", "footnote": true }
      ]
    },
    "_treg": { "served_by": "cloro", "charged_micro": 2800 }
  },
  "cost_usd": 0.0028,
  "call_id": "c_4d7e91ab20",
  "served_by": "cloro"
}
```

## call_provider: Google AI Overview through a provider path

DataForSEO's live endpoint takes a JSON array with exactly one task. `load_async_ai_overview` asks for overviews that Google loads asynchronously.

```bash
curl -sS -D - -X POST "https://treg.to/call/dataforseo/serp/google/organic/live/advanced" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -H "X-Treg-Route-Max-Cost: 0.05" \
  -d '[{"keyword":"best form builder","location_code":2840,"language_code":"en","device":"desktop","load_async_ai_overview":true}]'
```

Vendor response:

```http
HTTP/2 200
x-treg-cost-micro: 6000
x-treg-call-id: c_91b05e7712
```

```json
{
  "status_code": 20000,
  "cost": 0.006,
  "tasks": [
    {
      "status_code": 20000,
      "result": [
        {
          "keyword": "best form builder",
          "item_types": ["ai_overview", "organic"],
          "items": [
            {
              "type": "ai_overview",
              "asynchronous_ai_overview": true,
              "markdown": "Popular form builders include Tally, Google Forms and Typeform.",
              "references": [
                {
                  "type": "ai_overview_reference",
                  "source": "Tally",
                  "domain": "tally.so",
                  "url": "https://tally.so/",
                  "title": "Tally: simple online forms",
                  "text": "Create forms by typing."
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```

Interface return:

```json
{
  "body": {
    "status_code": 20000,
    "cost": 0.006,
    "tasks": [
      {
        "status_code": 20000,
        "result": [
          {
            "keyword": "best form builder",
            "item_types": ["ai_overview", "organic"],
            "items": [
              {
                "type": "ai_overview",
                "asynchronous_ai_overview": true,
                "markdown": "Popular form builders include Tally, Google Forms and Typeform.",
                "references": [
                  {
                    "type": "ai_overview_reference",
                    "source": "Tally",
                    "domain": "tally.so",
                    "url": "https://tally.so/",
                    "title": "Tally: simple online forms",
                    "text": "Create forms by typing."
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "cost_usd": 0.006,
  "call_id": "c_91b05e7712",
  "served_by": null
}
```

A DataForSEO task status other than 20000 inside a 200 response arrives with the header `X-Treg-Upstream-Failed`; the adapter reports that failure and does not read `result`.

## call_provider: a work email with verification and an idempotency key

```bash
curl -sS -D - -X POST "https://treg.to/call/treg.people.email.find" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: email-find-example-com-ada-example-2026-11-27" \
  -H "X-Treg-Route-Max-Cost: 0.25" \
  -H "X-Treg-Route-Verify: true" \
  -d '{"domain":"example.com","full_name":"Ada Example"}'
```

Vendor response:

```http
HTTP/2 200
x-treg-cost-micro: 9650
x-treg-call-id: c_20af6c34d8
x-treg-served-by: tomba
```

```json
{
  "output": { "email": "ada@example.com" },
  "_treg": {
    "served_by": "tomba",
    "charged_micro": 9650,
    "domain_match": true,
    "verification": { "verdict": "valid" }
  }
}
```

Interface return:

```json
{
  "body": {
    "output": { "email": "ada@example.com" },
    "_treg": {
      "served_by": "tomba",
      "charged_micro": 9650,
      "domain_match": true,
      "verification": { "verdict": "valid" }
    }
  },
  "cost_usd": 0.00965,
  "call_id": "c_20af6c34d8",
  "served_by": "tomba"
}
```

Repeating this request with the same `Idempotency-Key` after a timeout returns the stored answer with `x-treg-idempotent-replay: true` and `x-treg-cost-micro: 0`, and the adapter returns `cost_usd: 0`.

## call_provider: keyword volume through a routed id

```bash
curl -sS -D - -X POST "https://treg.to/call/treg.google.keywords.volume" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "Content-Type: application/json" \
  -H "X-Treg-Route-Max-Cost: 0.10" \
  -d '{"keywords":["online form builder","free survey tool"],"country":"us","language":"en"}'
```

Vendor response (provider-native rows in `output.rows`):

```http
HTTP/2 200
x-treg-cost-micro: 3580
x-treg-call-id: c_6e1d0b9f43
x-treg-served-by: seranking
```

```json
{
  "output": {
    "rows": [
      { "keyword": "online form builder", "volume": 12100, "cpc": 3.4, "difficulty": 61 },
      { "keyword": "free survey tool", "volume": 2900, "cpc": 2.1, "difficulty": 48 }
    ]
  },
  "_treg": { "served_by": "seranking", "charged_micro": 3580 }
}
```

Interface return:

```json
{
  "body": {
    "output": {
      "rows": [
        { "keyword": "online form builder", "volume": 12100, "cpc": 3.4, "difficulty": 61 },
        { "keyword": "free survey tool", "volume": 2900, "cpc": 2.1, "difficulty": 48 }
      ]
    },
    "_treg": { "served_by": "seranking", "charged_micro": 3580 }
  },
  "cost_usd": 0.00358,
  "call_id": "c_6e1d0b9f43",
  "served_by": "seranking"
}
```

## catalog_search

CLI form (the MCP tool `catalog_search` takes the same search text):

```bash
treg --json catalog search "Google AI Mode" --limit 3
```

Vendor response (trimmed to the fields the adapter reads):

```json
{
  "query": "Google AI Mode",
  "verdict": "closest",
  "results": [
    { "id": "dataforseo.x.serp-google-ai-mode-live-advanced", "capability": "google.serp.ai_mode", "name": "Google AI Mode results for a keyword, live", "cost": { "usd": 0.004 } },
    { "id": "cloro.google.serp.ai_mode", "capability": "google.serp.ai_mode", "name": "Google AI Mode answer, text, sources, products, places", "cost": { "usd": 0.0024 } },
    { "id": "litescrape.google.serp.ai_mode", "capability": "google.serp.ai_mode", "name": "Get Google AI Mode answer", "cost": { "usd": 0.00015 } }
  ]
}
```

Interface return:

```json
{
  "verdict": "closest",
  "results": [
    { "id": "dataforseo.x.serp-google-ai-mode-live-advanced", "job": "google.serp.ai_mode", "price_usd": 0.004, "name": "Google AI Mode results for a keyword, live" },
    { "id": "cloro.google.serp.ai_mode", "job": "google.serp.ai_mode", "price_usd": 0.0024, "name": "Google AI Mode answer, text, sources, products, places" },
    { "id": "litescrape.google.serp.ai_mode", "job": "google.serp.ai_mode", "price_usd": 0.00015, "name": "Get Google AI Mode answer" }
  ]
}
```

A search the catalog cannot serve returns `{ "verdict": "none", "results": [] }`, for example for `treg --json catalog search "Microsoft Copilot answer"`.

## catalog_get

```bash
treg --json catalog get dataforseo.x.serp-google-ai-mode-live-advanced
```

Vendor response (trimmed):

```json
{
  "endpoint": {
    "id": "dataforseo.x.serp-google-ai-mode-live-advanced",
    "summary": "Google AI Mode SERP API provides search results from the AI Mode feature of Google Search.",
    "method": "POST",
    "path": "/serp/google/ai_mode/live/advanced",
    "cost": { "usd": 0.004 },
    "input": {
      "bodyType": "json",
      "body": {
        "keyword": { "type": "string", "required": false, "note": "required field; up to 700 characters" },
        "location_code": { "type": "integer", "required": false, "note": "required if location_name or location_coordinate is not set" },
        "language_code": { "type": "string", "required": false, "note": "required if language_name is not set" }
      }
    }
  },
  "provider": {
    "limits": "2000 requests/min; Live routes: exactly one task per POST",
    "docs": "https://docs.dataforseo.com/v3/"
  },
  "call_template": "treg call dataforseo.x.serp-google-ai-mode-live-advanced --method POST --data '[{\"language_code\":\"en\",\"location_code\":2840,\"keyword\":\"what is google ai mode\"}]'"
}
```

Interface return:

```json
{
  "id": "dataforseo.x.serp-google-ai-mode-live-advanced",
  "summary": "Google AI Mode SERP API provides search results from the AI Mode feature of Google Search.",
  "price": 0.004,
  "requires": ["keyword", "location_code or location_name", "language_code or language_name"],
  "params": [
    { "in": "body", "name": "keyword", "type": "string", "required": false, "note": "required field; up to 700 characters" },
    { "in": "body", "name": "location_code", "type": "integer", "required": false, "note": "required if location_name or location_coordinate is not set" },
    { "in": "body", "name": "language_code", "type": "string", "required": false, "note": "required if language_name is not set" }
  ],
  "upstream": "POST /serp/google/ai_mode/live/advanced",
  "limits": "2000 requests/min; Live routes: exactly one task per POST",
  "docs": "https://docs.dataforseo.com/v3/",
  "call": "treg call dataforseo.x.serp-google-ai-mode-live-advanced --method POST --data '[{\"language_code\":\"en\",\"location_code\":2840,\"keyword\":\"what is google ai mode\"}]'"
}
```

For this id the provider marks every field optional in its schema and states in each note which are required; the adapter's `requires` list carries what the notes say.

## balance

```bash
treg --json balance
```

Vendor response (trimmed):

```json
{
  "balance_micro": 4250000,
  "balance_usd": 4.25
}
```

Interface return:

```json
{ "balance_usd": 4.25, "balance_micro": 4250000 }
```
