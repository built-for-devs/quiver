# Method detail

## Source-of-truth order

1. OpenAPI 3 file in the repo, at the commit being documented.
2. Route and handler definitions with typed request and response models.
3. SDK types generated from either of the above.
4. Existing reference pages. Not accepted alone.

## Endpoint page shape

| Part | Content | Source |
|---|---|---|
| Heading | `METHOD /path` | spec path and method |
| Summary | One sentence: what it does, when to use it | spec `summary` and `description` |
| Auth | Scheme and scope | `security` |
| Parameters | Table: name, in, type, required, default, description | `parameters` |
| Request body | Table of fields: name, type, required, description; then an example | `requestBody` |
| Responses | Table: status, meaning, body schema | `responses` |
| Errors | Codes this endpoint returns and what causes each | `responses`, error enum |
| Example | `curl` request and JSON response | `example` or generated |
| Notes | Idempotency, side effects, limits | spec extensions, handler |

## Example request style

```bash
curl --request POST "https://api.haverly.example/v2/verifications" \
  --header "Authorization: Bearer $API_KEY" \
  --header "Content-Type: application/json" \
  --data '{"email": "dev@example.com"}'
```

## Verification commands

| Check | Command | Passes when |
|---|---|---|
| Spec is valid | `npx @redocly/cli lint openapi.yaml` | exit code 0 |
| Example matches schema | `npx ajv-cli validate -s schemas/verification.json -d examples/verification.json` | prints `valid` |
| Counts match | list parameters, fields and status codes from the spec and from the pages | the two lists are equal |
| Links resolve | check each relative link against the repo's file list | no missing target |

Report each command with its result. A command that did not run is listed as not run, with the reason.

## Drift report shape

| Item | Where | Evidence | Owner |
|---|---|---|---|
| `DELETE /v2/verifications/{id}` | in code, not in spec | `src/routes/verifications.ts:88` | API team |
| `GET /v2/usage` | in spec, no route | `openapi.yaml:412` | API team |

## Needs-description rule

When the source gives no meaning for a field, the page shows the field with its type and constraints, and the artifact lists it under Needs description with the handler file and the owner. Example: `risk_band` is a string with enum `low`, `medium`, `high`; the spec says nothing about how it is computed. The page says "One of `low`, `medium`, `high`." and nothing more.
