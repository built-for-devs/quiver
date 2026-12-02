# Method detail

## Stage questions

Starting points. Replace each with a question from `activeHypotheses` or `learnings` when one exists.

| Stage | Question | Decision it informs | Typical signal |
|---|---|---|---|
| Discovery | Which sources send people who go on to sign up? | Where to spend effort | Visits by UTM, docs entry pages |
| First Impression | Do visitors reach the quickstart or pricing? | What the home page leads with | Page views, scroll to install command |
| Onboarding Setup | What share of signups connect the product to their stack within a day? | Which setup step to fix | Setup step events |
| First Value | What share reach the first working result, and how long does it take? | What onboarding changes | Milestone event and timestamps |
| Adoption | What share are active in the second week? | Which feature to teach | Returning activity per account |
| Expansion | Which accounts add teammates or move up a plan? | Who sales or lifecycle email contacts | Invite and plan events |
| Advocacy | Which users share, refer or write about the product? | Who to ask for proof | Referral, share and badge events |

## Naming rules

- Events: `<object>_<past-tense action>`, lowercase snake case. `api_key_created`, `pipeline_run_succeeded`, `teammate_invited`.
- One event per meaning. A failure is the same object with a different action (`pipeline_run_failed`), not a property on success.
- Properties: lowercase snake case, nouns. `surface`, `plan`, `source`, `duration_ms`.
- Booleans start with `is_` or `has_`. Durations end in the unit. Timestamps are ISO 8601 in UTC.
- Enumerated values are listed in the plan. A new value is a plan change.
- No event names in the plan that contain a person's name, a customer's name or an experiment id.

## Properties on every event

| Property | Type | Notes |
|---|---|---|
| `distinct_id` | string | Anonymous id before signup, user id after |
| `account_id` | string | The team or organization; absent only before signup |
| `surface` | enum: web, docs, cli, api, sdk | Where the event came from |
| `source` | string | First-touch `utm_source`, copied from the user record |
| `environment` | enum: production, sandbox | Keeps test traffic out of the funnel |

## Client versus server

| Fires on the server | Fires on the client |
|---|---|
| Signup completed, API key created, first successful request, plan changes, invites | Page views, docs interactions, copy-code clicks, pricing views |

Developers use blockers that stop client events. Anything a funnel depends on is a server event.

CLI and SDK telemetry: sent only after the first-run notice, documented in the docs, switchable off with a setting named in the plan, and limited to command names and success or failure.

## UTM convention

| Parameter | Rule | Example |
|---|---|---|
| `utm_source` | Where the link lives; from a fixed list | `newsletter`, `x`, `github`, `partner` |
| `utm_medium` | The kind of placement; from a fixed list | `email`, `social`, `referral`, `cpc` |
| `utm_campaign` | The Quiver campaign slug | `build-week-2026` |
| `utm_content` | The variant or placement, hyphenated | `header-link` |
| `utm_term` | A paid keyword; empty otherwise | `connection-pooler` |

Rules: lowercase, hyphens for spaces, no personal data, no URL-encoded characters in values. First-touch values are saved once on the user as `first_utm_source`, `first_utm_medium`, `first_utm_campaign`. Last-touch values update on each visit that carries UTMs.

## Example event payload

```json
{
  "event": "pipeline_run_succeeded",
  "distinct_id": "usr_8f2c1a",
  "properties": {
    "account_id": "acct_41b7",
    "surface": "api",
    "environment": "production",
    "source": "newsletter",
    "duration_ms": 412000,
    "is_first_run": true
  },
  "timestamp": "2026-11-27T09:14:05Z"
}
```

## Plan versus live

| In the plan | Live | Action |
|---|---|---|
| Yes | Yes, same name, same properties | Keep |
| Yes | Yes, different name or missing properties | Change task |
| Yes | No | Implementation task |
| No | Yes, answers a question | Add to the plan |
| No | Yes, answers no question | Retire candidate, owner decides |
