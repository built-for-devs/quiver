# Memory method detail

## Working preference or marketing truth

The test: would the fact still be true if a different person on the team were running the session? If yes and it describes the product, market or audience, it is marketing truth. If it describes how this person or this team works, it is a preference.

| The person says | Class | Where it goes |
|---|---|---|
| "Send me drafts as plain text" | Preference, me | `remember` |
| "Never schedule anything on Fridays" | Preference, workspace when they say "we" | `remember` |
| "Marco reviews anything about pricing" | Preference, workspace | `remember` |
| "Shorter intros" | Preference, me | `remember` |
| "We don't call it a platform, it's a toolkit" | Marketing truth (vocabulary) | context-proposal: `wordsToAvoid` add "platform", `wordsToUse` add "toolkit" |
| "Our buyers are SREs now" | Marketing truth (audience) | context-proposal: the audience entry or `icpDefinition` |
| "We beat Vettro on cold-start time" | Marketing truth (claim) | context-proposal: `proofPoints`, only with evidence |
| "Our devs hate long intros, so keep it short" | Mixed | split: "keep drafts short" to memory; the audience observation to a proposal when there is evidence, otherwise dropped |
| "My API key is sk-..." | Secret | never stored |

## Writing a memory

```json
{
  "fact": "Send drafts as plain text in the session, not as Google Docs links.",
  "scope": "me",
  "source": "artemis:copywriting",
  "tags": ["format"]
}
```

Rules for `fact`: one sentence; says what to do or not do; names the trigger when there is one ("For changelog posts, ..."); no names of people outside the workspace; no product facts.

Tags, from this set: `format`, `length`, `tone`, `schedule`, `review`, `tools`, `channels`.

## Duplicates and contradictions

| Existing memory | New candidate | Action |
|---|---|---|
| "Keep intros to two sentences." | "Short intros please." | Duplicate. Don't write. |
| "Post on Tuesdays and Thursdays." | "Never post on Thursdays." | Contradiction. Show the old one, ask, forget then remember on yes. |
| "Send drafts as plain text." | "For long docs, send a Quiver artifact link." | Narrower, compatible. Write it; both stay. |

## Recall

`recall(query, scope, limit)` returns the closest memories. Use the task as the query ("draft a launch post for the 4.2 release"), not a generic one. Default `limit` is fine; past ten results, apply only those that clearly bear on the task.

## Forget

Show the item exactly before forgetting:

`m_318 · me · "Send drafts as plain text, not Google Docs links." · from artemis:copywriting · last recalled 2026-11-20`

Then `forget("m_318")` on the person's yes. For a `workspace` memory, add: "This one applies to everyone in the workspace."
