> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Credits program plan for Mossgate

Mossgate is an invented company: an observability pipeline that routes logs and metrics between services. The plan covers a startup track and an open-source track.

## Title block

# Credits program: Mossgate Open Pipeline

Audience: sre-and-platform · 2026-11-27 · Owner: Helen Adeyemi (growth) · Quiver: art_cred_0127

## 1. Tracks and goals

| Track | Who | Goal | Success looks like | Asked in return | Owner |
|---|---|---|---|---|---|
| Startups | Seed to Series A companies with a production service and no observability contract | A first production pipeline | Running in production and moving to a paid plan at expiry | A 20-minute call at 30 days | Helen |
| Open source | Maintainers of public projects that emit logs or metrics | A reference project | Docs in the project that mention Mossgate | A docs mention, if the maintainers agree | Ivo Marchetti (engineering) |

Dropped: students. Research entries show the audience is working engineers, and the team cannot name what success looks like for a student grant.

## 2. Cost and cap

| Track | Grant size | Cost per credit | Approvals the team can review | Maximum exposure | Expected cost |
|---|---|---|---|---|---|
| Startups | 6,000 credits | 0.003 (finance export) | 30 | 540 | To be set |
| Open source | 2,000 credits | 0.003 | 40 | 240 | To be set |

Total maximum exposure 780 against a budget of 1,000. Formula: grant size x cost per credit x approvals. Expected cost needs a utilization figure; none exists for a first program.

## 3. Eligibility

| Track | Criterion | How verified | Source | Judgment call by |
|---|---|---|---|---|
| Startups | Under 5 years old, funding under the limit Helen sets | Company profile or funding announcement | Public web | Helen |
| Startups | No paid Mossgate spend above the threshold | Billing record | Internal | Helen |
| Open source | OSI-approved license | LICENSE file | Public repository | Ivo |
| Open source | Commits within the activity window Ivo sets | Repository activity | Public repository | Ivo |
| Open source | Not the commercial product of a funded company | Repository owner and README | Public repository | Ivo |
| Both | One grant per person or organization | Email domain and organization name | Reviewer | Helen |

## 4. Grants

| Track | Size | Covers | Duration | At expiry |
|---|---|---|---|---|
| Startups | 6,000 | Pipeline processing and storage | 6 months | Plan fit message, then restore path |
| Open source | 2,000 | Pipeline processing | 12 months | Renewal by reapplying |

| Moment | What the participant sees | What the team does | Carried out by |
|---|---|---|---|
| 30 days before | Usage summary and plan costs | Draft sent on a yes | lifecycle-email |
| 7 days before | The plan that fits their volume | Same | lifecycle-email |
| Expiry | What stops and what stays | Same | lifecycle-email |
| After expiry | One question: what blocked you? | Answer saved as research | research-ingest |

Credits do not cover support plans or data egress to third parties.

## 5. Application flow

| Step | What happens | Owner | Response time | Message |
|---|---|---|---|---|
| Apply | Form: company or project, link, use case, expected volume | Applicant | None | None |
| Check | Reviewer verifies against section 3 | Helen or Ivo | 5 working days | None |
| Decide | Approved, declined or more information | Reviewer | Same | Three messages in the artifact |
| Fulfil | Billing admin applies credits | Gareth Lund (finance ops) | 2 working days | Approved message |

Declined message: "Your project does not meet the activity requirement (no commits in the window). If that changes, reapply."

## 6. Competitor programs

| Competitor | Tracks | Grant | Criteria | Source | Read on |
|---|---|---|---|---|---|
| LogLoom | Startups | Not published | Accelerator members | Pricing page | 2026-11-20 |
| Tallyline | Startups, open source | Not readable | Not readable | Program page blocked | 2026-11-20 |

## 7. Promotion

Page outline: who it is for, what is covered, how to apply, what happens at expiry, terms link.

| Audience | Channel or partner | Message | Carried out by | Decision |
|---|---|---|---|---|
| Startups | Site and community | "Run your production pipeline on Mossgate for 6 months." | content-publish | D2 |
| Open source | A foundation's project list | Offer to maintainers with the eligibility list | decisions, email | D3 |

## 8. Abuse and risk

| Risk | How it shows up | Check | Owner | Response |
|---|---|---|---|---|
| Duplicate accounts | Same domain, several grants | Domain match at review | Helen | Decline the second application |
| Credits used by a customer who would have paid | Existing paid account applies | Billing lookup | Helen | Decline, offer a plan |
| Resale or mining | Volume with no matching service | Usage review at 30 days | Gareth | Revoke per terms |
| Terms, tax | Prizes and credits as income | Counsel | Helen | Flagged |

## 9. Measures

| Measure | Source | Owner | Read |
|---|---|---|---|
| Applications and approval rate | Form export | Helen | Weekly |
| Reached first pipeline | Product analytics | Ivo | Weekly |
| Credit utilization | Billing export | Gareth | Monthly |
| Moved to paid at expiry | Billing export | Helen | At each expiry |

## Open decisions

1. Do prior paying customers qualify? Recommend: no, with a plan offer instead.
2. What funding ceiling defines a startup? Recommend: Helen sets it before the form is built.
3. Counsel review of terms and tax wording. Recommend: yes, before D2.
