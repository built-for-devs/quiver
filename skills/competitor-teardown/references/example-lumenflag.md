# Example: Competitor teardown for Lumenflag

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Lumenflag is an invented feature-flag service for backend developers. Its differentiator is flags evaluated locally in the SDK, with no network call on the request path. The competitor torn down is Switchback, also invented.

## Title block

# Competitor teardown: Switchback

Audience: backend-developers · 27 Nov 2026 · Owner: Marta Okafor, product marketing · Stages walked: 5 of 7 · Access: public only · Quiver: quiver.example/artifacts/ct-0207

## 1. Findings

1. Switchback's quickstart reaches a working flag in 6 minutes and 7 steps, against 9 minutes on ours (journey-audit, 3 Nov). We are slower to first value. Section 3, First Value.
2. Their pricing is cheaper than ours below 800,000 monthly flag evaluations and dearer above 2,000,000. The median in research is 1.4 million. Section 4.
3. Our claim "no network call on the request path" is supported: their docs describe a streaming connection with a 200 ms fallback. Section 6, row 1.
4. Their community channel leaves 9 of the last 20 threads unanswered. Ours is not measured here. Section 5.

## 2. Scope and access

Public surfaces only; the workspace holds no Switchback account. Expansion and Advocacy are walked from public pages and labelled claimed where they depend on the dashboard.

| Stage | Walked | Access | Not walked because |
|---|---|---|---|
| Discovery | Yes | Public | |
| First Impression | Yes | Public | |
| Onboarding Setup | Partly | Public | Account creation not performed |
| First Value | Yes, to step 6 | Public | Step 7 needs an API key from the dashboard |
| Adoption | Yes | Public | |
| Expansion | No | Public | Upgrade flow sits behind login |
| Advocacy | No | Public | Customer programme is described in one post only |

## 3. Stage-by-stage walk

| Stage | What they offer | What the developer must do | Steps | Minutes | Blockers | Score 0 to 5 | Evidence |
|---|---|---|---|---|---|---|---|
| Discovery | First result for "feature flags node" | Click through from search | 1 | 1 | None | 4 | switchback.example, captured 27 Nov |
| First Impression | Hero: "Ship behind flags in minutes" | Read hero, pricing, docs | 3 | 2 | Pricing link is below the fold | 4 | screenshot hero-2026-11-27.png |
| Onboarding Setup | Email signup, key in dashboard | Sign up, create project, copy key | 3 | Claimed 2 | Not walked | 3 (claimed) | switchback.example/docs/start |
| First Value | Node quickstart | Install, init, evaluate a flag | 7 | 6 to step 6 | Step 7 needs a key | 4 | switchback.example/docs/node |
| Adoption | Targeting rules, SDKs in 9 languages | Read guides | 4 | 8 | Targeting guide has a broken sample on line 12 | 3 | switchback.example/docs/targeting |
| Expansion | Team plan with SSO | Not walked | n/a | n/a | Behind login | not walked | n/a |
| Advocacy | Community Discord, one case study | Read | 2 | 3 | None | 2 | switchback.example/customers |

Quickstart timing: clock started at the first docs page and stopped at step 6 (blocker: dashboard key). Six minutes is a floor, not a result.

## 4. Pricing at three volumes

| Usage point | Basis (research entry) | Competitor monthly cost | Arithmetic | Our monthly cost | Break-even |
|---|---|---|---|---|---|
| 140,000 evaluations | One tenth of median, Backend survey Oct 2026 | $0 | Free tier covers 1,000,000 | $29 | Competitor cheaper |
| 1,400,000 | Median, Backend survey Oct 2026 | $39 | Team tier $39 includes 2,000,000 | $29 | We are cheaper |
| 14,000,000 | Ten times median | $39 + 6 x $15 = $129 | 12,000,000 over, $15 per million | $99 | We are cheaper |

Excluded: annual discount, support plans, Switchback's enterprise tier ("contact us", unpriced). Our price is from lumenflag.example/pricing read on 27 Nov.

## 5. Community and ecosystem

| Channel | Size | Last 20 threads unanswered | Median first reply | Maintainer activity, 30 days | Source |
|---|---|---|---|---|---|
| Discord | 3,100 members (shown) | 9 | 14 hours (11 visible replies) | 22 commits, 3 releases | switchback.example/community |
| GitHub issues | 214 open | 6 of 20 | 2 days | 3 releases | github.example/switchback/sdk |

SDKs: 9 languages, 7 released in the last 60 days. Review sites: 4.5 across 38 reviews; the three repeated points in the last 20 reviews are "easy setup", "dashboard slow with 500+ flags" and "support replies take days".

## 6. Against our positioning

| Our claim (quoted) | Source in context | Competitor evidence | Verdict | Research entry |
|---|---|---|---|---|
| "No network call on the request path" | Differentiator 1 | Docs describe a streaming connection with a 200 ms fallback (switchback.example/docs/architecture) | supported | |
| "Set up in 5 minutes" | Messaging pillar 2 | Their quickstart reaches a flag in 6 minutes to step 6 | weakened | |
| "Teams leave Switchback for latency" | Lost-deal claim | Docs show the fallback; no latency figures published | untested | RE-118 |

Where Switchback is stronger: first value for a developer who does not need local evaluation, and breadth of SDKs (9 languages against our 5), for backend-developers working outside Node and Go.

## 7. Implications

| # | Implication | Claim or page affected | Owner | Skill | Output | Due |
|---|---|---|---|---|---|---|
| 1 | Replace "5 minutes" with the measured figure from our own quickstart | Pillar 2, homepage hero | Marta Okafor | messaging-doc | Revised pillar | 4 Dec 2026 |
| 2 | Add a cost table at 140,000, 1.4 million, 14 million evaluations | lumenflag.example/vs/switchback | Marta Okafor | competitors | Updated comparison | 9 Dec 2026 |
| 3 | Walk our own quickstart and publish the time | Docs quickstart | Dev Patel, docs | journey-audit | Journey audit | 2 Dec 2026 |

The Advocacy stage has no owner: the DevRel role is open, so it is a note.

## 8. Coverage

| Surface | Read | Date | Not covered |
|---|---|---|---|
| Homepage, pricing, docs, changelog, status | Yes | 27 Nov | |
| Dashboard and upgrade flow | No | | Needs an account |
| Traffic, keywords, backlinks | No | | Needs Treg |

## Open decisions

1. D1 | yes_no | Accept the Switchback teardown and create its 3 follow-up tasks? Recommend: yes, because finding 1 undercuts a live claim.
2. Does the workspace want an account created on Switchback to walk Expansion? Recommend: no; the account would carry the team's email, and Expansion can be read from the pricing page.
