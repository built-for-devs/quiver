# Example: Onboarding review for Kestrel Queue

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished review, filled to `onboarding-review-template.md`, for an invented company: Kestrel Queue, a hosted job queue for backend teams, with a 14-day free trial.

## Title block

# Onboarding review: first job processed

Audience: backend-devs · 2026-11-19 · Owner: Tobias Nwosu, product · Activation model: free trial · Quiver: artifact "Onboarding review: first job processed 2026-11-19"

## 1. Activation definition

| Item | Value | Source |
|---|---|---|
| Activation model | Free trial, no card | Context, `businessModel` |
| Aha moment | First job enqueued and processed by a worker | Research entry "Trial interviews, 12 calls" |
| Early activation window | 7 days from signup | Chosen by Tobias Nwosu |
| Retention outcome and its window | Processed 10 or more jobs in days 22 to 28 | Chosen by Tobias Nwosu |
| Cohort used | 1,420 signups, 2026-08-01 to 2026-09-15, all with 28 days of follow-up | Analytics |
| Activation rate now and target | 29 percent, target 45 percent | Analytics; supplied by the person |

Status: candidate hypothesis. Of signups that processed a job in 7 days, 52 percent hit the retention outcome, against 6 percent of the rest. This does not show that forcing the action causes retention; a test of the redesign does.

## 2. Current state

| Step | Screen or event | Users reaching it (%) | Drop from previous step (points) | Source |
|---|---|---|---|---|
| 1 | Signup complete | 100 | 0 | Analytics |
| 2 | Project created | 71 | 29 | Analytics |
| 3 | API key copied | 58 | 13 | Analytics |
| 4 | First job enqueued | 33 | 25 | Analytics |
| 5 | First job processed | 29 | 4 | Analytics |

First 30 seconds: guided setup, a three-field project form. Risk: it adds friction before any value.

## 3. Findings

| # | Finding | Impact | Recommendation | Priority | Evidence |
|---|---|---|---|---|---|
| 1 | The user must write a worker before seeing a job run | 25 points lost between key copied and first job enqueued | Offer a one-click sample worker and a test job | High | Funnel, step 3 to 4; quote 7 |
| 2 | Project form asks for region, plan and team size | 29 points lost at step 2 | Ask for a name only; default the region | High | Funnel, step 1 to 2 |
| 3 | The dashboard is blank when no job has run | Users leave without a next action | Empty state with the sample job as the one action | Medium | Screen walk-through |

Minimum path to value: 9 steps now, 4 after removing region, plan and team size and adding the sample worker.

## 4. Flow design

Activation goal: a first job processed within 10 minutes of signup.

| Step | What the user does | Component (from the toolkit) | Single next action | Skippable |
|---|---|---|---|---|
| 1 | Names the project | Initial screens | "Name your project" | No |
| 2 | Runs the sample worker | Data inputs | "Run a test job" | No |
| 3 | Sees the job processed | Initial screens | "Add your own worker" | Yes |

Checklist (four items, ordered by value): run a test job, connect a worker, process a real job, invite a teammate.

Empty state, jobs page: "No jobs yet. Run a test job to see how a queue behaves." Primary action: Run a test job.

| Trigger | Timing | Purpose | Handed to |
|---|---|---|---|
| Welcome | Immediate | Point to the test job | `lifecycle-email` |
| Test job not run | 24 hours | Offer the sample worker | `lifecycle-email` |
| First job processed | Immediate | Celebrate, suggest the real worker | `lifecycle-email` |

## 5. Metrics and experiments

| Metric | Definition | Baseline | Target | Source |
|---|---|---|---|---|
| Activation rate | Signups with a processed job in 7 days | 29 percent | 45 percent | Analytics |
| Time to activation | Median minutes from signup to first processed job | 3 hours | 10 minutes | Analytics |
| Day 28 retention | Processed 10 or more jobs in days 22 to 28 | 19 percent | Report after the test | Analytics |

| Experiment | Hypothesis | Primary metric | Owner |
|---|---|---|---|
| Sample worker | A one-click test job raises activation by removing the worker-writing step | Activation rate | Tobias Nwosu |
| Name-only project form | Fewer fields raise step 2 completion | Step 2 reach | Tobias Nwosu |

Test design: `ab-testing`.

## Open decisions

1. Approve the first-job onboarding design for build and testing? Recommend: yes.
2. Confirm the activation definition on the Q4 cohort before it goes into context? Recommend: yes.
