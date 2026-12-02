---
name: category-tool
description: "Adapter: <tool> for the <category> interface. Load when an Artemis skill needs <category> and the workspace's integrations config names <tool>. Not for direct use."
metadata:
  artemis-adapter-category: "<category>"
  artemis-adapter-tool: "<tool>"
  artemis-adapter-operations: "<operation>, <operation>, <operation>"
  artemis-adapter-connector: "<the MCP connector or API this adapter calls>"
---

# <Tool> adapter for <category>

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `<category>` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `<operation>` | `<input>`, `<input>` | `<shape>` |
| `<operation>` | `<input>` | `<shape>` |

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.<category>.<tool>`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "<Tool> is connected but not mapped. Run `/artemis:onboarding` to map its fields."

## Calls

How each operation maps to the tool's MCP tools or API endpoints, one subsection per operation, with the exact tool name or path and the parameters it takes.

### `<operation>`

1. ...

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.
