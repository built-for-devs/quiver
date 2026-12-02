# Method detail

Loaded by `competitor-teardown` when a step needs the surface list, the walk, the pricing model or the scoring detail.

## Surfaces

Capture each with URL and capture date. Mark a surface "absent" when it does not exist, which is a finding.

| Surface | What to record |
|---|---|
| Homepage | Headline, subhead, who it names as the audience, the primary call to action, proof shown (logos, numbers, quotes) with each one's source |
| Pricing | Units, tiers, limits, free allowance, overage, annual discount, what is "contact us" |
| Docs quickstart | Steps, languages offered, prerequisites, count of commands, time to first working output |
| API reference | Format (OpenAPI, hand-written), examples per endpoint, error documentation, versioning policy |
| SDKs and repos | Languages, last release date, open issue count, last commit date, licence |
| Changelog | Entry count in the last 90 days, whether breaking changes are flagged |
| Status page | Incidents in the last 90 days, whether post-mortems are published |
| Community | Channel, size where public, unanswered share of the last 20 threads, maintainer presence |
| Reviews | Review-site ratings with count, and the three most repeated points in the last 20 written reviews, quoted |
| Security and compliance | Certifications listed, data-residency options, where the claims are made |

## Walk script

For each of the seven stages, record: **what the competitor offers**, **what the developer must do**, **steps**, **minutes**, **blockers** and **evidence** (URL, screenshot).

| Stage | What to walk |
|---|---|
| Discovery | What a developer finds from the search or community question the audience entry describes; the first result; whether the competitor appears in AI answers when `aiVisibility` exists |
| First Impression | Homepage to pricing to docs, in three clicks; what a developer learns in 30 seconds |
| Onboarding Setup | Account creation (public description only unless an account is held), key creation, install, config |
| First Value | The quickstart end to end: time, commands, whether the sample runs as written |
| Adoption | Second and third features: guides, examples, SDK coverage, the first production concern (retries, auth, limits) |
| Expansion | Upgrade path, team features, SSO, limits at the next tier, price at 10x usage |
| Advocacy | Community presence, referral or showcase programs, public customer stories, contributor activity |

A stage that needs an account the workspace does not hold is "not walked" and carries only what public pages state, labelled "claimed, not verified".

## Timing a quickstart

Start the clock when the first docs page loads. Stop at the first working output the quickstart promises. Count each command run and each page visited. If a step needs a login, stop and record the step number and what it asked for. Report "9 steps, 11 minutes to the blocker at step 6 (account required)" and never extrapolate past it.

## Pricing model

1. Take three usage points from the audience entry and research: the median, ten times the median and one tenth of it. Name the research entry that supports each.
2. For each, compute the monthly cost on the competitor's published tiers, with the arithmetic shown.
3. Compute the same for the workspace's published price from the workspace's own pricing page (read it with the browser adapter; do not take it from memory).
4. Show the break-even usage where the cheaper option changes, when there is one.
5. List everything excluded: unpublished overage, support plans, annual discounts.

Worked example. Competitor Pro tier: $49 per month including 5,000,000 events, then $12 per additional million. At 2,100,000 events: $49. At 21,000,000 events: $49 + 16 x $12 = $241. At 210,000 events: Free tier (500,000 included): $0. The workspace's flat price at 40 endpoints: $79. Break-even against the workspace: the competitor is cheaper below roughly 7,500,000 events for a team with 40 endpoints. State the assumption of 40 endpoints and cite where it comes from.

## Competitor score per stage

| Score | What it means |
|---|---|
| 0 | The stage is absent or fails: no way to do it, or a blocker with no way round |
| 2 | Possible but a developer needs outside help: gaps in docs, broken samples, unexplained errors |
| 4 | Works as documented with minor friction: one unclear step, one slow step |
| 5 | A new developer from the audience completes it unaided and quickly, and the evidence shows it |

A score needs the evidence column. A score from a claim alone is capped at 3 and marked "claimed".

## Comparing to the workspace

- Quote the competitor's wording and the workspace's claim from context side by side.
- Where the workspace has a `journey-audit`, take its stage scores as they are. Where it has none, do not guess.
- Classify each stage: competitor stronger, workspace stronger, even, or not enough evidence.
- Lost-deal claims from research (`win-loss`) are listed with the research entry id and marked confirmed, contradicted or untested.

## What Treg adds

When the Treg connector is connected: monthly traffic estimate for the domain, top organic keywords with volume, and top referring domains. Report each with the provider's capture date and label it an estimate. Without Treg, the report's coverage table says "not covered: traffic, keywords, backlinks (needs Treg)".
