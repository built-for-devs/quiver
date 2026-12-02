# Example: Audience profile for Plumbline

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Plumbline is an invented company: automated secrets rotation for Kubernetes clusters. Sources are records the invented workspace would hold. The job here is a split: the existing `platform-engineers` entry holds two groups.

## Title block

# Audience: Platform security engineers

Slug: platform-security · 2026-05-08 · Owner: Dana Whitcomb (head of marketing) · Job: split from `platform-engineers` · Research entries used: 9 · Quiver: artifacts/142

## 1. What changed

Interviews R-21 to R-29 show that the `platform-engineers` entry holds two groups with different words, different jobs and different deciders. Platform security engineers talk about "blast radius" and "audit evidence" and are measured on findings closed. Platform engineers talk about "toil" and "on-call". The new entry takes the first group and the old entry keeps the second.

| Field | Current | Proposed | Grade |
|---|---|---|---|
| New entry `platform-security` | none | see section 9 | A |
| `platform-engineers.measuredOn` | uptime and deploy frequency, and audit findings | uptime and deploy frequency | A |
| `platform-engineers.words` | includes "blast radius" | removes "blast radius" | B |

The `platform-engineers` entry's other fields stay as they are.

## 2. Evidence base

Nine research entries and eleven quotes, from eight people. Two entries (R-24, R-25) are the same person, counted once. No interview with a compliance officer.

| Source | Type | Person or role | Independent | Supports | Link |
|---|---|---|---|---|---|
| R-21 | research entry | Security engineer, fintech | yes | measured on, words | research/21 |
| R-22 | research entry | Staff platform engineer, health data | yes | trigger, evaluation | research/22 |
| R-24 and R-25 | research entry | Head of platform security, logistics | yes (counted once) | blocker role, anti-persona | research/24 |
| Q-8 | quote | Security engineer, fintech | no (same person as R-21) | words | quotes/8 |

## 3. Profile

| Field | Statement | Grade | Evidence |
|---|---|---|---|
| Role and seniority | Security engineers and platform engineers with a security mandate, mid to staff level | A | R-21, R-22, R-26 |
| Stack | Kubernetes with an external secrets store; rotation done by scripts | A | R-21, R-23, R-27 |
| Company size and team shape | 200 to 2,000 employees; a platform team of 6 to 15 with one or two security members | A | R-22, R-26 |
| How they find tools | Audit findings send them looking; peers on a security Slack confirm | B | R-23 |
| Measured on | Audit findings closed on time and credentials older than policy | A | R-21, R-26 |
| Fears | A rotation job that breaks a production deploy and gets them blamed | A | R-22, R-27 |

## 4. Jobs, triggers and switching

| Trigger | Job they hire the product for | What they leave | What the switch costs | What makes them do it anyway | Evidence |
|---|---|---|---|---|---|
| Audit finding on credentials older than 90 days | Rotate every secret on a schedule with evidence | A script run by hand each quarter | A week of testing per cluster | The finding has a deadline | R-21, R-26 |
| A leaked token in a repository | Rotate fast, prove nothing else was affected | A manual runbook | Learning a new tool during an incident | The runbook failed once | R-23 |

## 5. The words they use

| Phrase | About | Source | Seen in n sources |
|---|---|---|---|
| "blast radius" | the problem | R-21, R-23, R-27 | 3 |
| "audit evidence" | the outcome | R-21, R-26 | 2 |
| "rotation script that nobody owns" | an alternative | R-22 | 1 |

## 6. How they evaluate and buy

| Role | What they do in the evaluation | Can block | Evidence |
|---|---|---|---|
| Security engineer | Reads the threat model and the audit log format | no | R-21 |
| Staff platform engineer | Runs the install on a test cluster and tries to break a deploy | yes | R-22 |
| Head of platform security | Approves vendors with access to secrets stores | yes | R-24 |

## 7. Anti-personas

| Who | Looks like the audience because | Differs on | Objection they raise | Evidence |
|---|---|---|---|---|
| Developers with a managed cloud secrets service and fewer than 20 secrets | Security-minded, use Kubernetes | Rotation is already built in | "The cloud provider does this." | R-28 |

## 8. Not proposed, to validate

| Claim | Why not proposed | Task |
|---|---|---|
| Compliance officers influence the decision | Single mention, second hand | Interview two compliance officers about who signs off on rotation tooling |
| Teams on a managed secrets service never buy | One interview | Ask the sales lead for deals lost to a cloud provider's rotation |

## 9. Proposed context block

```json
{
  "slug": "platform-security",
  "name": "Platform security engineers",
  "who": "Security engineers and platform engineers with a security mandate, mid to staff level, at companies of 200 to 2,000 employees with a platform team of 6 to 15 running Kubernetes and an external secrets store.",
  "measuredOn": "Audit findings closed on time and the count of credentials older than policy.",
  "fears": "A rotation job that breaks a production deploy and lands the blame on them.",
  "words": ["blast radius", "audit evidence", "rotation script that nobody owns"]
}
```

The proposal targets `audiences` with the complete map: the new `platform-security` entry, the revised `platform-engineers` entry (fields above) and the `devrel-leads` entry, copied unchanged.

## Open decisions

1. Propose the `platform-security` audience block to context as drafted? Recommend: yes.
2. Which of the two validation interviews should run first? Recommend: the compliance officers, owner Dana Whitcomb.
