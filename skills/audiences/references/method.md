# Method detail

Framework detail `audiences` loads when a step needs it.

## Evidence grades

| Grade | Rule | Goes into the context proposal |
|---|---|---|
| A | Two or more independent sources. Independent means different people. | Yes |
| B | One source. | Yes, marked single source in the artifact |
| C | No source. A hypothesis or an assumption carried over. | No. Goes to the validation table with a task |

Counting rules:

- Two research entries from the same person count once.
- A quote and the research entry it comes from count once.
- A teammate's summary with no research entry is grade C.
- Win-loss notes count as research entries for the buyer who gave them.
- An existing context field counts as a source only when it links to research. A field with no evidence behind it is grade C, and moves up when a source is found.

## Split and merge tests

Run all three. Two groups are separate audiences when two or more differ.

| Test | Same audience | Different audiences |
|---|---|---|
| Words | They name the problem with the same terms | Each group has terms the other does not use, or uses the same term with a different meaning |
| Job | They hire the product to get the same thing done | The jobs differ, even if the product serves both |
| Decider | The same role evaluates and approves | Different roles evaluate or approve |

Worked example: security engineers and platform engineers both run Kubernetes and both talk about secrets. Security engineers say "blast radius" and "audit evidence", hire rotation to close findings and are approved by the head of security. Platform engineers say "toil" and "on-call", hire it to stop being paged, and are approved by the head of platform. Words, job and decider all differ: two audiences.

Cost of a split: every messaging doc, page and sequence is written per audience. If only the title differs, do not split.

## Triggers

A trigger is an event, dated if possible, that starts the search. Test: can a person point to when it happened? "Wants better security" is a motive. "Audit finding on credentials older than 90 days" is a trigger.

## Fears and objections

A fear is personal and operational: what happens to the person if the choice is wrong. An objection is the sentence they say about the product. Link each fear to the objection it produces in `objections`, or mark the objection new and include it in the proposal to `objections` only when two independent sources support it.

## Anti-personas

An anti-persona looks like the audience on role or company and differs on a need. The test: what would the product give this person that they don't already have? When the answer is little, they are an anti-persona. State the signal that separates them, for example the number of secrets, an existing managed service or a regulatory regime.

## Proposal format

The context field `audiences` is a map from slug to entry. The proposal's value is the complete map. Steps:

1. Call `get_context` and copy every existing entry exactly.
2. Replace or add only the entries this run changes.
3. Use the key names the existing entries use. When the map is empty or absent and only `icpDefinition` exists, propose `icpDefinition` as text and say that the workspace has no map, and offer the person the choice to start one.
4. Validate that the JSON parses.
5. Cite the research entry ids in the rationale and link the artifact.

Entry keys used in the example: `slug`, `name`, `who`, `measuredOn`, `fears`, `words`. Match the keys of the workspace's own entries when they differ.

## Tasks for grade C

Each task is concrete and checkable: who to ask, about what, how many people, and which claim it settles. Example: "Interview two compliance officers about who signs off on rotation tooling; settles whether compliance is a decider." Tasks are filed only after the decision is answered yes.
