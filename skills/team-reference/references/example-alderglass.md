# Example: Team reference for Alderglass

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Alderglass is an invented schema registry for data platform teams.

## Title block

# Team reference

4 people · last confirmed 2026-11-27 · 3 stale rows · Quiver: artifact "Team reference"

## 1. People and roles

| Name | Role | Pillar | Owns | Reach them | Time zone | Last confirmed |
|---|---|---|---|---|---|---|
| Ines Varga | Head of marketing | GTM | strategy, weekly report, budget | Slack @ines | Europe/Dublin | 2026-11-27 |
| Dara Okafor | Content lead | education | blog posts, docs pages, newsletter | Slack @dara | Europe/Dublin | 2026-11-27 |
| Tomas Eide | Developer relations | community | community channels, talks, `community-health` | Slack @tomas | Europe/Oslo | 2026-11-27 |
| Mina Hallberg | Partnerships | partnerships | agency and vendor contracts, integration listings | Slack @mina | Europe/Stockholm | 2026-08-12 |

## 2. Who reviews what

| Output type | Primary reviewer | Backup | How to ask | Source | Last confirmed |
|---|---|---|---|---|---|
| blog-post | Dara Okafor | Ines Varga | Quiver decision | inferred (9 of 10 answered) | not confirmed |
| social-post | Tomas Eide | Dara Okafor | Quiver decision | stated | 2026-11-27 |
| case-study | Ines Varga | none | Quiver decision | stated | 2026-11-27 |
| changelog | not enough decisions to infer | none | Quiver decision | not available | not confirmed |
| budget-proposal | Ines Varga | none | message to Ines Varga | stated | 2026-11-27 |

## 3. Tools and links

| Tool | Purpose | Owner | Link | Access | Last confirmed |
|---|---|---|---|---|---|
| Plausible | site analytics | Tomas Eide | https://plausible.io | Tomas Eide adds people in the site's settings | 2026-11-27 |
| Linear | tracker | Ines Varga | blank | Ines Varga invites people from workspace settings | 2026-06-02 |
| GitHub repo "alderglass-site" | website publish | Dara Okafor | blank | Dara Okafor requests org invites | 2026-06-02 |
| Quiver | marketing source of truth | Ines Varga | blank | Ines Varga issues per-user keys | 2026-11-27 |

## 4. Channels

| Channel | Purpose | Members | What posts there |
|---|---|---|---|
| #marketing | team discussion | 4 | team messages |
| #marketing-feed | Artemis notifications | 4 | daily-review and weekly-report lines through the notification webhook |
| #community | developer community | external | questions and announcements |

## 5. Connected adapters and scheduled jobs

| Adapter category | Tool | Set up by | What depends on it |
|---|---|---|---|
| analytics | Plausible | Tomas Eide | daily-review, weekly-report, content-performance |
| tracker | Linear | Ines Varga | feedback-route |
| publish | GitHub repo | Dara Okafor | content-publish |
| crm | ask the workspace owner | not available | pipeline measures |

| Job | Schedule | Owner | Output goes to |
|---|---|---|---|
| daily-review | weekdays 07:30 Europe/Dublin | Ines Varga | #marketing-feed |
| weekly-report | Mondays 08:00 Europe/Dublin | Ines Varga | #marketing-feed |
| community-health | Fridays | Tomas Eide | Quiver |

## 6. Gaps

- Mina Hallberg's row: stale (last confirmed 2026-08-12). Task created for Mina Hallberg.
- Linear and the site repo: stale, links blank. Tasks created for Ines Varga and Dara Okafor.
- blog-post reviewer: inferred, not confirmed. Dara Okafor confirms.

## Open decisions

1. Name a backup reviewer for case-study? Recommend: Dara Okafor, who answered the two most recent case-study decisions when Ines was out.
