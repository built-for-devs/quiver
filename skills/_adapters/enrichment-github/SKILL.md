---
name: enrichment-github
description: "Adapter: GitHub public data for the enrichment interface. Load when an Artemis skill needs enrichment and the workspace's integrations config names github. Not for direct use."
metadata:
  artemis-adapter-category: "enrichment"
  artemis-adapter-tool: "github"
  artemis-adapter-operations: "email_or_domain_to_profile"
  artemis-adapter-connector: "GitHub REST API, https://api.github.com, public user and organization data, free"
---

# GitHub adapter for enrichment

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `enrichment` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it. An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step and says what would unlock it.

| Operation | Inputs | Returns |
|---|---|---|
| `email_or_domain_to_profile` | `email` or `domain` (one of the two) | `{ kind, name, title, company, domain, location, links, source, confidence }` where `kind` is person or company, `links` is an object of profile urls, `confidence` is high, medium or low |

Return shapes are JSON objects. Timestamps are ISO 8601 UTC strings. `limit` defaults come from the config key `default_limit`, else 50.

This adapter is free and covers only what people and organizations make public on GitHub. It never returns a private email address. Paid providers (Hunter, Clearbit and the rest) are reached through the Treg adapter, `enrichment-treg`.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.enrichment.github`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "GitHub is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `api_base_url` | `https://api.github.com`, or the GitHub Enterprise Server API base url | all calls |

## Calls

### Auth

Send `Authorization: Bearer $GITHUB_TOKEN`, `Accept: application/vnd.github+json` and `X-GitHub-Api-Version: 2022-11-28` on every call. A token with no scopes is enough: the data is public. The token comes from the host's environment, never from the config. Only authenticated requests see a user's public email address.

Docs: https://docs.github.com/en/rest/users/users#get-a-user

### `email_or_domain_to_profile` with `email`

1. `GET /search/users?q={email}+in:email+type:user&per_page=5`. The `in:email` qualifier matches the public email field. Required: `q`. Optional: `sort`, `order`, `per_page` (up to 100), `page`. GitHub documents that an email domain cannot be searched on its own, and that only public emails match.
   Docs: https://docs.github.com/en/search-github/searching-on-github/searching-users and https://docs.github.com/en/rest/search/search#search-users
2. When `total_count` is 0, return an empty result: `{}`.
3. `GET /users/{login}` for the first item. Fields used: `login`, `name`, `company`, `blog`, `location`, `email`, `bio`, `html_url`, `type`, `twitter_username`.
   Docs: https://docs.github.com/en/rest/users/users#get-a-user
4. Accept the user only when `email` equals the input address, compared in lowercase. Otherwise return `{}`: a text match on the search is not a match on the address.
5. Map: `kind` = `person`; `name` = `name`, else `login`; `title` = null (GitHub has no job title field); `company` = `company` with a leading `@` removed; `domain` = the host of `blog` when `blog` is a web address, else null; `location` = `location`; `links` = `{ "github": html_url }` plus `"website": blog` when set and `"x": "https://x.com/<twitter_username>"` when `twitter_username` is set; `source` = `github`; `confidence` = `high`.

### `email_or_domain_to_profile` with `domain`

GitHub has no search by website, so the adapter searches organizations by name and keeps one only when its own website matches the domain.

1. Let `label` be the domain's registrable name without the top-level domain (`tidemark` for `tidemark.example`). `GET /search/users?q={label}+in:login+in:name+type:org&per_page=5`.
   Docs: https://docs.github.com/en/search-github/searching-on-github/searching-users
2. For each item, `GET /orgs/{login}`. Fields used: `login`, `name`, `blog`, `location`, `email`, `description`, `html_url`, `public_repos`, `followers`, `twitter_username`.
   Docs: https://docs.github.com/en/rest/orgs/orgs#get-an-organization
3. Keep the first organization whose `blog` host, with a leading `www.` removed, equals the domain. When none matches, return `{}`.
4. Map: `kind` = `company`; `name` = `name`, else `login`; `title` = null; `company` = `name`, else `login`; `domain` = the input domain; `location` = `location`; `links` = `{ "github": html_url, "website": blog }` plus `"x"` as above when `twitter_username` is set; `source` = `github`; `confidence` = `high`.

## Rate limits

An authenticated request is limited to 5,000 requests an hour for a personal access token; an unauthenticated one to 60 an hour per IP address. Search endpoints have a separate limit of 30 requests a minute authenticated and 10 a minute unauthenticated. Secondary limits: at most 100 concurrent requests and 900 points a minute for REST, where most GET requests cost 1 point. Responses carry `x-ratelimit-remaining`, `x-ratelimit-reset` (UTC epoch seconds) and, on a secondary limit, `retry-after` in seconds.

At the limit (403 or 429) the adapter stops the current operation, reads `retry-after` when present, otherwise reports the `x-ratelimit-reset` time, and returns what it has.

Docs: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api and https://docs.github.com/en/rest/search/search#search-users

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). A 403 with `x-ratelimit-remaining` of 0 is a rate limit, not an auth failure.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one. A search with `total_count` 0 or a 404 on `/users/{login}` returns `{}`.

Search returns 422 when the query fails validation and 503 when the service is unavailable.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns a name, company, website domain, location and profile links. It never copies `bio`, follower lists, repository contents or the token, and it never guesses an email address that GitHub did not return.
