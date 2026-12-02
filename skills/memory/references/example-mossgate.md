# Example: memory reply for Mossgate

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Mossgate is an invented company: a CLI that spins up a full local copy of a team's dev environment (services, seeded databases, secrets from the vault) in one command, sold to engineering teams of 10 to 100. Its content lead, Aiko Brandt, has just finished a copywriting session in Claude chat and says:

"Remember a few things. Send me drafts as plain text, not doc links. We never post on Fridays, that's the whole team. Stop calling Mossgate a platform, it's a CLI. And our main buyers are staff engineers now, not EMs. Oh, and forget that thing about bullet points. Then show me everything you've got on me."

Before writing, the skill read `list_memories` for both scopes and `list_proposals(status: "pending")`, and read `productCategory`, `wordsToUse`, `wordsToAvoid` and the `audiences` map from context to classify.

## Title block

**Memory: remembered, forgot and list for Aiko Brandt**

## 1. Remembered

- m_412 · me · "Send drafts as plain text in the session, not as document links."
- m_413 · workspace · "Never schedule or post anything on Fridays."

Already remembered: "Keep intros to two sentences." (m_377, from artemis:copywriting). Not written again.

"We never post on Fridays" went to workspace scope because Aiko said it is the whole team. Plain text went to her own scope.

## 2. Routed to context

| What you said | Field | Proposal |
|---|---|---|
| "Stop calling Mossgate a platform, it's a CLI" | `wordsToAvoid` add "platform"; `wordsToUse` add "CLI" | Proposed through context-proposal, evidence: Aiko's instruction in this session; "CLI" is already the `productCategory` |
| "Our main buyers are staff engineers now, not EMs" | `audiences` | Not proposed. A change of buyer needs evidence beyond one sentence; context-proposal asked for a research entry or deal data. Recorded as an open decision below |

Both are about the product and its market, so neither went to memory.

## 3. Recalled

Not run separately: the session's start already recalled both scopes for "copywriting for the 3.1 release", and the two memories applied there (m_377, m_390) appear in the list below.

## 4. All memories

For you (Aiko Brandt)

| Id | Fact | Source | Last recalled |
|---|---|---|---|
| m_412 | Send drafts as plain text in the session, not as document links. | artemis:memory | never |
| m_390 | For changelog posts, put the upgrade command before the explanation. | artemis:launch | 2026-11-27 |
| m_377 | Keep intros to two sentences. | artemis:copywriting | 2026-11-27 |
| m_351 | Our product is the fastest way to get a local environment. | artemis:onboarding | 2026-11-12 |

For the workspace

| Id | Fact | Source | Last recalled |
|---|---|---|---|
| m_413 | Never schedule or post anything on Fridays. | artemis:memory | never |
| m_298 | Tomás Ferreira reviews anything that mentions pricing. | artemis:decisions | 2026-11-24 |

m_351 reads as marketing truth: it is a product claim, and "fastest" has no evidence in `proofPoints`. It belongs in context only with a benchmark behind it.

## 5. Forgotten

Aiko said "forget that thing about bullet points". The match was:

`m_362 · me · "Use bullet points for every list of three or more." · from artemis:copywriting · last recalled 2026-11-19`

Shown to Aiko and confirmed. Forgot m_362 (me): "Use bullet points for every list of three or more."

## Open decisions

1. Forget m_351 ("Our product is the fastest way to get a local environment.") and propose it as a proof point once there is a benchmark? Recommend: forget it now; propose the claim with the cold-start benchmark from the 3.1 release notes.
2. Change the main audience to staff engineers? Recommend: run `/artemis:research-ingest` on the last five sales calls first, then propose the audience change through context-proposal with those entries as evidence.
