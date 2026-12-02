# Method detail

## Signal families

| Family | What it asks | Example signals for a developer product |
|---|---|---|
| Fit | Does the account match the audience entry? | Company size band, stack, role of the admin, from `artemis:enrich` or the CRM |
| Value | Did the account reach First Value? | The First Value milestone from the tracking plan |
| Breadth | Do several people use it? | Active users in the window, from the analytics read |
| Depth | Are they using what paid plans cover, or hitting a limit? | A paid-tier feature event; usage above a share of the free quota |
| Velocity | Is use rising? | Usage in the window against the previous window |

A rule has two to four signals. It must include fit and at least two usage signals.

## Rule format

```json
{
  "rule": "pql-1",
  "window_days": 14,
  "signals": [
    { "family": "fit", "name": "audience_match", "test": "company size band 20 to 500 engineers" },
    { "family": "value", "name": "first_deploy", "test": "milestone deployment_succeeded present" },
    { "family": "breadth", "name": "three_active_users", "test": "3 or more distinct users active in the window" },
    { "family": "depth", "name": "quota_pressure", "test": "usage at or above 80 percent of the free quota" }
  ],
  "needs": "fit and any 2 usage signals",
  "status": "validated"
}
```

Thresholds in the rule come from the test below, not from convention.

## Testing the rule

For one period the person names, take all accounts that reached First Value. Split them by whether they meet the rule. For each group count accounts and accounts that converted to paid during the same period or a follow period the person sets.

```
conversion rate = converted accounts / accounts in the group
lift = conversion rate of the group meeting the rule / conversion rate of the group not meeting it
```

Rules for reporting:

- Show the counts, not only the rates.
- If either group has fewer than the minimum converted accounts the person sets (ask if unset), mark the rule "hypothesis, not validated" and do not report a lift.
- If lift is below 2, say the rule does not separate accounts well and propose changing the thresholds or signals.

Worked example. 212 accounts reached First Value. 38 meet the rule; 17 of them converted (44.7 percent). 174 do not; 14 converted (8.0 percent). Lift is 44.7 / 8.0 = 5.6.

## Exclusions

| Exclusion | Source |
|---|---|
| Paying customer | CRM stage |
| Open deal | CRM |
| Contacted by the owner inside the cool-down | CRM last contact |
| Declined for hand-off inside the window | Earlier decisions |
| Single user on a free-mail domain | Analytics and CRM, unless the rule says otherwise |

## Brief format per account

| Field | Content |
|---|---|
| Account | Name, CRM record, size band |
| Roles active | Roles and counts, from the CRM; no names beyond the CRM record |
| What they did | Numbers in plain words ("12 deployments in 9 days from 4 users") |
| Probably trying to do | Inferred, with the events behind it |
| Why now | The velocity or limit that crossed the threshold |
| Avoid | Known context: an open support ticket, a credits grant, a recent decline |
| First conversation angle | One question tied to `objections` and the audience entry |
| Evidence | CRM record URL |

## Rule precision

For accounts handed over in an earlier run:

```
precision = accounts that reached an opportunity / accounts handed over
```

Report with counts. A rule is flagged for revision when precision falls below the level the person set.

## Per-account decision payload

```json
{
  "type": "yes_no",
  "question": "Hand Orchard Freight to Dana Whitlock as a product-qualified account?",
  "summary": "4 users deployed 12 times in 9 days and reached 86 percent of the free quota. Payload: upsert_company orchard-freight.example, stage Product qualified, source artemis:pql, notes the brief link.",
  "artifact_id": "art_pql_0310",
  "evidence_url": "https://crm.example.com/accounts/orchard-freight",
  "recommend": "yes",
  "reason": "Meets fit, value, breadth and depth; no open deal and no contact in 30 days.",
  "score": "4/4",
  "action": {
    "skill": "decisions",
    "params": {
      "mode": "adapter",
      "adapter": "crm",
      "operation": "upsert_company",
      "payload": {
        "domain": "orchard-freight.example",
        "name": "Orchard Freight",
        "stage": "Product qualified",
        "source": "artemis:pql",
        "notes": "PQL brief, owner Dana Whitlock: https://example.quivergtm.dev/artifacts/art_pql_0310"
      }
    }
  }
}
```

## Silent rule

Threshold 1: at least one account that meets the rule and is not excluded. Below it the output is `pql: nothing new (threshold 1).`
