# API docs template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which API, scope and spec commit this covers.
- **Length:** 20 to 40 words.
- **Structure:** `# API docs: <product> <scope>`, then one line: audience, date, owner, spec path and commit, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Source and coverage

- **Purpose:** the API owner sees what was documented, from what, and what is missing.
- **Length:** 80 to 200 words.
- **Structure:** a statement of the mode (pages written by hand, or spec text improved because a generator builds the pages), then two tables.

  | Item | Value |
  |---|---|

  Rows: source of truth, commit, operations in scope, documented, deprecated, needing description.

  | Operation | In spec | In code | Documented | Status |
  |---|---|---|---|---|

  Status is ok, drift or needs description.
- **Voice notes:** counts and paths. No assessment of the API's design.

## 2. Overview page

- **Purpose:** a developer learns the rules that apply to every endpoint, once.
- **Length:** 250 to 700 words.
- **Structure:** the full page in one fenced block: base URL, authentication, versioning, pagination, rate limits, errors, idempotency, request IDs.
- **Voice notes:** state each rule as a fact with the header or parameter name in code format. No endpoint-specific detail.

## 3. Endpoint pages

- **Purpose:** a developer calls the endpoint correctly on the first attempt.
- **Length:** 150 to 450 words per endpoint.
- **Structure:** one fenced block per page in the shape in `method.md`: heading, summary, auth, parameters, request body, responses, errors, example request and response, notes.
- **Voice notes:** summary starts with a verb. Descriptions come from the source. Examples are valid JSON; requests use `$API_KEY`.

## 4. Drift and gaps

- **Purpose:** owners of the spec and the handlers fix what the docs cannot.
- **Length:** one row per item.
- **Structure:** a table.

  | Item | Where | Evidence | Owner |
  |---|---|---|---|

  Items are drift, fields under Needs description and generated examples.
- **Voice notes:** leave the section out when there are none, and say so in one line.

## 5. Verification

- **Purpose:** a reader knows which checks passed.
- **Length:** 40 to 120 words.
- **Structure:** a table.

  | Check | Command | Result |
  |---|---|---|

  Result is passed, failed with the first error, or not run with the reason.
- **Voice notes:** paste the command exactly as run.

## Open decisions

- **Purpose:** what a person has to choose before this deliverable is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
