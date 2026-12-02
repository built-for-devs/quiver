---
name: tracker-linear
description: "Adapter: Linear for the tracker interface. Load when an Artemis skill needs tracker and the workspace's integrations config names Linear. Not for direct use."
metadata:
  artemis-adapter-category: "tracker"
  artemis-adapter-tool: "linear"
  artemis-adapter-operations: "create_issue, find_issue, get_status"
  artemis-adapter-connector: "Linear GraphQL API, https://api.linear.app/graphql"
---

# Linear adapter for tracker

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `tracker` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `create_issue` | `title`, `body` (markdown), `labels` (list), `priority` (optional: `urgent`, `high`, `medium`, `low`), `assignee` (optional), `project` (optional) | `{ id, key, url }` |
| `find_issue` | `query` (text), `state` (`open`, `closed` or `any`; default `any`), `limit` (default 20) | `{ issues: [ { id, key, title, state, url } ] }`, empty list when none |
| `get_status` | `id` (the id or the key) | `{ id, key, title, state, status_name, assignee, updated_at, url }`, `state` one of `open`, `in_progress`, `done`, `canceled` |

Empty results are empty lists, never guesses. In this adapter `key` is Linear's `identifier` (for example `ENG-123`) and `id` is the issue UUID.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.tracker.linear`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Linear is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `team_id` | UUID of the Linear team that receives issues and is searched | `create_issue` (`teamId`), `find_issue` (team filter) |
| `project_ids` | Map of project name to project UUID | `create_issue` when the `project` input is set |
| `assignee_ids` | Map of the names or emails callers use to Linear user UUIDs | `create_issue` when the `assignee` input is set |
| `state_type_map` | Map of Linear workflow state types to interface states. Linear's documented state types are `triage`, `backlog`, `unstarted`, `started`, `completed`, `canceled`, `duplicate`. The workspace assigns each to `open`, `in_progress`, `done` or `canceled` | `find_issue` (`state` filter), `get_status` (`state`) |
| `default_labels` | Optional list of label names added to every created issue | `create_issue` |

A `project` or `assignee` input with no entry in its map stops the call with the name that has no mapping. The adapter never guesses an id.

## Calls

All calls are `POST https://api.linear.app/graphql` with a JSON body with a `query` string and a `variables` object. Linear's API has one endpoint; the operation is in the GraphQL document.

### Auth

- Personal API key: header `Authorization: $LINEAR_API_KEY` (the key itself, no `Bearer` prefix). Env var `$LINEAR_API_KEY`.
- OAuth access token: header `Authorization: Bearer $LINEAR_OAUTH_TOKEN`. Env var `$LINEAR_OAUTH_TOKEN`.
- Also send `Content-Type: application/json`.
- A GraphQL response can carry HTTP 200 with an `errors` array. Check `errors` before reading `data`.

Docs: https://linear.app/developers/graphql

### `create_issue`

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision. The adapter never decides to create an issue.

1. Resolve label names to ids. For each name in `labels` plus `default_labels`, query:

   ```graphql
   query Labels($name: String!) {
     issueLabels(filter: { name: { eqIgnoreCase: $name } }) {
       nodes { id name team { id } }
     }
   }
   ```

   Use the node whose `team.id` equals `team_id`, else a node with no team (a workspace label). A name with no match stops the call and names the missing label. The adapter does not create labels.
2. Map `priority`: `urgent` to 1, `high` to 2, `medium` to 3, `low` to 4. Linear's `priority` is an Int where 0 is no priority. Omit the field when the input is absent.
3. Resolve `assignee` through `assignee_ids` to `assigneeId` and `project` through `project_ids` to `projectId`.
4. Create the issue:

   ```graphql
   mutation CreateIssue($input: IssueCreateInput!) {
     issueCreate(input: $input) {
       success
       issue { id identifier url }
     }
   }
   ```

   Variables: `input` holds `teamId` (required, from `team_id`), `title`, `description` (the markdown `body`), `labelIds`, and when set `priority`, `assigneeId`, `projectId`.
5. Return `{ id: issue.id, key: issue.identifier, url: issue.url }`. When `success` is false, return the `errors` message and no ids.

Docs: https://linear.app/developers/graphql and the schema reference https://github.com/linear/linear/blob/master/packages/sdk/src/schema.graphql (`IssueCreateInput`, `IssuePayload`).

### `find_issue`

Read only.

1. Build the filter. `title` uses the string comparator `containsIgnoreCase` with `query`. The team filter is `team: { id: { eq } }` with the `team_id` value. Conditions in one filter combine with AND.
2. `state` `open` filters `state: { type: { in } }` with a list with the state types that `state_type_map` assigns to `open` or `in_progress`. `closed` uses the types assigned to `done` or `canceled`. `any` adds no state condition.
3. Query:

   ```graphql
   query FindIssues($filter: IssueFilter, $first: Int) {
     issues(filter: $filter, first: $first) {
       nodes { id identifier title url state { name type } }
     }
   }
   ```

   `first` is `limit` (Linear accepts 1 to 250).
4. Map each node to `{ id, key: identifier, title, state, url }`, where `state` comes from `state_type_map` for `state.type`.

The title filter searches issue titles only. Text that appears only in a description does not match.

Docs: https://linear.app/developers/filtering

### `get_status`

Read only.

1. Call `issue(id:)` with the input as given. Linear accepts the UUID or the identifier (`ENG-123`) in the same argument.

   ```graphql
   query GetIssue($id: String!) {
     issue(id: $id) {
       id identifier title url updatedAt
       state { name type }
       assignee { displayName }
     }
   }
   ```

2. Return `{ id, key: identifier, title, state: the `state_type_map` entry for `state.type`, status_name: state.name, assignee: assignee.displayName or null, updated_at: updatedAt, url }`.
3. The query fails when the issue does not exist or the key cannot access it. Return an empty result in that case.

Docs: https://linear.app/developers/graphql

## Rate limits

Linear documents 2,500 requests per hour per user for personal API keys and 5,000 per hour for OAuth apps, plus a complexity budget of 3,000,000 points per hour for API keys and 2,000,000 for OAuth, with a 10,000 point maximum for a single query. Business plans get 2x and Enterprise 5x. The adapter reads `X-RateLimit-Requests-Remaining` and `X-RateLimit-Requests-Reset` (UTC epoch milliseconds). At a limit it stops and reports it, and reads `Retry-After` (seconds) from the 429 response.

Docs: https://linear.app/developers/rate-limiting

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **Rate limited (Linear):** HTTP 429, a `Retry-After` header in seconds, and a JSON body whose `errors` entries carry `extensions.code` of `RATELIMITED`.
- **GraphQL errors:** the standard GraphQL shape, an `errors` array whose entries have `message`, `path` and `extensions`. A response can be HTTP 200 and still carry `errors`, so the adapter reads `errors` on every call. Treat 5xx statuses as a server fault and report them.

Docs: https://linear.app/developers/rate-limiting and https://linear.app/developers/graphql

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns `id`, `key`, `title`, `state`, `status_name`, `assignee` (display name only), `updated_at` and `url`. It never copies an issue description or comment text into an artifact, a log or memory.
