# Example: Outreach sequence for Driftwood CI

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Driftwood CI is an invented company: a CI cache that stores dependency layers across branches. The segment is engineering managers at companies with an open build-engineer role.

## Title block

# Outreach: Teams hiring a build engineer

Audience: engineering-managers · Sender: Tomás Reyes, co-founder · 62 recipients · 2026-11-27 · Quiver: artifact os-0231

## 1. Segment and trigger

Engineering managers at 50 to 400 person software companies with a public job post for a build or CI engineer. The post signals a build-time problem someone is paying to fix.

| Audience | Trigger | Where the trigger shows up | Recipients | List source |
|---|---|---|---|---|
| engineering-managers | open build-engineer job post | company careers page, job title column | 62 | Tomás Reyes's export, job title and URL columns |

## 2. Message plan

- Problem in their words: "our CI takes forty minutes and nobody owns it" (research entry R-12, manager at a 120-person company).
- Proof: "Bramwell Health cut median CI from 38 to 14 minutes with layer caching" (proofPoints, outbound use confirmed by Tomás Reyes 2026-11-19).
- Ask: 15 minutes to look at where build time goes.

Touch 1 names the trigger and the problem. Touch 2 gives the Bramwell result. Touch 3 answers "we already use a cache". Touch 4 closes the loop with the build-time checklist.

## 3. Sequence

| Field | Touch 1 | Touch 2 |
|---|---|---|
| Touch and day | 1, day 0 | 2, day 3 |
| Subject | build engineer role | 38 to 14 minutes |
| Body | Hi {{first_name}}, saw the {{trigger}} opening at {{company}}. Teams hiring for that role often tell us CI takes forty minutes and nobody owns it. Driftwood CI caches dependency layers across branches. Would 15 minutes on where your build time goes be useful? | Hi {{first_name}}, one result: Bramwell Health cut median CI from 38 to 14 minutes after moving dependency layers to a shared cache. Their lead said the caching change took an afternoon. Want to look at your build log together for 15 minutes? |
| Signature and opt-out | Tomás Reyes, co-founder, Driftwood CI, 14 Quay Street, Cork. Reply "stop" and I will remove you. | same |
| Purpose of the touch | state trigger and problem | give the proof |

Touches 3 and 4 follow in the saved artifact in the same format. Touch 3 (day 7, subject "already have a cache?") answers the objection from R-19: existing caches key on branch, so every branch rebuilds. Touch 4 (day 14, subject "close the loop") offers the build-time checklist and says no reply is needed.

## 4. Variables and sources

| Field | Data source | Fallback |
|---|---|---|
| `{{first_name}}` | export, first name column | "Hi," |
| `{{company}}` | export, company column | drop the clause |
| `{{trigger}}` | export, job title column | "build-engineer" |

No line refers to the contact's own posts or tools; the export has no column for either.

## 5. Reply handling

| Reply type | Response | Next action |
|---|---|---|
| Interested | "Thanks. Tuesday 10:00 or Wednesday 15:00 your time?" | Tomás books it and logs it |
| Wrong person | "Thanks. Who owns CI at {{company}}?" | log the name |
| Not this quarter | "Understood. May I check back in March?" | log March |
| Stop | "Removed. You will not hear from us again." | remove from all lists |

## 6. Measure and stop rule

Positive replies over delivered, with unsubscribes beside it. Judge after all 62 recipients finish touch 4; at this size the result is a direction, not a rate. If positive replies are under 3, change the problem or the proof, not the wording. Results go to `log_performance`.

## Open decisions

1. Eleven recipients are in the EU. Which legal basis does the workspace use for them? Recommend: Tomás Reyes confirms with counsel before sending; hold those eleven.
2. Touch 2 uses the Bramwell name. Recommend: yes, outbound use is confirmed in `proofPoints`.
