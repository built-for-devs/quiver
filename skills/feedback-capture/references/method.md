# Method detail

Loaded by `feedback-capture` when a step needs the record fields, the scales, the matching rule or the routing test. This file defines the feedback record and its `product_note` line once; every other skill that reads or writes feedback uses this shape.

## The record

A feedback record is one Quiver research entry: one voice, from one source, about one problem. Research entries have no tags, status or ticket fields, so a record is marked by `product_signal: true` and carries its routing state in `product_note`. Every record about the same problem shares one problem slug in `theme`; the records with the same slug are that problem's voices, and they route, ship and close together.

### The `product_note` line

Exactly one line, in this order, defined here and used by every skill that reads or writes feedback (`feedback-capture`, `feedback-route`, `feedback-close`, `feedback-trends`, `support-insights`, `dx-notes`, `dogfooding`, `journey-audit`, `revenue-influence`, `roadmap-comms`):

```
feedback; status: new; ticket: none; theme: retries-ignore-retry-after
```

| Part | Values |
|---|---|
| `feedback` | Literal. A row whose `productNote` does not start with `feedback;` is not a feedback record |
| `status` | `new` (captured, no ticket), `routed` (a ticket exists), `closed` (the ticket was resolved, shipped or declined, and the reply step is done or was declined by the person) |
| `ticket` | The tracker issue URL, or `none` |
| `theme` | The problem slug: lowercase kebab-case, three to six words naming the cause, e.g. `retries-ignore-retry-after` |

Reading: `list_research_entries(product_signal: true, limit: 200)`. It returns a JSON array of rows, newest first (by `createdAt`), with camelCase keys: `id`, `title`, `sourceType`, `contactName`, `contactCompany`, `contactSegment`, `contactStage`, `researchDate`, `rawNotes`, `summary`, `themes`, `sentiment`, `productSignal`, `productNote`, `createdAt`. `limit` defaults to 20 and there is no offset or cursor, so when a call returns exactly `limit` rows, call again with `limit` doubled, and repeat while a call returns exactly `limit` rows; a dedupe or "already routed" check on a partial list misses older voices. Parse each row's `productNote` by splitting on `; ` and then on the first `: `. "Already routed" means any record with the same `theme` has `status: routed` or `status: closed` and a ticket URL. A row with `productSignal: true` and a note in another shape is product signal from another skill: leave it alone. Parameters you send are snake_case (`product_signal`, `product_note`, `contact_company`); keys you read back are camelCase (`productSignal`, `productNote`, `contactCompany`, `rawNotes`).

Writing state: `update_research_entry` with `id` and `product_note` only, always the whole line. Never send `raw_notes` in an update: Quiver replaces the notes wholesale, so the record body would be lost. The record body is written once, at `save_research_entry`, and never edited.

### Saving a record

```json
{
  "title": "Feedback: Retries ignore Retry-After",
  "source_type": "forum",
  "raw_notes": "Type: bug\nProblem: The SDK retries a 429 response immediately, ignoring the Retry-After header, so the developer's service gets 5 requests in 2 seconds.\nAsk: \"Respect Retry-After\"\nWho: backend developer, 50-200 employees, Go, backend-developers\nSource: repo issue https://github.com/mosswire/mosswire-go/issues/412\nDate: 2026-11-24\nSeverity: blocks\nWorkaround: retries turned off\nCredit: credit: anonymous\nQuote: \"Your retry ignores the Retry-After header and our service gets 5 hits in 2 seconds.\"",
  "contact_company": "Harrowgate Logistics",
  "contact_segment": "backend-developers",
  "contact_stage": "customer",
  "research_date": "2026-11-24",
  "product_signal": true,
  "product_note": "feedback; status: new; ticket: none; theme: retries-ignore-retry-after"
}
```

Set `contact_company` whenever the source names the developer's company (a support ticket's organization, a CRM-matched email domain); `revenue-influence` joins feedback to accounts on it. Leave it out when the source is anonymous.

`source_type` by source: meetings `call`, repo issues and discussions `forum`, support tickets `support_ticket`, social posts `social`, email and pasted notes `other`. `contact_segment` is the audience slug. The title starts with `Feedback: ` and then the problem title, so every voice on one problem has the same title.

### Changing state

```json
{
  "id": "re_8812",
  "product_note": "feedback; status: routed; ticket: https://linear.app/mosswire/issue/MOS-412; theme: retries-ignore-retry-after"
}
```

The same update goes to every record with that `theme`. What happened and when (routed by decision, verified shipped in a release, replied) goes in the skill's own artifact, never in the record.

### The record body

`raw_notes` holds these fields, one per line, in order.

| Field | What goes in it |
|---|---|
| Type | One of: bug, missing capability, DX friction, docs gap, pricing, praise |
| Problem | One to three sentences: what the developer is trying to do and what stops them |
| Ask | What they asked for, in their words, if anything |
| Who | This voice: role, company size band, stack, audience slug. No emails. A name only when credit is permitted |
| Source | Source type and link: a meeting id, an issue URL, a message id, a ticket id |
| Date | When this voice said it |
| Severity | blocks, slows or annoys |
| Workaround | What they do instead, if they said |
| Credit | `credit: ok` (may be named in public replies), `credit: anonymous` (default), or `credit: no` (do not mention them) |
| Quote | At most 40 words, with "from notes" when not verbatim |

## Type

| Type | Use when | Routes to |
|---|---|---|
| bug | The product does not do what its docs say | Engineering, through `feedback-route` |
| missing capability | The product cannot do something the developer needs | Engineering, through `feedback-route` |
| DX friction | It can do it, with extra steps, unclear errors or poor ergonomics | Engineering or DX owner, through `feedback-route` |
| docs gap | The answer exists or should exist in docs | Docs owner, as a task |
| pricing | Cost, limits or packaging | Pricing owner, as a task |
| praise | Something worked well | Counted; used by `feedback-trends` and `roadmap-comms` |

## Severity

| Level | Test |
|---|---|
| blocks | The developer cannot complete the job, or stopped using the product |
| slows | They complete the job with a workaround or notable extra effort |
| annoys | The job is done; it is a rough edge |

Take severity from what the developer did, not from the tone of the message.

## Matching rule

Two statements are the same problem when a fix to one would resolve the other for the developer. Same words are not required; same cause is. Different symptoms of one cause are one record, with the symptoms in the Problem field. Same words with different causes (two kinds of "timeout") are two records.

A statement that matches an existing problem is saved as a new record with that problem's `theme` slug (and its current `status` and `ticket`), when it is a new voice or a new source. It is skipped when the same voice already has a record on that slug from the same source. A statement with no match gets a new slug. When unsure, give it a new slug and add the line "Possibly the same as <theme slug>" to its body. `feedback-trends` resolves it by moving one slug's records to the other.

## Distinct voices

The count for a problem is distinct developers across its records. One developer repeating the same point across three calls is one voice. Two developers at one company are two voices when they hit it independently, one when one forwarded the other's message. Record the company band to let `feedback-trends` weight by account.

## Routing test

Offer a route decision for a problem slug when any of these holds, and no record on that slug has a ticket:

1. Two or more distinct voices.
2. Severity `blocks` for one voice, and the type is bug, missing capability or DX friction.
3. The record matches an entry in `activeHypotheses`.

Docs gaps and pricing feedback become a task with an owner, never a route decision. Praise and singletons stay `status: new`.

## Worked example

Source: an issue "Retries hammer our service" on the public repo, and a call note from the same week. Statement 1 (issue): "Your retry ignores the Retry-After header and our service gets 5 hits in 2 seconds." Statement 2 (call, different company): "We had to turn retries off because of rate limits." Same cause: retries do not respect rate-limit headers. Two records on one slug, `retries-ignore-retry-after`: type bug, severity blocks for the second voice, 2 voices. Two voices meets the test. A route decision is raised once, for the slug.

## Cleaning a source

- Strip signatures, disclaimers and quoted reply chains before reading.
- A forwarded email is one source with the original sender's role, not the forwarder's.
- A support ticket pasted in is a source of type support; do not copy the customer's email or account id into the record.
- A public issue is already public. Link it; quote less than 40 words; still apply the credit default of anonymous in anything the workspace writes.
