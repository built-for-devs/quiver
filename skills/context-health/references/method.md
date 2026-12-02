# Context health method detail

## The checks

| # | Check | Stores | Reads | Finding when |
|---|---|---|---|---|
| C1 | Positioning against audience | context | `positioningStatement`, `icpDefinition`, `audiences` | the positioning names a buyer no audience entry describes |
| C2 | Vocabulary overlap | context, rubrics | `wordsToUse`, `wordsToAvoid`, rubric sure-no lines | a word is in both lists, or a rubric bans a word in `wordsToUse` |
| C3 | Competitor records | context | `competitiveLandscape`, `list_competitors` | a name is in one and not the other |
| C4 | Unsupported claims in live artifacts | artifacts | live and approved artifacts, `proofPoints` | a figure or customer appears with no matching proof point or cited source |
| C5 | Banned words in live artifacts | artifacts | live artifacts, `wordsToAvoid` | a live artifact uses a word added to `wordsToAvoid` |
| C6 | Memory against context | memory | memories, context | a memory states a product, market or audience fact |
| C7 | Memory against memory | memory | memories | two memories in one scope say opposite things |
| S1 | Old proof | context | `proofPoints` evidence dates | evidence dated more than 12 months back |
| S2 | Idle hypotheses | context | `activeHypotheses`, `get_context_history` | status `testing` and no change in 90 days |
| S3 | Artifacts behind context | artifacts | `get_context_history`, artifact dates | a live artifact predates the last change to a field it quotes |
| D1 | Duplicate list items | context | every list field | two items with the same meaning |
| D2 | Duplicate artifacts | artifacts | type, title, subject | two live or approved artifacts of one type on one subject |
| D3 | Duplicate memories | memory | memories | two memories with the same meaning |
| D4 | Duplicate research | research | entries | same source and same date |
| U1 | Quotes without entries | artifacts, sessions | artifact text, feedback sessions, `list_quotes` | a customer quote with no research entry |
| U2 | Pains not in customer language | research, context | `list_quotes`, `customerLanguage` | a quoted pain in two or more entries that no `customerLanguage` item covers |

## Severity

| Severity | Meaning | Checks that usually land here |
|---|---|---|
| 3 | A skill would draft something wrong from it | C1, C2, C4, C5 |
| 2 | Context is stale or duplicated, or truth sits in memory | C3, C6, C7, S1, S2, S3, D1 |
| 1 | Housekeeping | D2, D3, D4, U1, U2 |

A finding moves up one level when a live artifact depends on it.

## Fix routing

| Finding in | Fix | Tool | Becomes |
|---|---|---|---|
| context | smallest correct op | `propose_context_update` (session) or research entry plus decision (agent) | pending proposal |
| memory | forget, after proposing any truth it holds | `create_decision` with action skill `memory` | `yes_no` decision |
| artifacts, duplicate | archive the older | `create_decision` with action skill `context-health`, op `archive_artifact` | `yes_no` decision |
| artifacts, behind context or unsupported claim | revise | `create_task` | task |
| research, unfiled | file it | `create_decision` with action skill `context-health`, op `save_research_entry` | `yes_no` decision |

A decision created by this skill:

```json
{
  "type": "yes_no",
  "question": "Archive 'Comparison: Vanecrest vs Stratus Edge (older copy)' as a duplicate of 'Comparison: Vanecrest vs Stratus Edge'?",
  "summary": "Two approved competitor_analysis artifacts on the same comparison; the older one predates the October pricing change.",
  "artifact_id": "art_640",
  "evidence_url": "https://vanecrest.quivergtm.dev/artifacts/art_655",
  "recommend": "yes",
  "reason": "The newer artifact has the current pricing and is the one linked from the site.",
  "score": null,
  "action": { "skill": "context-health", "params": { "op": "archive_artifact", "artifact_id": "art_640" } }
}
```

## What is not a finding

- Two artifacts that emphasise different pillars.
- A positioning statement that is old but uncontradicted.
- A memory that is a working preference, however old.
- A draft artifact with a banned word: drafts are scored when they are finished.
