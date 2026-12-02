# Method detail

## Stage rules

Stages come from the milestones in the workspace's tracking plan. Names below are the stage names the skill writes; the CRM's own labels come from the mapping.

| Stage | Applies to | Rule | Moves down to quiet when |
|---|---|---|---|
| signed_up | Person, account | Signup event present, First Value milestone absent | No activity in the quiet window |
| activated | Person, account | First Value milestone present | No activity in the quiet window |
| adopted | Account | Adoption milestone present | No activity in the quiet window |
| expanding | Account | Expansion milestone present (teammate added or plan change) | No activity in the quiet window |
| quiet | Person, account | Last activity older than the quiet window | A new milestone event moves the stage back to the stage that milestone defines |

An account takes the highest stage reached by any member that is not quiet. A person's stage reads only that person's events.

Not set by this skill: `customer` (billing) and `qualified` (`artemis:pql`).

The quiet window is the person's input. If none is given and the tracking plan does not state one, ask.

## Owned fields

Fields the skill writes. Names are the workspace's, from the mapping.

| Concept | Written when | Notes |
|---|---|---|
| Lifecycle stage | Stage changes | Never moved down except to quiet |
| Source | Empty or equal to an earlier value written by this skill | From first-touch UTM source through the source mapping |
| First campaign | Empty | From first-touch `utm_campaign`, kept only if it matches a Quiver campaign slug |
| Signup date | Empty | From the signup event |
| Activated date | Empty | From the First Value milestone |
| Last active date | Each run | From the analytics read |
| Usage, 28 days | Each run | A count of milestone events, not payloads |
| Account id | Empty | Product account identifier used for matching |

Any other field is untouched.

## Matching

1. Email, lowercased and trimmed. One match: use it. Several: ambiguous.
2. Account id stored in the CRM. Use it when email has no match.
3. Company by domain. Free-mail domains are on a fixed list (the common consumer mailbox providers); contacts on them have no company set.
4. No match: create the contact, then match or create the company.

An ambiguous record is listed with its record ids, not written.

## Guards

| Guard | Trigger | Behavior |
|---|---|---|
| Size | More than 25 percent of existing contacts, or more than 500 records, would change | Write nothing, report the size and a sample of 10 ids, raise the batch decisions |
| First sync | `last_seen("crm-sync")` has no `last_key` and no earlier `CRM sync:` artifact exists | Write nothing, raise the batch decisions |
| Auto-sync off | `fields.auto_sync` in the `crm` integrations entry is not `"true"` | Write nothing, raise the batch decisions |
| Owned fields | Field not in the owned list | Skip |
| Human-edited | A non-empty owned field whose value was not written by this skill | Skip and count |
| Delete | Any delete | Never |
| Batch failure | A batch fails twice | Record as an exception and continue |

## Change-set format

The skill builds its change set in this shape before writing, so the report can count it:

```json
{
  "match": { "email_hash": "b1946ac92492d2347c6235b4d2611184", "account_id": "acct_41b7" },
  "action": "update",
  "set": {
    "lifecycle_stage": "activated",
    "source": "newsletter",
    "first_campaign": "ci-cost-report",
    "activated_date": "2026-11-26",
    "last_active_date": "2026-11-27",
    "usage_28d": 14
  },
  "skipped": [
    { "field": "owner", "reason": "not in owned list" }
  ]
}
```

The report lists the record id from the CRM, not the hash or the email.

## Batch decision payload

Batches are cut by serialized size, never by count: a batch's `summary` stays under 9,000 characters, its `action.params` under 14 KB and its whole serialized `action` under 9,000 characters (Quiver rejects 10,000 characters of `summary` or `action`, and 16 KB of `action.params`). In practice that is 20 to 25 records. A change set of 60 records becomes three decisions, keys `crm-sync:<artifact id>:batch-1` to `batch-3`. Each batch carries `seen` with one `email_hash` per record, in payload order, so the `decisions` skill can `mark_seen` what it wrote.

```json
{
  "type": "yes_no",
  "skill": "artemis:crm-sync",
  "question": "Write these 2 contacts to Attio (batch 1 of 1)? CRM automations on stage or source changes may email them.",
  "summary": "First sync for this workspace. 2 records: 1 new contact, 1 stage change to activated. Payload: upsert_contact for ana@tidewater.example (stage activated, source newsletter) and raj@quayline.example (stage signed up, source docs). On a yes, marks 2 keys seen for crm-sync.",
  "artifact_id": "art_crm_0712",
  "evidence_url": "https://example.quivergtm.dev/artifacts/art_trk_0642",
  "recommend": "yes",
  "reason": "Both records match by email; only owned fields are set.",
  "score": 8.5,
  "action": {
    "skill": "decisions",
    "params": {
      "mode": "adapter",
      "adapter": "crm",
      "operation": "upsert_contact",
      "payload": [
        { "email": "ana@tidewater.example", "name": "Ana Ruiz", "company_domain": "tidewater.example", "stage": "activated", "source": "newsletter" },
        { "email": "raj@quayline.example", "name": "Raj Patel", "company_domain": "quayline.example", "stage": "signed up", "source": "docs" }
      ],
      "seen": { "source": "crm-sync", "keys": ["b1946ac92492d2347c6235b4d2611184", "591785b794601e212b260e25925636fd"] }
    }
  },
  "idempotency_key": "crm-sync:art_crm_0712:batch-1"
}
```

## Reconciliation

Records read = created + updated + unchanged + skipped + ambiguous + errors. If the equation does not hold, the report says so in its first line and the run counts as a failure.

## Silent rule

Threshold 1: at least one new signup or one stage change. Below it the output is `crm-sync: nothing new (threshold 1).` and nothing is saved.
