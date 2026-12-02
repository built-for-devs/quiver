# Context proposal method detail

## Fields, kinds and item shapes

| Field | Kind | Item shape or value | Text copied into `replaces` |
|---|---|---|---|
| `positioningStatement` | text | full corrected text | none |
| `productCategory` | text | full corrected text | none |
| `businessModel` | text | full corrected text | none |
| `coreProblem` | text | full corrected text | none |
| `keyDifferentiators` | text | full corrected text | none |
| `whyAlternativesFallShort` | text | full corrected text | none |
| `brandVoice` | text | full corrected text | none |
| `icpDefinition` | object | only the corrected sub-keys of `definition`, `decisionMaker`, `primaryUseCase`, `jobsToBeDone` | none |
| `messagingPillars` | list | `{ "pillar" }` | `pillar` |
| `competitiveLandscape` | list | `{ "name", "notes" }` | `name` |
| `customerLanguage` | list | `{ "quote", "source" }` | `quote` |
| `proofPoints` | list | `{ "claim", "evidence" }` | `claim` |
| `activeHypotheses` | list | `{ "hypothesis", "status", "evidence" }` | `hypothesis` |
| `wordsToUse` | list | string | the word |
| `wordsToAvoid` | list | string | the word |
| `audiences`, `objections`, `switchingDynamics`, `learnings`, `aiVisibility` | when present | the shape the workspace's context shows | read it from `get_context` |

Quality bar per list:

- `customerLanguage`: a verbatim quote a customer or prospect said; `source` names who and where (call, review, ticket, date). Never the team's words.
- `proofPoints`: a specific, attributable fact (a number, a named customer, a shipped capability); `evidence` says where it can be checked.
- `activeHypotheses`: a testable belief, `status: "untested"` (or `testing`, `validated`, `invalidated`), `evidence` stating what result would validate or invalidate it.
- `competitiveLandscape`: a named company or named alternative, never a category.

## The three op shapes

Add to a list:

```json
{
  "proposals": [
    {
      "field": "customerLanguage",
      "op": "add",
      "items": [
        { "quote": "We were retrying webhooks by hand at 2am.", "source": "Haldane Freight, discovery call, 2026-11-20" }
      ],
      "rationale": "Verbatim from research entry res_80 (call transcript, 14:32). Names the manual-retry pain in the buyer's words."
    }
  ],
  "source_note": "customer call with Haldane Freight 2026-11-20"
}
```

Correct one list item:

```json
{
  "proposals": [
    {
      "field": "proofPoints",
      "op": "correct",
      "replaces": "Delivers 99.9% of webhooks on the first attempt",
      "item": { "claim": "Delivers 99.7% of webhooks on the first attempt (Oct 2026)", "evidence": "Delivery dashboard export, October 2026, linked in research entry res_91" },
      "what_is_wrong": "The October export shows 99.7%, not 99.9%.",
      "rationale": "Research entry res_91 holds the export. The 99.9% figure was from June and no longer holds."
    }
  ],
  "source_note": "monthly delivery report 2026-11"
}
```

Correct a text field:

```json
{
  "proposals": [
    {
      "field": "productCategory",
      "op": "correct",
      "value": "Webhook delivery infrastructure",
      "what_is_wrong": "\"Event streaming\" puts Cinderlane next to Kafka vendors; buyers in five of six calls compared it to building retries in-house.",
      "rationale": "Research entries res_74, res_77, res_80, res_83, res_86: buyers compared against in-house retry code, not streaming platforms."
    }
  ],
  "source_note": "artemis:context-health sweep 2026-11-27"
}
```

## Evidence strength

| Change | Minimum evidence |
|---|---|
| A word in `wordsToUse` or `wordsToAvoid` | the person's instruction |
| `brandVoice` | the person's instruction plus examples |
| A customer quote | the transcript, ticket or review it came from |
| A proof point | a checkable source: dashboard export, public changelog, signed case study |
| A competitor | the competitor's public page |
| Positioning, category, audience, core problem | two or more independent sources; with one, propose an `activeHypotheses` item instead |

## Agent path

The research entry body holds the exact JSON that will be submitted, so the person's session submits it unchanged unless they edit it:

```json
{
  "title": "Proposed context change: wordsToAvoid",
  "source_type": "support_ticket",
  "research_date": "2026-11-27",
  "raw_notes": "{\"proposals\":[{\"field\":\"wordsToAvoid\",\"op\":\"add\",\"items\":[\"real-time\"],\"rationale\":\"Tickets 4471, 4502 and 4519 (November 2026) asked why deliveries took 30 seconds after the site said real-time.\"}],\"source_note\":\"artemis:support-digest 2026-11-27\"}"
}
```

The decision's `action` is `{ "skill": "context-proposal", "params": { "research_entry_id": "res_95" } }`.
