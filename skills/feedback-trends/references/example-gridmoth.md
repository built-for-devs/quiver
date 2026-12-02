# Example: Feedback trends report for Gridmoth

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Gridmoth is an invented time-series database for infrastructure metrics. It sells to platform engineers and to data engineers. The figures below are invented.

## Title block

# Feedback trends: all audiences

Period 30 Oct to 27 Nov 2026 · Previous 2 Oct to 29 Oct · 61 records, 48 distinct voices, 7 themes · Written 27 Nov 2026 · Quiver: quiver.example/artifacts/ft-0058

## 1. Themes at a glance

Query timeouts on long ranges has the highest weight (25.0) and is rising from 5 voices to 11. Dashboard import is the largest mover down, from 8 voices to 3, after v4.2 shipped on 12 Nov.

| Rank | Theme | Owner | Stage | Records | Voices | Previous voices | Movement | Blocks | Weight |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Query timeouts on long ranges | Dario Pace, query engine | Adoption | 8 | 11 | 5 | rising: 5 to 11 | 5 | 25.0 |
| 2 | First write fails with auth error in the quickstart | Jonas Weber, docs | First Value | 5 | 7 | 6 | steady | 3 | 16.0 |
| 3 | Retention policy is hard to change | Hye-won Lim, storage | Expansion | 6 | 8 | 7 | steady | 1 | 15.0 |
| 4 | Grafana plugin loses variables on upgrade | Sade Ogun, integrations | Adoption | 4 | 5 | 0 | new: 0 to 5 | 0 | 7.0 |
| 5 | Dashboard import | Sade Ogun, integrations | Onboarding Setup | 3 | 3 | 8 | falling: 8 to 3 | 0 | 4.0 |

Weight = voices x mean severity (blocks 3, slows 2, annoys 1). Two further themes with 2 voices each are in the movement table.

## 2. Top themes in detail

**1. Query timeouts on long ranges** (rank 1, owner Dario Pace)
- Problem: queries over 30 days or more of 1-second data time out at the 30-second limit.
- Voices: 11, of whom 5 block, 4 slow, 2 annoy; company bands 11 to 50 (6), 51 to 200 (5); 6 new this period.
- Status: 8 records; 3 routed (ENG-912, ENG-930, ENG-941), 0 shipped.
- Quote: "A 90-day chart is our weekly review and it never loads." (record RE-701, anonymous)
- Question for the owner: Four of the 5 blocking voices query raw data and 1 queries rollups. Does the same fix cover both?

**2. First write fails with auth error in the quickstart** (rank 2, owner Jonas Weber)
- Problem: the quickstart's token example uses a scope that the default token lacks.
- Voices: 7; 3 block, 3 slow, 1 annoy; 1 new.
- Status: 5 records; 1 docs task (TASK-340, open), 0 tickets.
- Quote: "I copied the example and got a 403. I closed the tab." (RE-690, anonymous)
- Question for the owner: Is the docs example wrong, or is the default token scope?

**3. Retention policy is hard to change** (rank 3, owner Hye-won Lim)
- Problem: changing retention on an existing table needs a table rebuild.
- Voices: 8; 1 blocks, 5 slow, 2 annoy; bands 11 to 50 (5), 201 to 1000 (3); 1 new.
- Status: 6 records; 1 routed (ENG-877), 0 shipped.
- Quote: "We wanted 13 months and had 6. Rebuilding meant two days." (RE-655, anonymous)
- Question for the owner: Three of the 8 voices are in the 201 to 1000 band and none of the 1 to 10 band. Is this an Expansion problem only?

## 3. By audience

| Audience | Voices | Top theme 1 | Top theme 2 | Top theme 3 | Differs from all-audience ranking |
|---|---|---|---|---|---|
| platform-engineers | 29 | Query timeouts | Retention policy | Grafana plugin | Grafana plugin is rank 4 overall |
| data-engineers | 19 | Query timeouts | Quickstart auth error | Dashboard import | Quickstart auth error is rank 2 overall; dashboard import is rank 5 |

## 4. Movement

| Theme | Label | Voices (previous to this period) | Why it moved (from records) |
|---|---|---|---|
| Query timeouts on long ranges | rising | 5 to 11 | 6 new voices from RE-701, RE-704, RE-709, RE-712, RE-718, RE-722 |
| Grafana plugin loses variables on upgrade | new | 0 to 5 | Plugin v3.1 released 4 Nov; 5 records after that date |
| Dashboard import | falling | 8 to 3 | v4.2 shipped 12 Nov; 3 voices after that date, all on older versions |

## 5. Loop health

| Measure | Count | Base | Note |
|---|---|---|---|
| Qualifying records | 19 | 61 | Two or more voices, a blocker, or a hypothesis match |
| Routed | 14 | 19 | |
| Shipped | 4 | 14 | |
| Replied | 2 | 4 | Two replies awaiting decisions |

Oldest unrouted qualifying record: RE-598, "Timestamps shown in server time", first seen 9 Oct, quiver.example/research/RE-598.

## 6. Hypotheses

| Hypothesis (quoted) | Supporting themes | Contradicting themes | Voices |
|---|---|---|---|
| "Teams outgrow us when queries exceed 30 days" | Query timeouts on long ranges | none | 11 |

## 7. Coverage

| Item | Count | Note |
|---|---|---|
| Records read | 61 | |
| Unthemed records | 9 | Singletons |
| Records with no severity | 4 | Praise records, excluded from weight |
| Sources with no records | 1 | Support tickets; no support adapter connected, `support-insights` would add them |
