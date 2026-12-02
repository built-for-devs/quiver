> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Advisory board plan for Fennick

Fennick is an invented company: an open-source feature flag service with a hosted tier. The board exists and has met once; this run revises the plan, builds the next meeting pack and logs the first meeting.

## Title block

# Advisory board: Fennick Platform Council

Audience: platform-engineers · 2026-11-27 · Owner: Imani Okafor (product marketing) · Quiver: art_adv_0233

## 1. Decisions the board advises on

The council exists to inform two choices the team has not made.

| Decision | Owner | Options on the table | What the team does with each answer | Source |
|---|---|---|---|---|
| Should self-hosted users get audit logs in the open-source core? | Tomas Reyes (product) | In core; hosted tier only; core with a retention limit | In core: ship in the minor release Aiko Tanaka names. Hosted only: write the reason publicly. Limit: pick the limit with the council | Research entry "Self-host churn interviews" |
| Should the SDKs default to local evaluation or server evaluation? | Aiko Tanaka (engineering) | Local; server; ask at install | Pick the default the majority of production seats would not change | Hypothesis H2 |

## 2. Seats

| Seat | Why it exists | Count | Filled | Source |
|---|---|---|---|---|
| Production user, under 100 engineers | Shows attention cost | 2 | 2 | crm |
| Production user, over 500 engineers | Shows review and audit pressure | 2 | 1 | crm |
| Evaluator who stayed | Shows the deciding factor | 1 | 1 | win-loss entry |
| Evaluator who chose a competitor | Shows what we miss | 1 | 0 | win-loss entry |
| Maintainer of an adjacent project | Shows ecosystem fit | 1 | 1 | repo contributors |
| Skeptic | Says what the room won't | 1 | 1 | quote |

## 3. Candidates

| Candidate | Role and company | Seat | Evidence of fit | Conflict check | Asked by | Status |
|---|---|---|---|---|---|---|
| Lena Brandt | Staff platform engineer, Orchard Freight | Production, over 500 | Quote: "audit trail was our blocker" | Competitor: no. Employer gift limits: unknown | Imani | Seated |
| Dev Pillai | Maintainer, a Terraform provider | Adjacent maintainer | 14 merged pull requests to Fennick | Paid by a vendor: unknown | Aiko | Seated |
| Open seat | Evaluator who chose a competitor | Evaluator who left | Win-loss entry names 3 candidates | Not checked | Imani | Sought |

## 4. Charter

- Term: 12 months, renewable by both sides.
- Commitment: two 60-minute meetings and a 15-minute pre-read each.
- Members get: early access to anything shown in the room and a donation to an open-source project of their choice, per Imani's confirmation on 2026-11-20.
- Members do not get: a veto, or a guarantee any advice is followed.
- Confidentiality: what is shown is confidential; the team may repeat a member's words publicly only with written consent.
- Leaving: either side may end a seat with a note.

## 5. Cadence and format

| Meeting | Rhythm | Length | Decisions per meeting | Pre-read sent | Notes owner | Async channel |
|---|---|---|---|---|---|---|
| Council | Twice a year | 60 minutes | 2 | 5 working days before | Imani | Private channel in the community server |

## 6. Next meeting pack

| Slot | Minutes | Question | Material shown | Lead |
|---|---|---|---|---|
| Open | 5 | What changed since the last meeting, from the log | Log table | Imani |
| Audit logs | 25 | "If audit logs were only in the hosted tier, would you move off self-hosting or pay?" | Mock of the log view, one page of options | Tomas |
| SDK default | 25 | "What does your team expect an SDK to do when the server is unreachable?" | Failure-mode diagram | Aiko |
| Close | 5 | What we heard, when members hear back | None | Imani |

Pre-read: one page per decision with the exact question and the options.

## 7. Follow-up log

| Meeting | Decision asked | Advice (majority) | Dissent | Not addressed | Team response | Owner | Date | Closed |
|---|---|---|---|---|---|---|---|---|
| Spring meeting | Free-tier cap, 3 or 10 projects | 10 projects (4 of 6) | Lena Brandt: 3 if the cap is clear | What happens to existing accounts | Test 10 with new signups | Tomas Reyes | 2026-06-30 | Yes |

## 8. Records

| Field | Values | Set by | Mapping status |
|---|---|---|---|
| advisor_status | candidate, seated, alumni | advisory-board on a yes | mapped to "Council status" |
| last_meeting_attended | date | notes owner | needs a mapping |

## Open decisions

1. Do the two seat conflicts marked unknown block seating? Recommend: ask both for their employer's outside-role policy before the pre-read goes out.
2. Is a donation within each member's employer's gift rules? Recommend: ask in the invitation, not after.
3. Who fills the evaluator-who-left seat? Recommend: invite the first of the 3 win-loss candidates who agrees to a call.
