> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Beta program for Brineline

Brineline is an invented company: a managed message queue for serverless functions. This beta covers its new "replay" feature, which re-delivers past messages to a handler.

## Title block

# Beta program: Brineline Replay

Audience: backend-engineers · 2026-11-27 · Owner: Mara Ostrow (developer relations) · Quiver: art_beta_0417

## 1. What the beta is for

Replay re-delivers a window of past messages to a handler. The product team has to decide whether replay ships with a per-message cost or as a plan feature, and whether the console or the CLI is the primary surface. The beta answers both.

| Tier | Learning question | Exit signal | Source of the question |
|---|---|---|---|
| Alpha | Can an engineer replay 10,000 messages to a staging handler without reading the docs? | 8 of 10 alpha members finish unaided, or the 2 who fail name the same blocker | Research entry "Incident recovery interviews", hypothesis H3 |
| Beta | Do replay users replay in production, and how often? | A usage pattern across 40 accounts, read through crm-sync | Product lead Ravi Anand's pricing question |
| Launch advocates | Which two outcomes can we state publicly? | Two consented, specific outcomes in writing | Positioning proof gap |

## 2. Tiers

| Tier | Who qualifies | Seats | Seat limit set by | Members get | Members are asked | Leaves when |
|---|---|---|---|---|---|---|
| Alpha | Backend engineers who run queues in production and wrote about an incident in their signup text | 10 | Mara and Ravi can each answer 5 threads a day | Direct channel with the engineers, replay on their account at no charge during the program | Weekly 20-minute call, one recorded screen session | Question answered or no reply to one check-in |
| Beta | Same role, any company size in range, live use case | 40 | One support engineer's capacity | Replay on their account at no charge during the program | One check-in after first replay, one after 3 weeks | Graduation signal or inactivity |
| Launch advocates | Beta members who replayed in production | 4 | Two case studies and two posts | A named mention if they choose | One quote or post, their choice | Proof ships or they decline |

Skipped: a public open beta. The team has no question that 40 accounts cannot answer, and an open beta would split support.

## 3. Selection

Fit first, spread second, signup order only as tiebreak. Fields scored 0 to 2: role and job, stack fit, company shape, intent.

| Segment | Contacts | Source | Fit | Action |
|---|---|---|---|---|
| Wrote an incident or retry problem in signup text | 31 | Waitlist form | High | 10 to alpha, 21 to the beta list |
| Role matches, no intent text | 188 | Waitlist form | Medium | Beta pool, one-question email asking for the project |
| Role is not backend (data, ML, mobile) | 142 | Conference scan import | Low | Stay on waitlist |
| Employed by a named competitor | 3 | Waitlist form | Hold | Hold list, reason recorded, no decline sent |

Empty fields: stack is blank for 214 contacts. The one-question email covers it.

## 4. Records

| Field | Values | Set by | Read by | Mapping status |
|---|---|---|---|---|
| beta_tier | waitlist, alpha, beta, advocate, graduated, declined, left | beta-program on a yes | all steps | mapped to "Beta stage" |
| beta_invited_at | date | invite carry-out | reminders | mapped to "Invited on" |
| beta_last_active | date | crm-sync | graduation | needs a mapping |
| beta_public_ok | yes, no, unasked | person's reply | advocate asks | needs a mapping |

## 5. Invites

| Batch | Tier | Contacts | Selection rule | Draft status | Decision |
|---|---|---|---|---|---|
| A1 | Alpha | 10 | Score 7 or higher, no more than 3 from one stack | Drafted in plan | D2 |
| B1 | Beta | 21 | Score 5 or higher | Drafted in plan | D3 |

Alpha draft: "You wrote that a retry storm took down your billing consumer. We built replay for that case. We have 10 places in a private alpha. You would get replay on your account at no charge during the program. We ask for one 20-minute call a week and one recorded session of you running a replay. Everything you see is confidential. Reply here to join."

## 6. Feedback asks

| Tier | Ask | Channel | Owner | Lands in |
|---|---|---|---|---|
| Alpha | Record yourself replaying 10,000 messages to staging | Shared folder | Mara | Research entry via research-ingest |
| Alpha | What did you expect the replay button to cost? | Weekly call | Ravi | Feedback record via feedback-capture |
| Beta | After your first replay, what did you do next? | In-console prompt | Support engineer Dee Alvarado | Feedback record |

## 7. Graduation and exit

| From | To | Signal | Decided by | Message |
|---|---|---|---|---|
| Alpha | Beta | Question answered and 2 feedback items | Mara | "Your alpha is done, you keep replay" |
| Beta | Advocate | Replayed in production, active, `beta_public_ok` yes | Mara and Ravi | One request for a quote |

Exit: the pricing question is answered, 8 of 10 alpha members finished unaided, two advocates consented in writing. Hand-off to `artemis:launch` with those two outcomes.

Candidates: none read, because `beta_last_active` needs a mapping.

## 8. Terms and risks

Confidentiality: stated in each invite. Data: replay reads the customer's own messages; Brineline stores nothing new. Support: Ravi and Mara, one working day. End of beta: replay stays on for alpha accounts for the period the product team states in D1.

| Risk | Likelihood | What it would look like | Owner | Response |
|---|---|---|---|---|
| Support capacity exceeded | Medium | Threads unanswered past a day | Mara | Pause beta invites |

## Open decisions

1. Do alpha accounts keep free replay after the beta ends? Recommend: no, state the end in the invite.
2. Who maps `beta_last_active` and `beta_public_ok` in the CRM? Recommend: Dee Alvarado.
