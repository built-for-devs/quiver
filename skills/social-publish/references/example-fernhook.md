# Example: Publish record for Fernhook

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Fernhook is an invented webhook delivery service for backend engineers. This run carried out two answered decisions from a week of drafts. The first succeeded; the second failed a preflight check.

## Title block

# Publish record: linkedin p1

Decision dec_8f3a21 · mode schedule · outcome done · run 2026-12-01 08:12 UTC · Quiver: https://app.quivergtm.dev/decisions/dec_8f3a21

## 1. Approved item

| Field | Value |
|---|---|
| Artifact | art_5b02d7, "Social week: backend-engineers 2026-12-01" |
| Post id | p1 |
| Platform | LinkedIn |
| Mode | schedule |
| Scheduled for | 2026-12-02T09:00:00Z |
| Opening line | "Most webhook failures we see are not the receiver being down." |
| Answered by and when | Dani Reyes, 2026-11-30 17:40 UTC |

## 2. Preflight

| Check | Result | Detail |
|---|---|---|
| Decision status and answer | pass | answered, yes |
| Parameters | pass | all present |
| Adapter | pass | the social adapter (Typefully) supports LinkedIn |
| Text match | pass | post p1 starts with the approved opening line |
| Length | pass | 1,042 of 3,000 characters |
| Links | pass | one link, four UTM parameters |
| Vocabulary | pass | no wordsToAvoid word found |
| Time | pass | 2026-12-02T09:00:00Z is after the run time |

## 3. Result

Result URL passed to `complete_decision`: https://typefully.com/t/Qm7xK2a (scheduled item, LinkedIn, 2 Dec 09:00 UTC).

Distribution record: added to content item cnt_77a1 with channel linkedin.

---

# Publish record: x p2

Decision dec_8f3a22 · mode schedule · outcome failed · run 2026-12-01 08:13 UTC · Quiver: https://app.quivergtm.dev/decisions/dec_8f3a22

## 1. Approved item

| Field | Value |
|---|---|
| Artifact | art_5b02d7 |
| Post id | p2 |
| Platform | X |
| Mode | schedule |
| Scheduled for | 2026-12-02T14:00:00Z |
| Opening line | "Retries hide the bug. Dead-letter queues show it." |
| Answered by and when | Dani Reyes, 2026-11-30 17:41 UTC |

## 2. Preflight

| Check | Result | Detail |
|---|---|---|
| Decision status and answer | pass | answered, yes |
| Parameters | pass | all present |
| Adapter | pass | Typefully supports X |
| Text match | fail | post p2 in the artifact now starts "Retries hide failures." The approved opening line was "Retries hide the bug. Dead-letter queues show it." The artifact was updated at 2026-11-30 21:05 UTC, after the answer. |

Checks after the text match were not run.

## 3. Result

Error passed to `complete_decision`: "Draft changed after approval: artifact art_5b02d7 post p2 no longer starts with the approved opening line".

Distribution record: not added.

## Open decisions

1. Approve the changed text of p2 ("Retries hide failures. Dead-letter queues show them.") for 2 Dec 14:00 UTC? Recommend: yes, after Dani reads it; the change is wording only and the claim is the same.
