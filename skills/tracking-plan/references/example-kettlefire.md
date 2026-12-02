> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Tracking plan for Kettlefire CI

Kettlefire CI is an invented company: a hosted CI service for mid-size engineering teams. The plan covers the web app, the CLI, the API and the docs site.

## Title block

# Tracking plan: Kettlefire CI

Audience: devops-engineers · 2026-11-27 · Owner: Rhea Castellano (product analytics) · Quiver: art_trk_0642

## 1. Questions the data must answer

| Stage | Question | Decision it informs | Owner | Source of the question | Events that answer it |
|---|---|---|---|---|---|
| Discovery | Which sources send visitors who sign up? | Where content and partner effort goes | Marek Olsen (marketing) | Hypothesis H1 | `docs_page_viewed`, `signed_up` |
| First Impression | Do visitors reach the quickstart? | What the home page leads with | Marek | Learning L4 | `quickstart_viewed` |
| Onboarding Setup | What share connect a repository within a day? | Which setup step to fix | Rhea | Research entry "Setup interviews" | `repo_connected` |
| First Value | What share see a green pipeline, and how long does it take? | Onboarding changes | Rhea | Hypothesis H2 | `pipeline_run_succeeded`, `pipeline_run_failed` |
| Adoption | What share of accounts run pipelines in week two? | What the lifecycle sequence teaches | Rhea | Learning L7 | `pipeline_run_succeeded` |
| Expansion | Which accounts add teammates? | Who the team contacts | Jonah Fisk (sales) | Hypothesis H5 | `teammate_invited`, `plan_changed` |
| Advocacy | Who adds a status badge to a public repository? | Who to ask for proof | Marek | Research entry "Badge usage" | `status_badge_added` |

## 2. Milestones

| Stage | Milestone event | Definition | Fires where | Client or server |
|---|---|---|---|---|
| Discovery | `docs_page_viewed` | Any docs page, first one per visitor | docs site | Client |
| First Impression | `quickstart_viewed` | Quickstart page open for 10 seconds | docs site | Client |
| Onboarding Setup | `repo_connected` | A repository linked with webhook confirmed | API | Server |
| First Value | `pipeline_run_succeeded` | First pipeline run that ends green, "is_first_run" true | Runner | Server |
| Adoption | `pipeline_run_succeeded` | 3 or more green runs in days 8 to 14 after signup | Runner | Server |
| Expansion | `teammate_invited` | Invite accepted | API | Server |
| Advocacy | `status_badge_added` | Badge URL requested from a public repository | API | Server |

## 3. Events

| Event | Trigger | Required properties | Optional properties | Surface | Client or server | Status | Owner |
|---|---|---|---|---|---|---|---|
| `signed_up` | Account created | `distinct_id`, `account_id`, `surface`, `source` | `first_utm_campaign` | web | Server | Live | Rhea |
| `repo_connected` | Webhook confirmed | `account_id`, `provider` | `is_private` | api | Server | Missing | Priyanka Das |
| `pipeline_run_succeeded` | Run finishes green | `account_id`, `duration_ms`, `is_first_run` | `runner_type` | api | Server | Needs a change: fires as `build_ok` | Priyanka |
| `pipeline_run_failed` | Run finishes red | `account_id`, `duration_ms` | `failed_step` | api | Server | Missing | Priyanka |
| `teammate_invited` | Invite accepted | `account_id`, `role` | none | web | Server | Live | Rhea |
| `quickstart_viewed` | 10 seconds on the page | `distinct_id`, `surface` | `referrer` | docs | Client | Missing | Marek |

## 4. Properties and identity

| Property | Type | Allowed values | On events |
|---|---|---|---|
| `surface` | enum | web, docs, cli, api | All |
| `provider` | enum | github, gitlab, bitbucket | `repo_connected` |
| `role` | enum | admin, member | `teammate_invited` |
| `duration_ms` | integer | 0 or more | Pipeline events |

Identity: the docs visitor receives an anonymous id; `signed_up` links it to the user id; every product event carries `account_id`. Never stored: emails, tokens, repository names, log lines.

## 5. UTM convention

| Parameter | Rule | Allowed values or format | Example |
|---|---|---|---|
| `utm_source` | Where the link lives | `newsletter`, `x`, `github`, `partner`, `docs` | `newsletter` |
| `utm_medium` | Placement type | `email`, `social`, `referral`, `cpc` | `email` |
| `utm_campaign` | Quiver campaign slug | slugs from `list_campaigns` | `ci-cost-report` |
| `utm_content` | Variant | hyphenated | `header-link` |
| `utm_term` | Paid keyword only | text | empty |

First-touch values saved once on the user; last-touch updated on each tagged visit.

## 6. Dashboards

| Dashboard | Audience | Question | Charts | Events used | Built by |
|---|---|---|---|---|---|
| Activation | Product | Share reaching first green run | Funnel, median time to first value | `signed_up`, `repo_connected`, `pipeline_run_succeeded` | dashboards |
| Sources | Marketing | Which sources produce activated accounts | Activation by `first_utm_source` | Same | dashboards |

## 7. Audit of live events

Period: 28 days. 41 events read, minimum volume 1.

| Live event | Volume | In the plan | Problem | Action |
|---|---|---|---|---|
| `build_ok` | 12,418 | Renamed | Same meaning as `pipeline_run_succeeded` | Change task |
| `page_view_2` | 300 | No | Duplicate of an older event | Retire candidate |
| `signed_up` | 1,104 | Yes | None | Keep |

## 8. Implementation tasks

| Event | Fires in | Owner | Verification | Task |
|---|---|---|---|---|
| `repo_connected` | Webhook handler, API service | Priyanka Das | Connect a test repository, query the event for `provider` | In Quiver |
| `pipeline_run_succeeded` | Runner completion hook | Priyanka | Run a green pipeline, confirm `is_first_run` on the first | In Quiver |

## 9. Privacy flags

- Consent banner covers client events in the EU: status unknown, counsel to confirm.
- CLI telemetry: not part of this plan; no CLI events are proposed.
- Retention of events: set by the analytics tool; counsel to confirm.

## Open decisions

1. Is a green run in the first 24 hours the activation definition? Recommend: yes, from research entry "Setup interviews".
2. Retire `page_view_2`? Recommend: yes, after Rhea confirms no dashboard reads it.
3. Does the consent banner cover docs events? Recommend: counsel confirms before the client events ship.
