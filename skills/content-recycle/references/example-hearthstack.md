# Example: Recycle batch for Hearthstack

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Hearthstack is an invented company: reproducible local development environments defined in one file. Every figure below is invented for this example.

## Title block

# Recycle batch: platform-engineers

27 Nov 2026 · window: published at least 90 days ago · threshold 6 · Owner: Joaquim Reyes · Quiver: artifact/rcy-0881 · 2 redrafts

## 1. Candidates

| Post | Published | Metric | Evergreen | Format gap | Last recycled | Score | Kept |
|---|---|---|---|---|---|---|---|
| Onboarding in an afternoon | 14 Jun 2026 | 6,210 reads (top tenth) | 3 | 2 | never | 10 (4+3+2+1) | yes |
| Why env drift costs more than CI | 2 Mar 2026 | 3,480 reads (top quarter) | 2 | 2 | never | 8 (3+2+2+1) | freshness failed, see section 3 |
| Hearthstack 0.9 release notes | 30 Apr 2026 | 1,950 reads (top half) | 0 | 2 | never | 5 (2+0+2+1) | no |
| The one-file environment | 11 Jul 2026 | 4,120 reads (top quarter) | 3 | 2 | never | 9 (3+3+2+1) | yes |

## 2. Redrafts

### social_thread from "Onboarding in an afternoon" (decision D-4402)

| Field | Value |
|---|---|
| Source | content/hth-0031, https://hearthstack.example/blog/onboarding-in-an-afternoon |
| Format | social_thread |
| What is new | A first post that states the result: a new engineer ran the full stack in 41 minutes in the interview team's trial (R-60). The post buried it in paragraph six |
| Score | 8.7 of 10 |
| Content record | content/hth-0114 |

> 1/ A new engineer on a team we interviewed ran the full stack locally in 41 minutes on day one. The team's old checklist took a day and a half.
>
> 2/ The old checklist had 23 steps. Eleven were "ask in chat". Those eleven were facts that lived in one person's head.
>
> 3/ They moved the facts into one file: services, versions, seed data. The file is the checklist.
>
> 4/ The command that replaced the 23 steps: `hearthstack up`. It reads the file, starts the services and prints which ones failed.
>
> 5/ The write-up has the file they used and what they cut: https://hearthstack.example/blog/onboarding-in-an-afternoon

### doc from "The one-file environment" (decision D-4403)

| Field | Value |
|---|---|
| Source | content/hth-0047, https://hearthstack.example/blog/one-file-environment |
| Format | doc |
| What is new | A numbered procedure for converting a docker-compose file, which the post only described |
| Score | 8.3 of 10 |
| Content record | content/hth-0115 |

> # Convert a docker-compose file to a Hearthstack environment
>
> Prerequisites: Hearthstack 0.12 or higher, a working `docker-compose.yml`.
>
> 1. Run `hearthstack import docker-compose.yml`. Expected: a `hearthstack.toml` file and a list of unmapped keys.
> 2. Open `hearthstack.toml` and resolve each unmapped key listed in the output.
> 3. Run `hearthstack up`. Expected: each service listed as `running`.
>
> Troubleshooting: if a service shows `failed`, run `hearthstack logs <service>`.

## 3. Freshness

| Source post | Claim | Still true | Source of the check | Action |
|---|---|---|---|---|
| Onboarding in an afternoon | 41 minutes on day one | yes | R-60 | keep |
| The one-file environment | `hearthstack import` converts compose files | yes | docs /import, PP-11 | keep |
| Why env drift costs more than CI | "supports Docker Desktop only" | no | docs /runtimes lists Podman | task T-883: refresh the post |

## 4. Skipped

- Hearthstack 0.9 release notes: evergreen score 0; it is about a release.
- Why env drift costs more than CI, as a thread: the post's claim about runtimes is out of date; refresh first (task T-883).
- The one-file environment as a video script: the post has no demonstration to show on screen.

## Open decisions

1. Approve the thread without a named customer? Recommend: yes. R-60 is anonymised and the thread says "a team we interviewed".
2. Skipped: a newsletter block for either post. Reason: the platform-engineers newsletter slot is filled by `artemis:newsletter` from published and approved records, and these are not approved yet.
