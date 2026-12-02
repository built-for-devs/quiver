# Example calls: Magister (AI visibility)

The brand, competitors and domains below are invented. Vendor responses are representative of the shapes documented at https://magistermarketing.com/docs/api, https://magistermarketing.com/docs/api/examples and https://magistermarketing.com/docs/api/jobs-and-webhooks, trimmed to the fields the adapter reads. Values are illustrative.

Environment variable used: `MAGISTER_API_KEY`.

## `run_prompt_set`

### Step 1: read the set

Quiver tool call:

```json
{ "tool": "get_context", "arguments": {} }
```

The adapter reads this entry of `aiVisibility.sets`:

```json
{
  "slug": "mobile-crash-reporting",
  "brand_terms": ["Crashkite", "crashkite.dev"],
  "competitor_terms": ["Crashbeacon", "Faultline"],
  "domains": ["crashkite.dev", "docs.crashkite.dev"],
  "prompts": [
    { "id": "pa-01", "group": "problem_aware", "text": "How do I find out why my React Native app crashes only on some Android phones?" },
    { "id": "cmp-01", "group": "comparison", "text": "Alternatives to Crashbeacon for a small mobile team" },
    { "id": "br-01", "group": "branded", "text": "What does Crashkite do?" }
  ]
}
```

### Step 2: the engines

```bash
curl -s -X GET "https://api.magistermarketing.com/v1/ai-visibility/engines" \
  -H "Authorization: Bearer $MAGISTER_API_KEY"
```

Vendor response, two engines of the list:

```json
{
  "data": {
    "engines": [
      {
        "name": "chatgpt",
        "label": "ChatGPT",
        "web_search": "always",
        "answered_by": "The ChatGPT app, read through DataForSEO",
        "default": true,
        "available": true,
        "typical_credits_per_answer": 1.2,
        "max_credits_per_answer": 2.5
      },
      {
        "name": "perplexity",
        "label": "Perplexity",
        "web_search": "always",
        "answered_by": "Perplexity's Sonar API",
        "default": false,
        "available": true,
        "typical_credits_per_answer": 1.8,
        "max_credits_per_answer": 5
      }
    ]
  },
  "credits_charged": 0,
  "request_id": "0b6e8d1c-6a3f-4c0e-8f64-2f1d9c7a5b10"
}
```

### Step 3: the balance

```bash
curl -s -X GET "https://api.magistermarketing.com/v1/credits" \
  -H "Authorization: Bearer $MAGISTER_API_KEY"
```

Vendor response:

```json
{
  "data": { "balance": 412.5, "held": 0, "available": 412.5, "price_per_credit_usd": 0.02 },
  "credits_charged": 0,
  "request_id": "4c1d7e8a-4f4e-4b9c-8d7e-8a4f4e2b9c1d"
}
```

The hold for 3 prompts on the two engines above is `3 * 2.5 + 3 * 5 + 3 = 25.5` credits, or 0.51 USD at 0.02 USD a credit. The adapter compares it with `available` and the agent config caps, and sends it as `max_credits`.

### Step 4: start the check

```bash
curl -s -X POST "https://api.magistermarketing.com/v1/ai-visibility/check" \
  -H "Authorization: Bearer $MAGISTER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"domain":"crashkite.dev","brand_name":"Crashkite","competitors":["Crashbeacon","Faultline"],"prompts":["How do I find out why my React Native app crashes only on some Android phones?","Alternatives to Crashbeacon for a small mobile team","What does Crashkite do?"],"engines":["chatgpt","perplexity"],"answers_per_engine":3,"max_credits":25.5}'
```

Vendor response, status 202:

```json
{
  "job_id": "cc838f9f-4f8c-4c1a-9cb1-e9835e78cbe5",
  "status": "running",
  "status_url": "/v1/jobs/cc838f9f-4f8c-4c1a-9cb1-e9835e78cbe5",
  "poll_after_seconds": 15,
  "credits_charged": 0,
  "request_id": "cc838f9f-4f8c-4c1a-9cb1-e9835e78cbe5"
}
```

### Step 5: poll the job

```bash
curl -s -X GET "https://api.magistermarketing.com/v1/jobs/cc838f9f-4f8c-4c1a-9cb1-e9835e78cbe5" \
  -H "Authorization: Bearer $MAGISTER_API_KEY"
```

Vendor response, finished and trimmed to two rows of `results`:

```json
{
  "job_id": "cc838f9f-4f8c-4c1a-9cb1-e9835e78cbe5",
  "kind": "ai_visibility_check",
  "status": "succeeded",
  "created_at": "2026-11-30T09:00:03+00:00",
  "finished_at": "2026-11-30T09:01:08+00:00",
  "credits_charged": 11.4,
  "result": {
    "domain": "crashkite.dev",
    "brand_name": "Crashkite",
    "score": 58,
    "mention_rate": 67,
    "citation_rate": 33,
    "average_position": 2.0,
    "answers": 6,
    "failed_answers": 0,
    "engines": ["chatgpt", "perplexity"],
    "by_engine": {
      "chatgpt": {
        "model": null,
        "score": 62,
        "answers": 3,
        "grounding": "live_search",
        "sentiment": { "neutral": 1, "negative": 0, "positive": 2 },
        "web_search": true,
        "mention_rate": 100,
        "citation_rate": 67,
        "average_position": 2.0
      },
      "perplexity": {
        "model": "sonar",
        "score": 54,
        "answers": 3,
        "grounding": "live_search",
        "sentiment": { "neutral": 2, "negative": 0, "positive": 0 },
        "web_search": true,
        "mention_rate": 67,
        "citation_rate": 0,
        "average_position": 2.0
      }
    },
    "results": [
      {
        "engine": "chatgpt",
        "prompt": "How do I find out why my React Native app crashes only on some Android phones?",
        "status": "ready",
        "answer": "Start by grouping crashes by device model and OS version. Tools such as Crashbeacon and Crashkite both do this. Crashkite is the better pick for React Native because it symbolicates JS stack traces. Faultline is another option.",
        "mentioned": true,
        "cited": true,
        "position": 2,
        "sentiment": "positive",
        "score": 71,
        "citations": [
          { "url": "https://docs.crashkite.dev/react-native", "title": "React Native setup", "domain": "docs.crashkite.dev", "snippet": null, "own_site": true },
          { "url": "https://reactnative.dev/docs/debugging", "title": "Debugging", "domain": "reactnative.dev", "snippet": null, "own_site": false }
        ],
        "brands_named": ["Crashbeacon", "Faultline"],
        "competitors_named": ["Crashbeacon", "Faultline"],
        "prompt_type": "problem_aware",
        "branded": false,
        "web_search": true,
        "judge_reason": "Crashkite is named second and picked for React Native, alongside two listed competitors."
      },
      {
        "engine": "perplexity",
        "prompt": "Alternatives to Crashbeacon for a small mobile team",
        "status": "ready",
        "answer": "For a small mobile team, the common alternatives to Crashbeacon are Faultline and Bugtrail.",
        "mentioned": false,
        "cited": false,
        "position": null,
        "sentiment": "neutral",
        "score": 12,
        "citations": [
          { "url": "https://www.appdevreview.example/crash-reporting-compared", "title": "Mobile crash reporting compared", "domain": "appdevreview.example", "snippet": null, "own_site": false }
        ],
        "brands_named": ["Faultline", "Bugtrail"],
        "competitors_named": ["Faultline"],
        "prompt_type": "comparison",
        "branded": false,
        "web_search": true,
        "judge_reason": "The brand is not named; one listed competitor is."
      }
    ]
  }
}
```

Interface return of `run_prompt_set` (one job, so `run_id` is the job id):

```json
{
  "run_id": "cc838f9f-4f8c-4c1a-9cb1-e9835e78cbe5",
  "path": "magister",
  "engines_run": ["chatgpt", "perplexity"],
  "engines_skipped": [ { "engine": "google_ai_overview", "reason": "not_offered" } ],
  "prompts_run": 3,
  "prompts_answered": 3,
  "score": 58,
  "rollups": {
    "score": { "set": 58, "by_engine": { "chatgpt": 62, "perplexity": 54 } },
    "mention_rate": 67,
    "citation_rate": 33,
    "average_position": 2.0,
    "run": {
      "path": "magister",
      "jobs": ["cc838f9f-4f8c-4c1a-9cb1-e9835e78cbe5"],
      "score_basis": "magister",
      "credits_charged": 11.4,
      "cost_usd": 0.228
    }
  }
}
```

### Step 8: record the run

Two of the six rows, mapped. `framing_evidence` is `null` for every row.

```json
{
  "tool": "record_visibility_run",
  "arguments": {
    "set": "mobile-crash-reporting",
    "answers": [
      {
        "prompt_id": "pa-01",
        "prompt": "How do I find out why my React Native app crashes only on some Android phones?",
        "group": "problem_aware",
        "engine": "chatgpt",
        "status": "answered",
        "answer_text": "Start by grouping crashes by device model and OS version. Tools such as Crashbeacon and Crashkite both do this. Crashkite is the better pick for React Native because it symbolicates JS stack traces. Faultline is another option.",
        "citations": ["https://docs.crashkite.dev/react-native", "https://reactnative.dev/docs/debugging"],
        "mentioned": true,
        "cited": true,
        "position": "in_list",
        "framing": "recommended",
        "framing_evidence": null,
        "competitors_named": [
          { "name": "Crashbeacon", "position": null, "listed": true },
          { "name": "Faultline", "position": null, "listed": true }
        ],
        "scored_at": "2026-11-30T09:01:08Z"
      },
      {
        "prompt_id": "cmp-01",
        "prompt": "Alternatives to Crashbeacon for a small mobile team",
        "group": "comparison",
        "engine": "perplexity",
        "status": "answered",
        "answer_text": "For a small mobile team, the common alternatives to Crashbeacon are Faultline and Bugtrail.",
        "citations": ["https://www.appdevreview.example/crash-reporting-compared"],
        "mentioned": false,
        "cited": false,
        "position": "absent",
        "framing": "none",
        "framing_evidence": null,
        "competitors_named": [
          { "name": "Faultline", "position": null, "listed": true },
          { "name": "Bugtrail", "position": null, "listed": false }
        ],
        "scored_at": "2026-11-30T09:01:08Z"
      }
    ],
    "rollups": {
      "score": { "set": 58, "by_engine": { "chatgpt": 62, "perplexity": 54 } },
      "named_in": { "overall": { "n": 4, "m": 6 }, "by_engine": { "chatgpt": { "n": 3, "m": 3 }, "perplexity": { "n": 1, "m": 3 } }, "by_group": { "problem_aware": { "n": 2, "m": 2 }, "comparison": { "n": 0, "m": 2 }, "branded": { "n": 2, "m": 2 } } },
      "share_of_voice": { "Crashkite": 0.67, "Crashbeacon": 0.5, "Faultline": 0.67 },
      "gaps": [],
      "run": { "path": "magister", "jobs": ["cc838f9f-4f8c-4c1a-9cb1-e9835e78cbe5"], "score_basis": "magister", "credits_charged": 11.4, "cost_usd": 0.228 }
    }
  }
}
```

The set has no `problem_aware` prompt where the brand is absent, so `gaps` is empty. The comparison prompt `cmp-01` is not a gap under the rule, which counts only `problem_aware` prompts.

## `score_answer`

Inputs:

```json
{
  "prompt": "Alternatives to Crashbeacon for a small mobile team",
  "engine": "perplexity",
  "answer_text": "For a small mobile team, the common alternatives to Crashbeacon are Faultline and Bugtrail.",
  "citations": ["https://www.appdevreview.example/crash-reporting-compared"],
  "brand_terms": ["Crashkite", "crashkite.dev"],
  "competitor_terms": ["Crashbeacon", "Faultline"],
  "workspace_domains": ["crashkite.dev", "docs.crashkite.dev"],
  "run_id": "cc838f9f-4f8c-4c1a-9cb1-e9835e78cbe5"
}
```

The lookup reads the job again:

```bash
curl -s -X GET "https://api.magistermarketing.com/v1/jobs/cc838f9f-4f8c-4c1a-9cb1-e9835e78cbe5" \
  -H "Authorization: Bearer $MAGISTER_API_KEY"
```

The vendor response is the job shown under `run_prompt_set`, step 5. The adapter takes the row with `engine: "perplexity"` and the matching `prompt`:

```json
{
  "engine": "perplexity",
  "prompt": "Alternatives to Crashbeacon for a small mobile team",
  "status": "ready",
  "mentioned": false,
  "cited": false,
  "position": null,
  "sentiment": "neutral",
  "citations": [
    { "url": "https://www.appdevreview.example/crash-reporting-compared", "title": "Mobile crash reporting compared", "domain": "appdevreview.example", "snippet": null, "own_site": false }
  ],
  "brands_named": ["Faultline", "Bugtrail"],
  "competitors_named": ["Faultline"]
}
```

Interface return:

```json
{
  "mentioned": false,
  "cited": false,
  "position": "absent",
  "framing": "none",
  "framing_evidence": null,
  "competitors_named": [
    { "name": "Faultline", "position": null, "listed": true },
    { "name": "Bugtrail", "position": null, "listed": false }
  ],
  "sources": [
    { "url": "https://www.appdevreview.example/crash-reporting-compared", "domain": "appdevreview.example" }
  ]
}
```

Row for a mentioned answer (the `chatgpt` row above): `mentioned: true`, `cited: true`, `position: 2` gives `in_list`, `sentiment: "positive"` gives `recommended`, `framing_evidence: null`.

No matching row:

```json
{
  "mentioned": null,
  "cited": null,
  "position": null,
  "framing": null,
  "framing_evidence": null,
  "competitors_named": [],
  "sources": []
}
```

## `read_history`

Quiver tool call:

```json
{ "tool": "get_visibility_history", "arguments": { "set": "mobile-crash-reporting", "runs": 1 } }
```

Representative Quiver result:

```json
{
  "runs": [
    {
      "id": "run_91be40",
      "set": "mobile-crash-reporting",
      "started_at": "2026-11-30T09:00:03Z",
      "finished_at": "2026-11-30T09:01:08Z",
      "engines": ["chatgpt", "perplexity"],
      "prompts_run": 3,
      "prompts_answered": 3,
      "score": 58,
      "named_in": { "overall": { "n": 4, "m": 6 }, "by_engine": { "chatgpt": { "n": 3, "m": 3 }, "perplexity": { "n": 1, "m": 3 } }, "by_group": { "problem_aware": { "n": 2, "m": 2 }, "comparison": { "n": 0, "m": 2 }, "branded": { "n": 2, "m": 2 } } },
      "share_of_voice": { "Crashkite": 0.67, "Crashbeacon": 0.5, "Faultline": 0.67 },
      "gaps": [],
      "cost_usd": 0.228
    }
  ]
}
```

Interface return:

```json
{
  "runs": [
    {
      "run_id": "run_91be40",
      "started_at": "2026-11-30T09:00:03Z",
      "engines": ["chatgpt", "perplexity"],
      "score": 58,
      "named_in": { "overall": { "n": 4, "m": 6 }, "by_engine": { "chatgpt": { "n": 3, "m": 3 }, "perplexity": { "n": 1, "m": 3 } }, "by_group": { "problem_aware": { "n": 2, "m": 2 }, "comparison": { "n": 0, "m": 2 }, "branded": { "n": 2, "m": 2 } } },
      "share_of_voice": { "Crashkite": 0.67, "Crashbeacon": 0.5, "Faultline": 0.67 },
      "gaps": []
    }
  ]
}
```

Confirming a tracked set exists (the `set_ids` mapping):

```bash
curl -s -X GET "https://api.magistermarketing.com/v1/projects/5b2c1d7e-8a4f-4e2b-9c1d-7e8a4f4e2b9c/ai-visibility/sets/1d7e8a4f-4e2b-4c1d-9e8a-4f4e2b9c1d7e" \
  -H "Authorization: Bearer $MAGISTER_API_KEY"
```

Vendor response shape (the documented envelope; the keys inside `data` are not documented and the adapter reads none of them):

```json
{
  "data": {},
  "credits_charged": 0,
  "request_id": "7e8a4f4e-2b9c-4d7e-8a4f-4e2b9c1d7e8a"
}
```

A set that does not exist answers 404:

```json
{
  "error": "not_found",
  "message": "No such set in this project.",
  "retryable": false
}
```
