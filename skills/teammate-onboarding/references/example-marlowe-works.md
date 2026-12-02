# Example: Teammate onboarding for Marlowe Works

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Marlowe Works is an invented CI runner service for platform teams.

## Title block

# Onboarding: Priya Raman, Developer relations

Starts 2026-12-07 · manager Ines Varga · buddy Tomas Eide · Quiver: artifact "Onboarding: Priya Raman, Developer relations"

## 1. Before day one

| Item | Who | Done by | Link |
|---|---|---|---|
| Quiver per-user key issued | Ines Varga | 2026-12-04 | ask Ines Varga |
| Analytics workspace invite | Tomas Eide | 2026-12-04 | ask Tomas Eide |
| #marketing and #community invites | Tomas Eide | 2026-12-04 | ask Tomas Eide |
| Calendar invites for the three intro meetings | Ines Varga | 2026-12-04 | none |

## 2. Install and connect

1. Accept the workspace invite Ines Varga sends. Success: you can open the Marlowe Works workspace in Quiver.
2. In Claude, open Settings, then Connectors, then Add custom connector, and add https://www.quivergtm.dev/api/mcp. Sign in with your Quiver account and pick the Marlowe Works workspace on the consent screen. Success: the connector shows connected.
3. Run `/artemis:brief`. Success: it lists pending decisions, due tasks and the last runs, with no error.

In chat or Cowork, the same connector is under Settings, then Connectors.

## 3. Read, in this order

| Order | Read | Where | What to take from it |
|---|---|---|---|
| 1 | Positioning | Quiver context | what Marlowe Works is for and who it is for |
| 2 | Voice | Quiver context | the words to use and avoid |
| 3 | Audiences | Quiver context | platform engineers and engineering managers |
| 4 | Strategy Q4 | Quiver artifact "Strategy: Marlowe Works, Q4" | the measures and the three bets |
| 5 | Latest weekly report | Quiver artifact "Weekly report: 2026-11-23" | the scorecard format and usual ranges |
| 6 | Developer survey, October | Quiver research entry r_44 | what developers said about build times |

## 4. Commands to try

| Order | Command | What it returns | What to check |
|---|---|---|---|
| 1 | `/artemis:brief` | due, pending decisions, last runs | the connector works |
| 2 | `/artemis:decisions` | pending decisions in plain words | you can answer one |
| 3 | `/artemis:weekly-report` | the scorecard | the numbers match the analytics workspace |
| 4 | `/artemis:demo-script` | a demo script from context | it uses the voice |

## 5. People

| Person | Role | Meet about | Ask them |
|---|---|---|---|
| Ines Varga | Head of marketing | strategy and priorities | what the three bets need from developer relations |
| Tomas Eide | Developer relations | community and talks | how the community channels are moderated |
| Dara Okafor | Content lead | docs and blog | how docs pages are reviewed |
| Mina Hallberg | Partnerships (row stale, last confirmed 2026-08-12) | integration listings | confirm role and contact |

## 6. Starter tasks

| Task | Why | Reviewer | Task link |
|---|---|---|---|
| Add your row to the team reference | the reference needs your role and channels | Ines Varga | task t_301 |
| Answer the three oldest pending decisions in community | learn how decisions work | Tomas Eide | task t_302 |
| Edit one docs page against the docs-review rubric | learn the rubric | Dara Okafor | task t_303 |
| Summarise research entry r_44 in three lines | learn the audience in their words | Ines Varga | task t_304 |

## 7. Gaps

- No link for the analytics workspace in the team reference. Tomas Eide supplies it.
- Mina Hallberg's row is stale. The team reference task for it is open.

## Open decisions

1. Should the buddy be Tomas Eide or Dara Okafor? Recommend: Tomas Eide, because the role overlaps community and talks.
