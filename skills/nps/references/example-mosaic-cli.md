# Example: NPS report for Mosaic CLI

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Mosaic CLI is an invented company: a command-line toolkit for scaffolding and deploying service templates. This run synthesizes responses from the October survey.

## Title block

# NPS: Backend developers

Mode: synthesize · Survey period 2026-10-14 to 2026-11-04 · 112 valid responses · NPS 31 · 2026-11-27 · Owner: Rhea Castellano · Quiver: artifact np-0015

## 1. Survey

| Question | Wording | Scale or type | Changed since last run |
|---|---|---|---|
| Score | "How likely are you to recommend Mosaic CLI to a colleague?" | 0 to 10 | no |
| Reason | "What is the main reason for your score?" | open text | no |
| Contact | "May we follow up with you about your answer?" | yes or no | no |

Email sent 2026-10-14 from Rhea Castellano, 71 words, no incentive, opt-out line included.

## 2. Segment and send

| Segment | Recipients | Excluded (surveyed in 90 days) | Excluded (under 30 days) | Excluded (do not contact) | Sender | Send through |
|---|---|---|---|---|---|---|
| backend-developers, active in the last 60 days | 140 | 22 | 9 | 3 | Rhea Castellano | email adapter, sent after decision D1 on 2026-10-13 |

## 3. Score

| Promoters | Passives | Detractors | Valid | Sent | Response rate | NPS | Previous NPS (date) | Change | Within sampling range |
|---|---|---|---|---|---|---|---|---|---|
| 58 | 31 | 23 | 112 | 140 | 80 percent | 31 | 34 (2026-07-09) | -3 | yes; about plus or minus 15 at this size |

The drop from 34 to 31 is inside what 112 responses can show. It is not reported as a decline.

## 4. Segments

| Segment | Valid responses | NPS |
|---|---|---|
| Teams under 20 engineers | 44 | 41 |
| Teams of 20 or more | 68 | 25 |

Segments by language had fewer than 10 responses each and are merged.

## 5. Themes

| Theme | Promoter comments | Passive comments | Detractor comments | Verbatim quote | Group |
|---|---|---|---|---|---|
| scaffold templates save a day | 21 | 6 | 0 | "I get a working service in ten minutes and it deploys the first time." | promoter, small teams |
| slow init on large monorepos | 0 | 7 | 11 | "init takes over a minute in our monorepo and runs on every branch" | detractor, large teams |
| docs for the Python templates | 2 | 5 | 6 | "the Python template docs stop after the hello world" | passive, large teams |

Single mentions: Windows path errors (2), request for a Go template (2), billing page confusion (1).

## 6. Follow-ups

| Respondent | Account | Score | What they said | Owner | Draft |
|---|---|---|---|---|---|
| Ravi (respondent 77) | Fenwick | 4 | init is slow in the monorepo | Rhea Castellano | "Hi Ravi, thanks for the 4 and for the note about init in your monorepo. That is useful to know. Which command is slowest for you: init, build or deploy? Rhea" |

Twenty-one further drafts for detractors who agreed to follow-up are in the saved artifact in the same format. One detractor did not give contact permission and is excluded.

## 7. Context and trend

Earlier scores: 28 (2026-01-15), 34 (2026-07-09), 31 (2026-11-27).

| Field | Proposed addition | Evidence |
|---|---|---|
| learnings | Large-team detractors cite init time and Python template docs; small-team promoters cite time to a deployed service | research entry R-98, themes 1 to 3 |

## Open decisions

1. Send the 22 detractor follow-ups as drafted? Recommend: yes; each is under 80 words and promises nothing.
2. Run the next survey in April with the wording unchanged? Recommend: yes; the 90-day exclusion would otherwise skip 61 people.
