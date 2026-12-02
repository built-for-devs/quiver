# Method detail

## Tier table

| Tier | Purpose | Who | Seats are set by | Contact rhythm | Leaves when |
|---|---|---|---|---|---|
| Alpha | Find defects and wrong assumptions in work the team can still change | Developers with the exact job the feature is for; people the team can reach directly | How many questions the team can answer in one working day | A named channel plus a short call each week | The learning question is answered, or the person stops responding for the period the plan names |
| Beta | See whether real workflows finish without help | Developers who match the audience and have a live use case | Support hours and infrastructure cost, not waitlist size | One check-in after the first working result, one at the period the plan names | They reach the graduation signal, or they go inactive |
| Launch advocates | Turn finished experiences into public proof | Beta members who got value and agreed to be named | Number of proof pieces the team can produce | A request for a quote, a post or a case study, one at a time | The proof piece ships or they decline |

A tier is skipped when the team has no learning question for it. A two-tier program is a valid plan.

## Selection scoring

Score each waitlist contact on four fields, 0 to 2 each, then sort. The person edits the weights in the plan.

| Field | 0 | 1 | 2 |
|---|---|---|---|
| Role and job | Not the audience | Adjacent role | The audience's role, job named in their signup text |
| Stack fit | Incompatible with the product | Unknown | Uses what the product integrates with |
| Company shape | Outside the audience's size range | Unknown | Inside the range |
| Intent | No text, signed up from a list | Generic interest | Names a concrete project or problem |

Rules:

- Take the highest scores first, then spread: no single employer, stack or company size takes more than a third of a tier unless the audience is that narrow.
- Signup order breaks ties only.
- Contacts with unknown fields in two or more columns go to a "needs a question" list; the plan proposes a one-question email asking for the missing detail.
- A contact who is a competitor employee goes to a hold list, noted with the reason, and is not declined silently.

## CRM fields

| Field | Values | Set by | Read by |
|---|---|---|---|
| `beta_tier` | waitlist, alpha, beta, advocate, graduated, declined, left | this skill, on a yes | every beta step |
| `beta_source` | where they joined the waitlist | the signup form or import | selection |
| `beta_invited_at` | date | invite carry-out | reminders |
| `beta_last_active` | date, from analytics through `artemis:crm-sync` | crm-sync | graduation |
| `beta_feedback_count` | number | feedback-capture | graduation |
| `beta_public_ok` | yes, no, unasked | the person's reply | advocate asks |

The mapping to the workspace's own CRM field names lives in the `integrations` config. A field without a mapping is listed as "needs a mapping".

## Graduation signals

Defaults the person confirms or replaces:

- Alpha to beta: the learning question for alpha is answered, and the person gave feedback at least twice.
- Beta to advocate: finished the first working result, active in the last period the plan names, gave feedback, and `beta_public_ok` is yes.
- Any tier to left: no activity and no reply to one check-in.

The skill lists candidates with the field values that put them there, so a person can check each one.

## Invite email skeleton

1. One sentence on what the beta is, in the product's own words from `positioningStatement`.
2. One sentence on why this person was picked, from their signup text.
3. What they get, from the plan.
4. What is asked, with the channel.
5. What is confidential.
6. One link.

No countdowns, no scarcity claims the team has not made, no "exclusive".

## Decision payload for an invite batch

```json
{
  "type": "yes_no",
  "question": "Send the 12 alpha invites as drafted?",
  "summary": "12 contacts at the waitlist stage, selected by fit score 5 or higher, spread across 4 stacks, in list aud_beta_alpha. Payload: send_to_list to aud_beta_alpha from Mira Holt, subject and body as shown in the action.",
  "artifact_id": "art_123",
  "evidence_url": "https://example.com/waitlist-export",
  "recommend": "yes",
  "reason": "All 12 named a concrete project in their signup text.",
  "score": "27/30",
  "action": {
    "skill": "decisions",
    "params": {
      "mode": "adapter",
      "adapter": "email",
      "operation": "send_to_list",
      "payload": {
        "audience_id": "aud_beta_alpha",
        "from": "Mira Holt <mira@example.com>",
        "subject": "You're in the alpha: what we need from you",
        "body_html": "<p>You signed up to try branch databases on a real project. Here is the access link and the one thing we ask.</p>",
        "body_text": "You signed up to try branch databases on a real project. Here is the access link and the one thing we ask."
      }
    }
  }
}
```
