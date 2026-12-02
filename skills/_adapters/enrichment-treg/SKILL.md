---
name: enrichment-treg
description: "Adapter: Treg for the enrichment interface. Load when an Artemis skill needs enrichment and the workspace's integrations config names treg. Not for direct use."
metadata:
  artemis-adapter-category: "enrichment"
  artemis-adapter-tool: "treg"
  artemis-adapter-operations: "email_or_domain_to_profile"
  artemis-adapter-connector: "Treg REST gateway, https://treg.to/call/<provider>/<path>, token in X-Treg-Token, provider Hunter"
---

# Treg adapter for enrichment

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `enrichment` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it. An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step and says what would unlock it.

| Operation | Inputs | Returns |
|---|---|---|
| `email_or_domain_to_profile` | `email` or `domain` (one of the two) | `{ kind, name, title, company, domain, location, links, source, confidence }` where `kind` is person or company, `links` is an object of profile urls, `confidence` is high, medium or low |

Return shapes are JSON objects. Timestamps are ISO 8601 UTC strings. `limit` defaults come from the config key `default_limit`, else 50.

Treg is the optional paid data connection. Each call is billed to the team's prepaid Treg balance, or to the team's own provider key when it registered one with Treg, which takes precedence. The adapter never holds a provider key. When Treg is not connected, the calling skill stops at this step and says: "This step needs Treg for paid enrichment. Connect Treg, or use the free GitHub enrichment adapter."

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.enrichment.treg`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Treg is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `provider` | The Treg provider slug the adapter calls; `hunter` is the provider this adapter ships paths for | all calls |
| `org` | The team slug sent as `X-Treg-Org` when the token is a personal sign-in; omit for a team token | all calls |
| `max_cost_micro` | Spend ceiling per call in micro-dollars; the adapter skips a call whose listed price is above it | all calls |

## Calls

### Auth

Send `X-Treg-Token: $TREG_TOKEN` on every request. When the token is a personal sign-in rather than a team token, also send `X-Treg-Org: $TREG_ORG`. Treg injects the provider credential on its server and removes the Treg token before the provider sees the request. Tokens come from the host's environment, never from the config.

Provider-style paths follow one rule: replace the provider's base URL with `https://treg.to/call/<provider>` and keep the rest of the path, query and body. Hunter's base URL is `https://api.hunter.io/v2`, so Hunter's `GET /v2/people/find` is `GET https://treg.to/call/hunter/people/find`. A path the Treg catalog does not list returns 404 with the header `X-Treg-Error: 1`; nothing is relayed and nothing is billed.

Docs: https://treg.to/llms.txt and Hunter's own reference, https://hunter.io/api-documentation/v2

### Price check

Before the first call of a run, read the price of the tool: through the Treg MCP at `https://treg.to/mcp/`, `catalog_get` on the provider path returns the exact parameters and the price per call; from a shell, `treg catalog get <id>` prints the same. When the price is above `max_cost_micro`, stop and report the price. After each call, read the response header `X-Treg-Cost-Micro` for what it cost and record it with the run's spend.

Docs: https://treg.to/llms.txt

### `email_or_domain_to_profile` with `email`

1. `GET https://treg.to/call/hunter/people/find?email={email}`. Required: `email` (or `linkedin_handle`; the adapter sends `email`).
   Docs: https://hunter.io/api-documentation/v2
2. A 404 means Hunter has no information for that address: return `{}`. A 451 means the person asked that their data not be processed: return `{}`, record nothing about the address, and never retry it.
3. Map from `data`: `kind` = `person`; `name` = `name.fullName`; `title` = `employment.title`; `company` = `employment.name`; `domain` = `employment.domain`; `location` = `location`; `links` = a `linkedin` entry from `linkedin.handle` and an `x` entry, `https://x.com/<twitter.handle>`, from `twitter.handle`, each only when the handle is not null; `source` = `treg:hunter`; `confidence` = `medium`, because Hunter's enrichment response carries no match score. For `linkedin`, the adapter builds the address as `https://www.linkedin.com/` plus the handle when the handle starts with `in/` or `company/`, else `https://www.linkedin.com/in/` plus the handle for a person and `https://www.linkedin.com/company/` plus the handle for a company. The pages read do not show the handle's format, so the adapter accepts both.

### `email_or_domain_to_profile` with `domain`

1. `GET https://treg.to/call/hunter/companies/find?domain={domain}`. Required: `domain`.
   Docs: https://hunter.io/api-documentation/v2
2. A 404 returns `{}`.
3. Map from `data`: `kind` = `company`; `name` = `name`; `title` = null; `company` = `name`; `domain` = `domain`; `location` = `location`; `links` = `{ "website": "https://<domain>" }` plus `linkedin` and `x` as above from `linkedin.handle` and `twitter.handle`; `source` = `treg:hunter`; `confidence` = `medium`.

## Rate limits

Hunter documents 15 requests per second and 500 per minute for its Email Enrichment and Company Enrichment endpoints. Treg relays a provider's own limits. Where Treg's own provider account is busy, a call that waits about two seconds gets 429 `share_busy`; where it is at its rate limit, 429 `provider_rate_limited`. Both carry `retry_after_s`. Treg sets no per-token concurrency limit.

At the limit the adapter stops the current operation, reads `retry_after_s`, reports it and returns what it has.

Docs: https://hunter.io/api-documentation/v2 and https://treg.to/llms.txt

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). Hunter documents 401 for an invalid key and 403 for a reached rate limit; read the body before deciding which.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. Hunter's 429 means its usage limit is reached.
- **Not found:** return an empty result, never a guessed one. Hunter returns 404 when it has nothing for the email or domain; Treg returns 404 with `X-Treg-Error: 1` when the path is not in its catalog.

Other documented codes: 400 for a missing or invalid parameter, 402 from Treg when no token is sent on a priced tool, 451 as above, 5XX for a provider error.

Docs: https://hunter.io/api-documentation/v2

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns a name, title, company, domain, location and profile links. It never copies phone numbers, the `raw` provider payload, an address that Hunter reports as a 451, or the Treg token. An email address found this way stays unverified. Verification goes through Treg's email verification, never by sending.
