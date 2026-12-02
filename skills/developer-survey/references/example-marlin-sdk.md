# Example: Developer survey for Marlin SDK

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Marlin SDK is an invented company that sells a crash-reporting SDK for mobile apps.

## Title block

# Developer survey: first-run crashes and symbol upload

Audience: mobile-engineer · Mode: synthesise · 2025-09-26 · Owner: Hannah Weiss · 600 recipients · Quiver: artifacts/ds-0021

## 1. Decision and questions

Decision: whether to build automatic symbol upload for the next two SDK releases or improve the manual guide.

| Question | Hypothesis or gap | What would change |
|---|---|---|
| How many users hit an unsymbolicated crash on first run? | H2: symbol upload is the main first-week problem | 30 percent or more: build automatic upload; under 15: improve the guide |
| How do they upload symbols now? | gap: research entries mention scripts, none counts them | the share using CI scripts decides the CI plugin |
| What stopped them finishing setup? | gap | open themes feed the guide |

## 2. Instrument

| # | Question | Type | Options | Required | Why |
|---|---|---|---|---|---|
| 1 | Which platforms do you ship? | multi | iOS, Android, both, other | yes | screener |
| 2 | In the last 3 months, did you set up crash reporting in an app? | single | yes, no | yes | screener |
| 3 | Which tool did you use? | single | Marlin, another, none, other | yes | base |
| 4 | How did you upload debug symbols? | single | by hand, CI script, build plugin, did not, other | yes | method |
| 5 | Did a crash in the first week show unreadable stack traces? | single | yes, no, not sure | yes | H2 |
| 6 | How long did setup take? | single | under 15 min, 15 to 60, 1 to 4 hours, over 4 | yes | friction |
| 7 | What was hardest about setup? | open | | no | gap |

## 3. Sample and distribution

| Item | Detail |
|---|---|
| Population | mobile engineers who installed the SDK in the last 90 days |
| Recipients | 600, from the workspace's product-user list |
| Channel | email through the workspace's email adapter |
| Send date | Tuesday 2025-09-09, 10:00 recipient time |
| Reminder date | Friday 2025-09-12, to non-respondents |
| Close date | 2025-09-19 |
| Expected response rate | 14 percent; last survey drew 16 percent from the same list |
| Responses needed | 80 for a margin of about 11 points |
| Channel bias | installers who open email; engagement above all installers |

## 4. Invitation and reminder

Subject: 4 minutes on crash reporting setup

"Hi, I'm Hannah, a developer advocate at Marlin SDK. You installed our SDK in the last 90 days. We are deciding whether to build automatic symbol upload and want to know how setup went for you. It is seven questions and takes about four minutes. Answers are anonymous; we do not store your email with them. Link: <form link>. Thank you."

Reminder: "A reminder that the survey closes on 19 September. Four minutes, seven questions. Link: <form link>."

## 5. Pilot

| Tester role | Minutes | What confused them | Change |
|---|---|---|---|
| Android engineer (colleague) | 3 | "symbols" versus "mapping files" | added "mapping files" to question 4 |
| iOS engineer (friendly customer) | 4 | none | none |

## 6. Analysis plan

- Base: respondents who pass questions 1 and 2.
- Compare iOS and Android only when each has 30 responses.
- H2 is contradicted if fewer than 15 percent answer yes to question 5.

## 7. Results

Cleaning: 91 started, 4 incomplete, 3 failed the screener; 84 analysed.

| Question | n | Result | Margin | Note |
|---|---|---|---|---|
| 3 Tool used | 84 | Marlin 61%, another 27%, none 12% | 11 points | |
| 4 How symbols were uploaded | 84 | by hand 38%, CI script 29%, build plugin 11%, did not 22% | 11 points | |
| 5 Unreadable traces in week one | 84 | yes 37% (31), no 51%, not sure 12% | 11 points | iOS 62 responses; Android 22, thin, not compared |
| 6 Setup time | 84 | under 15 min 21%, 15 to 60 min 46%, 1 to 4 hours 27%, over 4 hours 6% | 11 points | |

## 8. Open answers

Question 7 drew 58 answers (69% of respondents).

| Theme | Authors | Share of respondents | Quotes |
|---|---|---|---|
| Finding the right mapping file | 17 | 20% | "I could not tell which file the build produced." (iOS engineer) |
| Uploading from CI | 11 | 13% | "The token goes in a secret and I got it wrong twice." (Android engineer) |
| Docs order | 6 | 7% | "The upload step comes after the first test crash." (iOS engineer) |

## 9. Hypotheses and follow-ups

| Hypothesis | Signal | Figure |
|---|---|---|
| H2: symbol upload is the main first-week problem | supports | 37% unreadable traces, above the 30 percent line |

No earlier survey asked question 5 the same way, so no comparison. Task created: "Draft the automatic symbol upload spec", owner Hannah Weiss, tasks/1522.

## Open decisions

1. Build automatic symbol upload for the next two SDK releases? Recommend: yes, because 37 percent is above the 30 percent line set before sending.
2. Publish the results as a post? Recommend: yes, through content-draft, with the margin stated.
