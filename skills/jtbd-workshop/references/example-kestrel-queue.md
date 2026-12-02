# Example: JTBD workshop for Kestrel Queue

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Kestrel Queue is an invented company that sells a managed background-job queue for backend teams.

## Title block

# JTBD workshop: backend-engineer

Mode: synthesise · 2025-05-14 · Participants: 4 customers (backend engineers), 3 team (product, support, devrel) · Facilitator: Tomas Vell · Quiver: artifacts/jtbd-0031

## 1. Question and starting evidence

Question: "What are backend engineers hiring a managed job queue to do?"

| Starting job | Source | Independent sources | Quote |
|---|---|---|---|
| Stop losing jobs when a worker restarts | Entry "Call 2025-02-03" | 3 | "A deploy ate 200 emails and nobody noticed for a day." (backend engineer) |
| See which jobs are stuck | Entry "Support thread 8812" | 2 | "I just want a list of what is waiting and why." (staff engineer) |

## 2. Participants

| Role | Customer or team | Used in last 90 days | Round |
|---|---|---|---|
| backend engineer | customer | yes | 1 |
| backend engineer | customer | yes | 1 |
| platform engineer | customer | yes | 1 |
| backend engineer | customer | no (stopped in March) | 1 |
| product manager | team | n/a | 2 |
| support lead | team | n/a | 2 |
| devrel engineer | team | n/a | 2 |

## 3. Agenda

| Minutes | Step | Output | Cut at 60 minutes |
|---|---|---|---|
| 10 | Frame | question | no |
| 10 | Silent writing | notes | no |
| 15 | Share and cluster | clusters | no |
| 20 | Job statements | statements | no |
| 15 | Forces | maps for top job | one job only |
| 10 | Vote | dots | skip satisfaction |
| 10 | Close | follow-ups | no |

## 4. Facilitation notes

- Customers write first and sit in round 1; the team writes in round 2 so it does not steer.
- One idea per note; no product names on notes.
- If one person talks for more than two minutes, ask them to write the point on a note.
- Photograph each cluster, then Imani Park transcribes the same day.

## 5. Materials

- Notes in two colours, dots, wall space, printed starting wall, timer.

## 6. Jobs

| Job statement | Frequency | Importance | Status | Evidence |
|---|---|---|---|---|
| When a deploy restarts workers, I want queued jobs to survive, so I can ship without checking mail logs. | 4 of 4 customers | 41% | supported | 3 entries |
| When a job hangs, I want to see why and retry it, so I can fix it without a redeploy. | 3 of 4 | 33% | supported | 2 entries |
| When traffic spikes, I want workers to scale on queue depth, so I can stop tuning autoscaling. | 1 of 4, 3 of 3 team | 8% | team belief | none |

## 7. Forces

| Job | Push | Pull | Anxiety | Habit |
|---|---|---|---|---|
| Jobs survive restarts | "ate 200 emails" | durable storage | vendor lock-in | cron plus a database table |
| See why a job hangs | "no list of waiting jobs" | dashboard with reasons | latency of the service | grep in worker logs |

## 8. Proposed context updates

| Field | Proposed value | Evidence | Why it clears the threshold |
|---|---|---|---|
| coreProblem | Teams lose queued jobs on deploys and cannot see why jobs hang; they patch it with cron plus a database table. | workshop, entries 0210, 0233, 0251 | two independent sources per job |

The autoscaling job is a team belief and is not proposed.

## 9. Follow-ups

| Follow-up | Why | Owner | Task link |
|---|---|---|---|
| Ask five engineers whether they tune autoscaling | validate the team belief | Tomas Vell | tasks/771 |

## Open decisions

1. Propose the `coreProblem` change? Recommend: yes, because both jobs have two or more independent sources.
