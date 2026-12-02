# Example: Dogfooding report for Hollowpath

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Hollowpath is an invented company that sells a CI test-splitting tool.

## Title block

# Dogfooding report: new `hollow init` flow

Persona: backend-engineer new to the tool · 2025-07-07 to 2025-07-11 · Participants: 3 engineers, 1 devrel engineer · Owner: Lucia Marchetti · Quiver: artifacts/df-0009

## 1. Real work

| Person (role) | Real task | Persona used | Where their knowledge differs |
|---|---|---|---|
| backend engineer | split the API repo's 14-minute suite | new user | knows the config schema |
| backend engineer | move the mobile repo off the old runner | new user | knows the timing database |
| platform engineer | roll the tool out to the monorepo | evaluator | knows cache internals |
| devrel engineer | build the tutorial repo | new user | knows the docs |

## 2. Logging rules

- One row per event, written when it happens: date, person, stage, area, what I tried, what happened, what I did instead, severity, minutes lost.
- Do not fix it in the log.
- Log asking a teammate as a workaround.
- Log what works with severity `works`.

## 3. Period and check-in

Monday 2025-07-07 to Friday 2025-07-11. Lucia collects logs from the shared sheet on Friday at 15:00 and runs the report that day.

## 4. Coverage

| Person | Events | Days active | Stages touched | Tracker queried |
|---|---|---|---|---|
| backend engineer A | 11 | 5 | Onboarding Setup, First Value | yes |
| backend engineer B | 7 | 4 | Onboarding Setup, Adoption | yes |
| platform engineer | 9 | 5 | Adoption, Expansion | yes |
| devrel engineer | 14 | 5 | Discovery, Onboarding Setup | yes |

## 5. Findings

| Finding (cause) | Occ. | People | Severity | Stage | Tracker match | Status | Minutes lost |
|---|---|---|---|---|---|---|---|
| `hollow init` writes a config for Jest even when the repo uses Vitest | 4 | A, B, devrel | blocked | Onboarding Setup | none | new | 70 |
| The timing database is created on first run with no message, so the second run is faster and nobody knows why | 3 | A, platform, devrel | annoyed | First Value | issue 311, open 40 days | open | 15 |
| `--shards` accepts 0 and hangs | 2 | B, platform | slowed | Adoption | issue 188, closed 20 days ago | regression candidate | 25 |

## 6. Insider workarounds

| Finding | What the person knew | Where the audience would find it | Gap |
|---|---|---|---|
| Jest config written for a Vitest repo | to edit `hollow.config.json` by hand | nowhere in the docs | the config page lists keys but no runner mapping |

## 7. What works

- `hollow run --dry` showed the shard plan before any CI minutes were spent (platform engineer, Wednesday).

## 8. Hypotheses and follow-ups

| Hypothesis | Signal | Note |
|---|---|---|
| H4: people trust the first split without checking it | contradicts | 3 of 4 ran `--dry` before the real run |

| Task | Finding | Owner | Link |
|---|---|---|---|
| Detect the runner in `hollow init` | Jest config for Vitest | Amir Haddad | tasks/1204 |
| Check issue 188's fix on release 2.3 | regression candidate | Lucia Marchetti | tasks/1205 |

## Open decisions

1. Add the runner mapping to the docs this week, ahead of the code fix? Recommend: yes, because it removes the insider workaround for every new user.
