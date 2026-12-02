# Method detail

## Fit rules

Written from the audience entry and `switchingDynamics`. Each rule names its source field.

| Rule type | Example | Source field |
|---|---|---|
| Must have | Runs a production system on the stack the product supports | `icpDefinition` or `audiences.<slug>` |
| Must have | An engineering team in the size range | Same |
| Raises fit | Uses a competitor's SDK or lists it as an integration | `competitiveLandscape` |
| Raises fit | Recent incident, migration or hiring tied to the problem | `switchingDynamics` |
| Disqualifier | Competitor, customer, partner or on the exclusion list | The person's list |
| Disqualifier | Outside the size range, or the stack is unsupported | Audience entry |

## Signal table

| Signal | Source | Strength | Counts as problem signal |
|---|---|---|---|
| Job post naming the problem ("own feature pipelines", "reduce deploy time") | Company careers page | 2 | Yes |
| Job post naming only a stack | Company careers page | 1 | No |
| Engineering post or postmortem describing the pain | Company blog | 3 | Yes |
| Public repository using the competitor's SDK | GitHub | 2 | Only if the repository is the company's own |
| Conference talk on the problem | Event page | 2 | Yes |
| Competitor's published customer list | Competitor's public site | 1 | No |
| Funding announcement | Company or press release | 1 | No |

Independence: signals from different domains or different page types count separately. Two signals from one page count once.

## Scoring

```
prospect score = fit (0 to 2) + signal strength (0 to 3) + recency (0 to 2)
```

- Fit: 2 when every must-have has a source, 1 when one is unsourced, 0 otherwise.
- Signal strength: the sum of distinct signal strengths, capped at 3.
- Recency: 2 when the newest signal is inside the window, 1 when the newest is within twice the window, 0 otherwise.

Maximum 7. The skill proposes prospects with a score of 5 or more and fewer than the batch size when fewer qualify. A score of 4 or less is counted as rejected.

Worked example. Candidate has a postmortem (3) and a job post naming the problem (2): signal strength capped at 3. Fit is 2 with every must-have sourced. The postmortem is inside the window: recency 2. Score 7.

## CRM fields written on a yes

Names are the workspace's, from the `integrations` mapping. A field with no mapping is skipped and listed.

| Concept | Value |
|---|---|
| Company | Name and domain |
| Stage | Prospect |
| Source | prospect-scan |
| Signal links | The signal URLs with dates |
| Fit note | One sentence, from the reasons |
| Public role to contact | The role, when the company's site states it |

No personal names, emails or social accounts.

## Per-prospect decision payload

```json
{
  "type": "yes_no",
  "question": "Add Northfield Freight Systems to the CRM as a prospect?",
  "summary": "Platform team of 20 to 50 engineers; postmortem on deploy pipeline failures and a job post for a staff platform engineer. Payload: upsert_company northfield-freight.example, name Northfield Freight Systems, stage prospect, source artemis:prospect-scan, notes the two signal links.",
  "artifact_id": "art_psc_0455",
  "evidence_url": "https://northfield-freight.example/engineering/deploy-postmortem",
  "recommend": "yes",
  "reason": "Two independent signals, one naming the problem, both inside the window.",
  "score": "7/7",
  "action": {
    "skill": "decisions",
    "params": {
      "mode": "adapter",
      "adapter": "crm",
      "operation": "upsert_company",
      "payload": {
        "domain": "northfield-freight.example",
        "name": "Northfield Freight Systems",
        "stage": "prospect",
        "source": "artemis:prospect-scan",
        "notes": "https://northfield-freight.example/engineering/deploy-postmortem https://northfield-freight.example/careers/staff-platform-engineer"
      }
    }
  }
}
```

## Silent rule

Threshold 1: at least one candidate that passes the evidence rule and is not already in the CRM. Below it the output is `prospect-scan: nothing new (threshold 1).`
