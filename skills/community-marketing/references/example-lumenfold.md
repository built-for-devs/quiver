# Example: Community health audit for Lumenfold

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Lumenfold is an invented company: a command-line tool that generates design tokens for front-end teams. Its Slack community is nine months old.

## Title block

# Community health audit: Lumenfold Slack

Audience: front-end-leads · 2026-11-27 · Owner: Priya Anand · Data window: 8 weeks to 2026-11-20 · Source: Slack export · Quiver: artifact link

## 1. Snapshot

| Metric | Current | Benchmark | Status |
|---|---|---|---|
| DAU to MAU | 9% | above 20% | failing |
| New member post rate in 7 days | 11% | not set | watch |
| Thread reply rate | 54% | not set | watch |
| Lurker ratio | 72% | not set | failing |
| Posts not written by staff | 31% | not set | failing |

## 2. Warning signs

| Warning sign | Present | Evidence | Where seen |
|---|---|---|---|
| Most posts from staff | yes | 69% of posts in 8 weeks | #general |
| Questions unanswered over 24 hours | yes | 14 of 38 questions | #help |
| Same five people produce 80% or more of engagement | yes | five accounts, 83% of replies | #help |
| New members stop after the intro | yes | 41 of 46 intros had no second post | #introductions |

## 3. Where members drop off

| Stage | Members | Share lost | Likely cause | Evidence |
|---|---|---|---|---|
| Joined | 612 | n/a | n/a | export |
| Introduced themselves | 188 | 69% | no prompt after joining | observed: no welcome message exists |
| Posted once | 188 | 0% | | |
| Posted again | 47 | 75% | intro gets no reply | observed: 41 intros unanswered |
| Active in last 30 days | 29 | 38% | no recurring reason to return | inferred |

## 4. Diagnosis

This is a habit problem after a launch that worked: people join and introduce themselves, then find no reason to come back. The model in use is support-driven, but peers are not answering each other, so the support goal is not met. The community can be saved, because 188 people introduced themselves and five helpers exist. It cannot be saved by announcements. It changes if the first reply to an intro arrives within a day.

## 5. Top three priorities

| Priority | Action | Playbook | Owner | Measure and target |
|---|---|---|---|---|
| 1 | Reply to every intro within 24 hours; start with the 41 unanswered | Growing: new member journey | Priya Anand | intro reply rate 90% |
| 2 | Ask the five helpers to be named "Token Helpers", with a private channel | Ambassador | Priya Anand | all five reply to the ask |
| 3 | Start a weekly "token of the week" thread | Growing: rituals | Dario Fenn | 10 non-staff posts per week |

## 6. Unanswered threads

| Thread | Age | Asker | Draft reply |
|---|---|---|---|
| "Aliases not resolving in v3" | 6 days | member 214 | Which alias file are you reading? Paste the first ten lines and the CLI output of `lumenfold doctor`. |
| "Dark mode tokens duplicate" | 3 days | member 388 | This happens when two themes share a key. Rename one and rerun the build. Does that clear it? |

Each draft posts only through its own decision.

## Open decisions

1. Reply to the 41 unanswered intros with one shared draft or 41 personal ones? Recommend: personal, three lines each, from Priya Anand.
2. Post the two drafts in section 6 as written? Recommend: yes for both.
