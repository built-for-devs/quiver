# Example: Deal deck for Kelpie

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Kelpie is an invented company: a feature-flag service with per-environment flag sets. The prospect is Marlowe Freight, an invented logistics software company.

## Title block

# Deal deck: Marlowe Freight

Audience: platform-engineers · Stage: evaluation · Meeting 2026-12-02, 45 minutes · Owners: Sam Ruiz (ours), Priya Nair (theirs) · Quiver: artifact dd-0087

## 1. What we know about the prospect

| Fact | Source tag | Used on slide |
|---|---|---|
| Two release trains share one staging environment | call 2026-11-20: Priya Nair | 1, 3 |
| A release takes about a week to clear staging | call 2026-11-20: Priya Nair | 2 |
| Legal reviews every vendor that touches production config | told by Sam Ruiz | 5 |
| Deal stage: evaluation; owner Sam Ruiz | crm: stage, owner | title |
| Current tool is an in-house JSON config service | crm: notes 2026-11-21 | 4 |

## 2. The argument

Priya told us two release trains collide on one staging environment. A release takes about a week to clear it, which she called "the reason we ship monthly". Kelpie gives each train its own flag environment, so a release stops waiting on the other. Orchard Bank moved from shared staging to per-train environments; its team is the nearest match we may name. The ask is a two-week trial on the checkout service starting 8 December.

## 3. Slides

| Field | Slide 1 | Slide 2 |
|---|---|---|
| Slide | 1. What we heard | 2. A release waits a week on staging |
| On the slide | "Two trains, one staging." "About a week to clear." "Legal reviews every vendor." | "Release time is staging time." Your figure: about 5 days. |
| Speaker notes | Sam: read their words back and ask what we missed. | Sam: ask which train slips more and why. |
| Proof | none; their words | none; their figure |
| Source | call 2026-11-20 | call 2026-11-20 |

Slides 3 to 8 follow in the saved artifact in the same format: 3. Each train gets its own flag environment (proof: Orchard Bank, name usable in sales; do not say the 60 percent figure, it is restricted to the website). 4. Moving from your config service takes one SDK change per service (source: Kelpie docs, migration page). 5. Where config data lives and who can read it (the trust page; Sam sends the data-flow diagram before the meeting). 6. What can go wrong: flag sprawl, with the cleanup report (hypothesis, "do not say as fact" before the report is checked with product). 7. The trial. 8. Questions.

## 4. The ask

Two-week trial on the checkout service, kickoff 8 December.

| Owner (ours) | Owner (theirs) | Date | What they provide |
|---|---|---|---|
| Sam Ruiz | Priya Nair | 2026-12-08 | read access to the checkout repository, one engineer for two hours |

## 5. Sources and gaps

| Claim or gap | Status | Owner | Task link |
|---|---|---|---|
| Orchard Bank per-train environments | sourced | Sam Ruiz | none |
| Flag cleanup report works at 400 flags | hypothesis | Mina Cho (product) | task kt-212 |
| Marlowe's legal review length | missing | Sam Ruiz | task kt-213 |
| Price | not in this deck | Sam Ruiz | proposal |

## Open decisions

1. Include slide 6 on flag sprawl without a verified cleanup report? Recommend: no; hold it back, and send it once task kt-212 closes; keep the speaker note.
2. Send the trust-page diagram before the meeting or in the meeting? Recommend: before, so legal can start.
