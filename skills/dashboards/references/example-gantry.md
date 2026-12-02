# Example: Dashboard spec for Gantry

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Gantry is an invented preview-deployment service for frontend teams. The analytics tool is PostHog.

## Title block

# Dashboard spec: founder, marketing lead

Audience: frontend-leads · 2026-11-24 · Owner: Cormac Dunne · Analytics tool: PostHog · Quiver: artifact "Dashboard spec: founder, marketing lead 2026-11-24"

## 1. Roles and questions

| Role | Holder | Cadence | Questions |
|---|---|---|---|
| Founder | Mira Castellanos | weekly | "Are signups and activated teams moving?" "Where do new teams come from?" "Is anyone finding us through AI assistants?" |
| Marketing lead | Cormac Dunne | daily | "What left its usual range?" "Which docs pages do new teams read?" "Where do teams stall in setup?" |

Skipped: DevRel. No holder; Cormac covers community by his own account. A role is added when someone is named.

## 2. Dashboards

### Founder

| Tile | Question | Metric slug | Definition | Source | Where | Chart | Benchmark |
|---|---|---|---|---|---|---|---|
| Signups | Are signups moving? | `signups_28d` | count of `signup_completed`, rolling 28 days | analytics | analytics tool | line | usual 195 to 220; target 260 |
| Activated teams | Are activated teams moving? | `activated_teams_28d` | unique teams with `first_preview_deployed`, rolling 28 days | analytics | analytics tool | line | not established; target blank |
| Sources | Where do teams come from? | `signups_by_source_28d` | `signup_completed` by `utm_source`, rolling 28 days | analytics | analytics tool | bar | no external benchmark |
| AI visibility | Is anyone finding us through AI assistants? | `ai_visibility_score_frontend-previews` | latest run score | visibility | Quiver Analytics page | number | usual not established |

### Marketing lead

| Tile | Question | Metric slug | Definition | Source | Where | Chart | Benchmark |
|---|---|---|---|---|---|---|---|
| Search clicks | What left its usual range? | `search_clicks_28d` | clicks, rolling 28 days | search_console | Quiver Analytics page | line | usual 430 to 500 |
| Docs pages read by new teams | Which docs pages do new teams read? | `docs_pages_new_teams_28d` | `$pageview` on `/docs/*` by users with `signup_completed` in the last 14 days | analytics | analytics tool | table | no external benchmark |
| Setup stall | Where do teams stall in setup? | `setup_funnel_28d` | funnel `signup_completed`, `repo_connected`, `first_preview_deployed` | analytics | analytics tool | funnel | needs tracking: `repo_connected` is not recorded; add it |

## 3. Benchmarks

| Metric slug | Own usual range | Readings used | Strategy target | External benchmark | Source and date |
|---|---|---|---|---|---|
| `signups_28d` | 195 to 220 | 8 | 260 | no external benchmark | none |
| `search_clicks_28d` | 430 to 500 | 8 | 600 | no external benchmark | none |
| `activated_teams_28d` | not established | 3 | none | no external benchmark | none |

## 4. Alerts

| Metric slug | Condition | Owner | First action | Notify |
|---|---|---|---|---|
| `signups_28d` | outside 195 to 220 | Cormac Dunne | check the latest deploy and the top three sources | notification webhook, to Cormac |
| `search_clicks_28d` | outside 430 to 500 | Cormac Dunne | open the search console query list for the largest change | notification webhook, to Cormac |

No alert on `activated_teams_28d`: its range is not established.

## 5. Build plan

| Dashboard | Tool can create | Alerts supported | Status on a yes |
|---|---|---|---|
| Artemis: Founder | yes (3 of 4 tiles); the AI visibility tile stays on the Quiver Analytics page | unknown | build; AI visibility not built |
| Artemis: Marketing lead | yes (2 of 3 tiles); search clicks stay on the Quiver Analytics page; setup funnel waits on `repo_connected` | unknown | build 2 tiles; task for Cormac to add the event |

Existing dashboards found: "Product usage", "Growth experiments". Neither is modified.

## Open decisions

1. Add the `repo_connected` event so the setup funnel can be built. Recommend: yes; owner Cormac Dunne.
2. Name a DevRel owner, or leave the role out. Recommend: leave out.
