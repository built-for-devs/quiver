# Example: API docs for Haverly

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Haverly is an invented email verification API.

## Title block

# API docs: Haverly verifications

Audience: backend-engineers · 2026-11-24 · Owner: API team · openapi.yaml at commit 4be71d0 · Quiver: artifact apd-0016

## 1. Source and coverage

Mode: pages written by hand. No generator is configured; `docs/api/` holds three older pages.

| Item | Value |
|---|---|
| Source of truth | openapi.yaml, commit 4be71d0 |
| Operations in scope | 3 (tag `verifications`) |
| Documented | 3 |
| Deprecated | 0 |
| Needing description | 1 field |

| Operation | In spec | In code | Documented | Status |
|---|---|---|---|---|
| POST /v2/verifications | yes | yes | yes | ok |
| GET /v2/verifications/{id} | yes | yes | yes | needs description |
| DELETE /v2/verifications/{id} | no | yes | no | drift |

## 2. Overview page

````markdown
# Haverly API

Base URL: `https://api.haverly.example/v2`

## Authentication

Send your API key in the `Authorization` header: `Authorization: Bearer $API_KEY`. Create a key under Settings, API keys. Keys have the scopes `verify:write` and `verify:read`.

## Errors

Errors return a JSON body with `error.code` and `error.message`. Status `422` means the request was understood and the input was invalid. Status `429` means the rate limit was reached; read `Retry-After`.

## Idempotency

Send `Idempotency-Key` on any `POST`. A repeat with the same key within 24 hours returns the original response.

## Rate limits

600 requests per minute per key. Each response carries `X-RateLimit-Remaining`.
````

## 3. Endpoint pages

````markdown
# Create a verification

Verifies one email address and returns the result.

`POST /v2/verifications`

Auth: scope `verify:write`.

| Name | In | Type | Required | Default | Description |
|---|---|---|---|---|---|
| `email` | body | string | yes | none | The address to verify |
| `timeout_ms` | body | integer | no | 5000 | Maximum time to wait for the mail server, 1000 to 15000 |

| Status | Meaning |
|---|---|
| 201 | Verification created |
| 422 | `email` is missing or not a valid address |
| 429 | Rate limit reached |

```bash
curl --request POST "https://api.haverly.example/v2/verifications" \
  --header "Authorization: Bearer $API_KEY" \
  --header "Content-Type: application/json" \
  --data '{"email": "dev@example.com"}'
```

```json
{
  "id": "ver_01HZX3",
  "email": "dev@example.com",
  "status": "deliverable",
  "risk_band": "low",
  "created_at": "2026-11-24T09:14:02Z"
}
```

`risk_band` is one of `low`, `medium`, `high`.
````

## 4. Drift and gaps

| Item | Where | Evidence | Owner |
|---|---|---|---|
| `DELETE /v2/verifications/{id}` in code, not in spec | verifications route | `src/routes/verifications.ts:88` | API team |
| `risk_band` has no description of how it is computed | response schema | `openapi.yaml:231` | API team |
| Response example for POST generated from schema | page 3 | no `example` at `openapi.yaml:198` | API team |

## 5. Verification

| Check | Command | Result |
|---|---|---|
| Spec valid | `npx @redocly/cli lint openapi.yaml` | passed |
| Example matches schema | `npx ajv-cli validate -s schemas/verification.json -d examples/verification.json` | passed |
| Counts match | spec and pages compared | 3 operations, 5 fields, 3 status codes on both sides |

## Open decisions

1. Add `DELETE /v2/verifications/{id}` to the spec and document it, or remove the route? Recommend: add it to the spec; the route is live.
2. Who owns the definition of `risk_band`? Recommend: API team; the page will state it once they supply one sentence.
