---
name: support-plain
description: "Adapter: Plain for the support interface. Load when an Artemis skill needs support and the workspace's integrations config names Plain. Not for direct use."
metadata:
  artemis-adapter-category: "support"
  artemis-adapter-tool: "plain"
  artemis-adapter-operations: "list_tickets, read_ticket, tag"
  artemis-adapter-connector: "Plain GraphQL API, https://core-api.uk.plain.com/graphql/v1"
---

# Plain adapter for support

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `support` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it. Timestamps are ISO 8601 UTC strings. `limit` defaults to the config key `default_limit`, else 50. An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`.

| Operation | Inputs | Returns |
|---|---|---|
| `list_tickets` | `status` (open, pending, solved, any), `since`, `limit`, `cursor` (optional) | `{ tickets: [{ id, subject, status, requester_id, tags, created_at, updated_at, url }], next_cursor }` |
| `read_ticket` | `ticket_id` | `{ id, subject, status, requester: { id, name, email }, tags, url, messages: [{ id, author_role, body, created_at }] }` where `author_role` is customer, agent or bot |
| `tag` | `ticket_id`, `add` (list of strings), `remove` (list of strings, optional) | `{ ticket_id, tags }` |

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.support.plain`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Plain is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `thread_url_template` | Link to a thread in the Plain app with `{id}` in place of the thread id | `list_tickets`, `read_ticket` |
| `default_limit` | Page size when `limit` is not passed | `list_tickets` |

Plain labels are applied through workspace label types. A tag name in the interface is matched to a label type by its `name`; the workspace's label types are read from Plain, so no ids go in config.

## Calls

### Auth

Every call is `POST https://core-api.uk.plain.com/graphql/v1` with headers `Authorization: Bearer $PLAIN_API_KEY` and `Content-Type: application/json`, and a body `{ "query": "<document>", "variables": { } }`. The key comes from the host's environment, never from config. The vendor's schema for every type named below is at `https://core-api.uk.plain.com/graphql/v1/schema.graphql`; each query in this file was validated against it.

Docs: https://www.plain.com/docs/graphql/introduction

Status vocabulary: Plain `TODO` is `open`, `SNOOZED` is `pending`, `DONE` is `solved`. Timestamps in Plain are objects; the adapter reads `iso8601`.

### `list_tickets`

The `threads` query requires the `thread:read` permission.

```graphql
query ListThreads($filters: ThreadsFilter, $first: Int, $after: String) {
  threads(filters: $filters, sortBy: { field: STATUS_CHANGED_AT, direction: DESC }, first: $first, after: $after) {
    pageInfo { hasNextPage endCursor }
    edges { node { id ref title status customer { id } labels { id labelType { id name } } createdAt { iso8601 } updatedAt { iso8601 } } }
  }
}
```

- `status`: `open` sets `filters.statuses` to `["TODO"]`, `pending` to `["SNOOZED"]`, `solved` to `["DONE"]`; `any` leaves it out.
- `since`: `filters.updatedAt` is `{ "after": "<since>" }` (inclusive, ISO 8601).
- `limit`: `first`. `cursor`: `after`. The pages checked state no page-size maximum, so the adapter keeps `first` at or below `limit`.
- Response: each `edges[].node` maps `id`, `title` to `subject`, `status` (normalised as above), `customer.id` to `requester_id`, `labels[].labelType.name` to `tags`, `createdAt.iso8601`, `updatedAt.iso8601`. `url` is built from `thread_url_template`. `next_cursor` is `pageInfo.endCursor` when `pageInfo.hasNextPage` is true, else null.

Docs: https://www.plain.com/docs/graphql-reference/queries/threads and https://core-api.uk.plain.com/graphql/v1/schema.graphql

### `read_ticket`

```graphql
query ReadThread($threadId: ID!, $first: Int, $after: String) {
  thread(threadId: $threadId) {
    id ref title status
    customer { id fullName email { email } }
    labels { id labelType { id name } }
    timelineEntries(filters: { isMessage: true }, first: $first, after: $after) {
      pageInfo { hasNextPage endCursor }
      edges { node { id timestamp { iso8601 } actor { __typename } llmText } }
    }
  }
}
```

- `ticket_id` is the thread `id`. A null `thread` is not found.
- `requester`: `customer.id`, `customer.fullName` as `name`, `customer.email.email` as `email`. `tags`: `labels[].labelType.name`.
- Messages: each timeline entry node maps `id`, `timestamp.iso8601` to `created_at`. `body` is `llmText`, the vendor's plain-text rendering of the entry (schema description: "suitable for use in LLM prompts or search indexing"); entries with a null `llmText` are skipped. `author_role` from `actor.__typename`: `CustomerActor` and `DeletedCustomerActor` are `customer`; `UserActor` is `agent`; `MachineUserActor` and `SystemActor` are `bot`. Order the messages by `created_at` ascending. Follow `pageInfo.endCursor` while `hasNextPage` is true. The request sets `isMessage: true`, the vendor's filter for message entries.

Docs: https://www.plain.com/docs/graphql-reference/types/Thread and https://www.plain.com/docs/graphql/threads/get and https://core-api.uk.plain.com/graphql/v1/schema.graphql

### `tag`

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

1. Resolve names to label types with `labelTypes` and follow `pageInfo` while `hasNextPage` is true:

```graphql
query LabelTypes($first: Int, $after: String) {
  labelTypes(filters: { isArchived: false }, first: $first, after: $after) {
    pageInfo { hasNextPage endCursor }
    edges { node { id name } }
  }
}
```

2. Add (needs the `label:create` permission). Call once with the matched ids as `labelTypeIds`. Labels already on the thread are skipped. A name with no matching label type stops the call with `{ "error": "unknown_tag", "detail": "<name>" }`; the adapter never creates a label type.

```graphql
mutation AddLabels($input: AddLabelsInput!) {
  addLabels(input: $input) {
    labels { id labelType { id name } }
    thread { id labels { id labelType { id name } } }
    error { message type code fields { field message type } }
  }
}
```

Variables: `{ "input": { "threadId": "<ticket_id>", "labelTypeIds": ["<label type id>"] } }`.

3. Remove (needs the `label:delete` permission). `removeLabels` takes applied label ids, not label type ids. Read them from `ReadThread`'s `labels[].id` by matching `labelType.name`, then call once; all ids must belong to the same thread.

```graphql
mutation RemoveLabels($input: RemoveLabelsInput!) {
  removeLabels(input: $input) {
    thread { id labels { id labelType { id name } } }
    error { message type code fields { field message type } }
  }
}
```

Variables: `{ "input": { "labelIds": ["<label id>"] } }`.

4. Return `{ ticket_id, tags }` from `thread.labels[].labelType.name` in the last payload. A non-null `error` in either payload is returned as `{ "error": "<code>", "detail": "<message>" }`.

Docs: https://www.plain.com/docs/graphql-reference/mutations/addLabels and https://www.plain.com/docs/graphql-reference/mutations/removeLabels and https://www.plain.com/docs/graphql/labels/label-types and https://core-api.uk.plain.com/graphql/v1/schema.graphql

## Rate limits

By plan, for activity that uses an API key: Launch and Foundation 450 requests per minute, Grow and Horizon 600, Scale and Frontier 1,000. Activity inside the Plain app is not limited. Every API key response carries `x-ratelimit-limit`, `x-ratelimit-remaining` and `x-ratelimit-reset` (an ISO 8601 timestamp). A 429 body has an `errors` array whose `extensions.code` is `RATE_LIMITED`. At the limit the adapter stops the operation and reports the `x-ratelimit-reset` time. The vendor's docs name no `Retry-After` header.

Docs: https://help.plain.com/article/rate-limits

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **GraphQL errors:** a response can be HTTP 200 with a top-level `errors` array, and a mutation reports failure in its payload's `error` (`message`, `type`, `code`, `fields`). Check both; return the `code` and `message`.
- **`cannot_add_label_using_archived_label_type`:** the vendor's code for adding an archived label type. Archived types are filtered out in step 1, so this means the type was archived between the two calls; report it.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

Fields this category returns: thread ids, titles, statuses, label names, timestamps, customer id, name and email, and message text from `read_ticket`. Never copied: attachments, thread fields, or customer data beyond name and email.
