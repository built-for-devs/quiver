# Example calls: magister adapter

Requests are runnable with a Magister API key in `MAGISTER_API_KEY`. Responses are representative of the shapes in Magister's API docs (https://magistermarketing.com/docs/api and https://api.magistermarketing.com/v1/openapi.json), trimmed to the fields the adapter reads. Each example shows the vendor response and the interface return it maps to. Operations with no documented endpoint have no request.

## list_visibility_sets

```bash
curl -sS https://api.magistermarketing.com/v1/projects/5b3a1c62-7d2e-4f0a-9c1b-8e4d6a2f9b10/ai-visibility/sets \
  -H "Authorization: Bearer $MAGISTER_API_KEY"
```

Vendor response. The docs describe `data` as the brand's tracked sets with scores, mention and citation rates, share of voice and changes, and list no field names for it; the keys below reuse the names Magister documents for a check result and are representative:

```json
{
  "data": {
    "sets": [
      {
        "id": "c1a9e3f4-2b7d-4e68-a5f0-3d9b7c1e2a64",
        "score": 48,
        "mention_rate": 67,
        "citation_rate": 40
      }
    ]
  },
  "credits_charged": 0,
  "request_id": "0b6f6f0e-39f6-4a63-9a53-7a0d2a3c1e11"
}
```

Interface return:

```json
{
  "project_id": "5b3a1c62-7d2e-4f0a-9c1b-8e4d6a2f9b10",
  "data": {
    "sets": [
      {
        "id": "c1a9e3f4-2b7d-4e68-a5f0-3d9b7c1e2a64",
        "score": 48,
        "mention_rate": 67,
        "citation_rate": 40
      }
    ]
  },
  "credits_charged": 0
}
```

## get_visibility_round

```bash
curl -sS https://api.magistermarketing.com/v1/projects/5b3a1c62-7d2e-4f0a-9c1b-8e4d6a2f9b10/ai-visibility/sets/c1a9e3f4-2b7d-4e68-a5f0-3d9b7c1e2a64 \
  -H "Authorization: Bearer $MAGISTER_API_KEY"
```

Vendor response (same note on `data` as above):

```json
{
  "data": {
    "id": "c1a9e3f4-2b7d-4e68-a5f0-3d9b7c1e2a64",
    "score": 48,
    "mention_rate": 67,
    "citation_rate": 40
  },
  "credits_charged": 0,
  "request_id": "7c2f0a31-5d44-4be9-8f67-1a3e9d0b5c22"
}
```

Interface return:

```json
{
  "project_id": "5b3a1c62-7d2e-4f0a-9c1b-8e4d6a2f9b10",
  "set_id": "c1a9e3f4-2b7d-4e68-a5f0-3d9b7c1e2a64",
  "data": {
    "id": "c1a9e3f4-2b7d-4e68-a5f0-3d9b7c1e2a64",
    "score": 48,
    "mention_rate": 67,
    "citation_rate": 40
  },
  "credits_charged": 0
}
```

## get_citation_gaps

No documented endpoint. The adapter returns:

```json
{ "unavailable": "No documented endpoint" }
```

## run_aeo_audit

Start the audit (free, answers 202):

```bash
curl -sS -X POST https://api.magistermarketing.com/v1/audits/aeo \
  -H "Authorization: Bearer $MAGISTER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com/pricing","max_credits":5}'
```

Vendor response:

```json
{
  "job_id": "3791ea10-980a-4105-9003-9bae1a08a2de",
  "status": "running",
  "status_url": "/v1/jobs/3791ea10-980a-4105-9003-9bae1a08a2de",
  "poll_after_seconds": 15,
  "credits_charged": 0,
  "request_id": "3791ea10-980a-4105-9003-9bae1a08a2de"
}
```

Poll with the same key, waiting `poll_after_seconds` between polls while `status` is `running`:

```bash
curl -sS https://api.magistermarketing.com/v1/jobs/3791ea10-980a-4105-9003-9bae1a08a2de \
  -H "Authorization: Bearer $MAGISTER_API_KEY"
```

Vendor response when finished (from Magister's published example, trimmed):

```json
{
  "job_id": "3791ea10-980a-4105-9003-9bae1a08a2de",
  "kind": "aeo_check",
  "status": "succeeded",
  "created_at": "2026-11-12T01:37:16.129373+00:00",
  "finished_at": "2026-11-12T01:37:18.556616+00:00",
  "credits_charged": 0,
  "result": {
    "url": "https://example.com/pricing",
    "checks_total": 21,
    "checks_passed": 15,
    "checks": [
      {
        "id": "llms_txt",
        "pass": true,
        "label": "llms.txt",
        "value": "Present",
        "detail": "Found at https://example.com/llms.txt (4316 bytes)",
        "category": "discovery",
        "unverified": false,
        "informational": false
      },
      {
        "id": "llms_full_txt",
        "pass": false,
        "label": "llms-full.txt",
        "value": "Missing",
        "detail": "No llms-full.txt found. This extended file provides detailed context for AI models.",
        "category": "discovery",
        "unverified": false,
        "informational": false
      }
    ]
  },
  "report_url": "https://api.magistermarketing.com/v1/jobs/3791ea10-980a-4105-9003-9bae1a08a2de/report",
  "share_url": "https://api.magistermarketing.com/v1/reports/3791ea10-980a-4105-9003-9bae1a08a2de.1769817663.0d4468395608c639b19dd7fc242ab86f"
}
```

Interface return:

```json
{
  "job_id": "3791ea10-980a-4105-9003-9bae1a08a2de",
  "status": "succeeded",
  "checks_total": 21,
  "checks_passed": 15,
  "checks": [
    { "id": "llms_txt", "label": "llms.txt", "category": "discovery", "pass": true, "value": "Present", "detail": "Found at https://example.com/llms.txt (4316 bytes)", "unverified": false, "informational": false },
    { "id": "llms_full_txt", "label": "llms-full.txt", "category": "discovery", "pass": false, "value": "Missing", "detail": "No llms-full.txt found. This extended file provides detailed context for AI models.", "unverified": false, "informational": false }
  ],
  "report_url": "https://api.magistermarketing.com/v1/jobs/3791ea10-980a-4105-9003-9bae1a08a2de/report",
  "share_url": "https://api.magistermarketing.com/v1/reports/3791ea10-980a-4105-9003-9bae1a08a2de.1769817663.0d4468395608c639b19dd7fc242ab86f",
  "credits_charged": 0
}
```

## query_analytics

No documented endpoint. The adapter returns:

```json
{ "unavailable": "No documented endpoint" }
```

## get_keyword_metrics

```bash
curl -sS -X POST https://api.magistermarketing.com/v1/keywords/research \
  -H "Authorization: Bearer $MAGISTER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"domain":"example.com","seed":"online form builder","limit":2}'
```

Vendor response (from Magister's published example, trimmed):

```json
{
  "data": {
    "domain": "example.com",
    "seed": "online form builder",
    "partial": false,
    "failed_sections": [],
    "site": {
      "ranking_keywords": "100-1k",
      "paid_keywords": "under 10",
      "monthly_search_visits": "1k-10k"
    },
    "keywords": [
      {
        "keyword": "form online builder",
        "source": "suggestion",
        "opportunity": 78,
        "intent": "commercial",
        "demand": "10k-100k",
        "difficulty": "easy",
        "position": null,
        "cluster": "online form builder",
        "action": "Make a page that compares the options and makes your case."
      },
      {
        "keyword": "free online html form builder",
        "source": "suggestion",
        "opportunity": 58,
        "intent": "commercial",
        "demand": "1k-10k",
        "difficulty": "easy",
        "position": null,
        "cluster": "html",
        "action": "Make a page that compares the options and makes your case."
      }
    ],
    "clusters": [
      { "cluster": "online form builder", "keywords": 11 },
      { "cluster": "website", "keywords": 5 }
    ]
  },
  "credits_charged": 9.92,
  "request_id": "560c6fae-a58b-4a50-b9eb-059fd6531004"
}
```

Interface return:

```json
{
  "domain": "example.com",
  "seed": "online form builder",
  "partial": false,
  "failed_sections": [],
  "site": { "ranking_keywords": "100-1k", "paid_keywords": "under 10", "monthly_search_visits": "1k-10k" },
  "keywords": [
    { "keyword": "form online builder", "source": "suggestion", "opportunity": 78, "intent": "commercial", "demand": "10k-100k", "difficulty": "easy", "position": null, "cluster": "online form builder", "action": "Make a page that compares the options and makes your case." },
    { "keyword": "free online html form builder", "source": "suggestion", "opportunity": 58, "intent": "commercial", "demand": "1k-10k", "difficulty": "easy", "position": null, "cluster": "html", "action": "Make a page that compares the options and makes your case." }
  ],
  "clusters": [
    { "cluster": "online form builder", "keywords": 11 },
    { "cluster": "website", "keywords": 5 }
  ],
  "credits_charged": 9.92
}
```

## list_monitoring_matches

No documented endpoint. The adapter returns:

```json
{ "unavailable": "No documented endpoint" }
```

## extract_brand

```bash
curl -sS -X POST https://api.magistermarketing.com/v1/brand/extract \
  -H "Authorization: Bearer $MAGISTER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"domain":"example.com"}'
```

Vendor response (from Magister's published example, trimmed):

```json
{
  "data": {
    "domain": "example.com",
    "url": "https://example.com",
    "brand": {
      "essence": "Example makes creating professional online forms simple: type your questions like you would in a document, with no coding required.",
      "voice": {
        "adjectives": ["clear", "friendly", "playful", "reassuring"],
        "description": "Approachable and direct, making form creation feel easy without glossing over practical details.",
        "write_like": ["Use plain language that makes getting started feel effortless."],
        "avoid": ["Avoid technical jargon when a plain explanation will do."]
      },
      "positioning": {
        "statement": "A simple, no-code online form builder that lets people create professional forms by typing.",
        "differentiators": ["A document-like editor: create forms by typing questions and inserting blocks."]
      },
      "visual": {
        "logo_url": "https://example.com/images/logo.png",
        "colors": ["#0070D7", "#FFFFFF"],
        "vibe": "Clean, playful forms with a document-like feel.",
        "fonts": ["Inter"]
      }
    }
  },
  "credits_charged": 2.04,
  "request_id": "6a2ec616-0671-4800-b3bb-cc50095a7699"
}
```

Interface return:

```json
{
  "domain": "example.com",
  "url": "https://example.com",
  "brand": {
    "essence": "Example makes creating professional online forms simple: type your questions like you would in a document, with no coding required.",
    "voice": {
      "adjectives": ["clear", "friendly", "playful", "reassuring"],
      "description": "Approachable and direct, making form creation feel easy without glossing over practical details.",
      "write_like": ["Use plain language that makes getting started feel effortless."],
      "avoid": ["Avoid technical jargon when a plain explanation will do."]
    },
    "positioning": {
      "statement": "A simple, no-code online form builder that lets people create professional forms by typing.",
      "differentiators": ["A document-like editor: create forms by typing questions and inserting blocks."]
    },
    "visual": {
      "logo_url": "https://example.com/images/logo.png",
      "colors": ["#0070D7", "#FFFFFF"],
      "vibe": "Clean, playful forms with a document-like feel.",
      "fonts": ["Inter"]
    }
  },
  "credits_charged": 2.04
}
```

## Error body

A request the balance cannot cover, from Magister's docs:

```json
{
  "error": "limit_reached",
  "reason": "credits_exhausted",
  "message": "Not enough API credits: this request holds up to 33 and 12.5 are available. Add credits to continue.",
  "retryable": false,
  "available_credits": 12.5,
  "top_up_url": "https://magistermarketing.com/developers/billing"
}
```
