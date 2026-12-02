# Method detail

## Exposure formula

For each track:

```
maximum exposure = grant size in credits x credit cost to the company x approvals the team can review
```

Program total is the sum across tracks. Compare it to the budget. Utilization changes the real cost, so also show:

```
expected cost = maximum exposure x expected utilization
```

Utilization is an input from the person or from an earlier program's export. If neither exists, the plan states the maximum only.

Worked example. Startup track: 5,000 credits per grant, the company's cost is 0.004 per credit, the team can review 40 approvals. Maximum exposure is 5,000 x 0.004 x 40 = 800. Student track: 500 credits, 0.004, 100 approvals: 200. Total 1,000 against a budget of 1,200. At 40 percent utilization, expected cost is 400.

## Track goals

| Track | Goal | What success looks like | What the team asks in return |
|---|---|---|---|
| Startups | A first production workload | Grant holder reaches production use and converts to paid | A call after 30 days, permission to name them if they choose |
| Students | Familiarity and teaching use | Grant holder builds a project and returns | A project link if they want to share it |
| Open source | Compatibility and a reference project | Project documents using the product | A mention in the project's docs, if the maintainers agree |

A track gets dropped when the team cannot name what success looks like.

## Eligibility table

| Track | Criterion | How verified | Source |
|---|---|---|---|
| Startups | Company age and funding stage within the team's limits | Public company profile, funding announcement, or accelerator list | Public web |
| Startups | Not a paying customer above the team's threshold | Billing record | Internal, the reviewer checks |
| Students | Currently enrolled | An enrolment check the team picks | Reviewer |
| Open source | License is on the OSI-approved list | License file in the repository | Public repository |
| Open source | Public repository with commits inside the team's activity window | Repository activity | Public repository |
| Open source | Project uses the product | Config or docs reference in the repository | Public repository |
| All | One grant per person or organization | Email domain and organization name | Reviewer |

## Decision-message skeletons

Approved: what they got, what it covers, when it ends, how to start, who to ask. Declined: the criterion that was not met, in one sentence, and what to do if circumstances change. More information needed: the one field missing and where to send it.

Each message uses `brandVoice`, one link and no urgency the team has not stated.

## Expiry conversion

| Moment | What the participant sees | What the team does |
|---|---|---|
| 30 days before expiry | Usage summary and what the plans cost | Sends the message through `artemis:lifecycle-email` on a decision |
| 7 days before expiry | The plan that fits their usage and how to move to it | Same |
| Expiry | What stops, what stays, how to restore | Same |
| After expiry | One message asking what blocked them, if they did not convert | Same; the answer feeds research |

## Decision payload for a partner message

```json
{
  "type": "yes_no",
  "question": "Contact the accelerator program lead with this message?",
  "summary": "Offers the startup track to their cohort and asks for a verification list of members. Payload: one transactional email to programs@accelerator.example, subject and body as shown in the action.",
  "artifact_id": "art_321",
  "evidence_url": "https://example.com/accelerator-cohorts",
  "recommend": "yes",
  "reason": "The accelerator's cohort matches the startup criteria and gives a checkable list.",
  "score": "25/30",
  "action": {
    "skill": "decisions",
    "params": {
      "mode": "adapter",
      "adapter": "email",
      "operation": "transactional",
      "payload": {
        "to": "programs@accelerator.example",
        "subject": "Credits for your current cohort",
        "body_html": "<p>We would like to offer our startup track to your cohort. Could you send a list of member companies we can verify against?</p>",
        "body_text": "We would like to offer our startup track to your cohort. Could you send a list of member companies we can verify against?",
        "idempotency_key": "credits-program:art_321:accelerator"
      }
    }
  }
}
```
