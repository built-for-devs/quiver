# Example: SMS program for Dunmore

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Dunmore is an invented company: preview deployments for web apps, with a 14-day trial and a self-serve paid plan. US developers only. All numbers are invented.

## Title block

# SMS program: Dunmore trial activation

Audience: frontend-developer · US · SMS · platform: Twilio Messaging with a sender registered as a 10DLC campaign · goal: activation · 2026-11-24 · Owner: Ayo Bankole (lifecycle) · Quiver: artifact `SMS program: Dunmore trial activation 2026-11-24`

## 1. Compliance check

| Region | Requirement | Status | Evidence | Blocker |
|---|---|---|---|---|
| US | Express written consent with disclosure at opt-in | Not met | The signup form has no SMS checkbox (walked by the person, 2026-11-23) | Yes |
| US | A2P 10DLC brand and campaign registration | Unknown | Registration status page not shared; ask for a screenshot of the campaign status | Yes |
| US | Quiet hours | Met | Platform setting 8:00 to 21:00 recipient local time | No |
| US | STOP and HELP handling | Met | Platform default keywords on | No |
| EU, UK | Consent under GDPR and ePrivacy | Not applicable | EU and UK numbers are suppressed at signup | No |

Two blockers stop any send: an opt-in checkbox with the disclosure from `compliance.md`, and a confirmed campaign registration. The privacy policy also needs the SMS paragraph.

## 2. Strategy

| Rank | Flow | Why this rank | Consent needed | Skipped options |
|---|---|---|---|---|
| 1 | Stalled first deploy | Activation is the goal; the first deploy is the step people stall on | Marketing, opt-in at signup | None |
| 2 | Trial ending | Converts people who deployed | Marketing | None |
| 3 | Welcome and opt-in confirmation | Required by the opt-in | Marketing | None |
| Skipped | Promotional sends | The product has no seasonal offers and the list is small | n/a | Revisit when `learnings` shows a tested offer |
| Skipped | Deploy-failure alerts | Transactional and separate consent; better in the product and email | n/a | Written up as a task for the product team |

## 3. Sequence designs

**Welcome.** Trigger: SMS checkbox confirmed at signup.

| Send | Delay | Condition | Copy | Characters | Encoding | Segments | CTA and link |
|---|---|---|---|---|---|---|---|
| 1 | Immediate | Opted in | Dunmore: You're signed up for deploy tips, about 2 texts a month. Msg&data rates may apply. Reply STOP to opt out, HELP for help. | 129 | GSM-7 | 1 | None; confirmation only |

**Stalled first deploy.** Trigger: 24 hours after signup with no deploy event.

| Send | Delay | Condition | Copy | Characters | Encoding | Segments | CTA and link |
|---|---|---|---|---|---|---|---|
| 1 | 24 hours | No `deploy_created` event | Dunmore: Your first preview deploy takes about 5 minutes. Quickstart: dmr.example/q Reply STOP to opt out. | 106 | GSM-7 | 1 | Quickstart; link adds `utm_source=sms&utm_medium=sms&utm_campaign=stalled-deploy` |

**Trial ending.** Trigger: day 12 of the trial.

| Send | Delay | Condition | Copy | Characters | Encoding | Segments | CTA and link |
|---|---|---|---|---|---|---|---|
| 1 | Day 12 | Deployed at least once; no plan chosen | Dunmore: Your trial ends in 2 days. Pick a plan to keep your preview deploys: dmr.example/plan Reply STOP to opt out. | 117 | GSM-7 | 1 | Plan page; `utm_campaign=trial-ending` |

## 4. Platform recommendation

Stay on Twilio, the current platform: the list is small and the triggers come from product events the engineering team already emits.

| Platform | Fits because | Misses because |
|---|---|---|
| Twilio | Product events already reach it by webhook | No built-in flow builder; flows live in code |
| Klaviyo | Visual flows | Built for ecommerce events; the deploy event needs a custom integration |

No adapter for Twilio: Ayo loads the three messages and the delay rules by hand.

## 5. Measurement plan

| Metric | Baseline | Healthy range from `SKILL.md` | Stop threshold |
|---|---|---|---|
| Opt-in rate | Not read: no analytics adapter data on the checkbox | 5 to 25% of email subscribers | Below 5% after 500 signups |
| Opt-out rate per send | Not read | Below 2% | 2% on any send |
| Deploy within 3 days of the stalled-deploy text | Not read | n/a | No lift against recipients who did not opt in |

| Test | Variable | Primary metric | Sample note |
|---|---|---|---|
| Quickstart link versus template gallery link | CTA destination | Deploy within 3 days | Needs 400 recipients per arm |

## 6. Compliance footer

- Opt-in disclosure: "By checking this box you agree to receive deploy tips from Dunmore by text, about 2 a month. Msg&data rates may apply. Reply STOP to cancel, HELP for help. Terms and Privacy at dunmore.example/legal."
- STOP reply: "Dunmore: You're unsubscribed and will get no more texts."
- HELP reply: "Dunmore: Deploy tips. Help: support@dunmore.example. Reply STOP to opt out."

## Open decisions

1. Add the SMS checkbox to signup step 2 or to the first-run checklist. Recommend: step 2, because the checkbox must sit beside the phone number it covers.
2. Skip MMS. Recommend: skip; screenshots add 3 to 5 times the cost per send and the flows need none.
