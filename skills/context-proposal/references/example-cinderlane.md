# Example: context proposal for Cinderlane

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Cinderlane is an invented company: a hosted webhook delivery service (retries, signing, a replay log) sold to API teams who send webhooks to their own customers. The `research-ingest` skill, run by Cinderlane's PMM Ruth Abara on a discovery call transcript, found two things worth proposing and called this skill. One proposal per field; this is the summary for the first, as shown before submitting.

## Title block

**Context proposal: customerLanguage**

op: add · trigger: discovery call with Haldane Freight, 2026-11-20 · from artemis:research-ingest, run by Ruth Abara

## 1. Change

| | Text |
|---|---|
| Current | none (an add; the field holds 11 quotes, none about manual retries) |
| Proposed | 1. "We were retrying webhooks by hand at 2am." (Haldane Freight, platform lead, discovery call, 2026-11-20) 2. "Our customers find out a webhook failed before we do." (Haldane Freight, platform lead, discovery call, 2026-11-20) |

## 2. Evidence

| Source | What it shows | Link |
|---|---|---|
| Research entry res_80, call transcript | Both quotes verbatim at 14:32 and 22:05, said by Haldane's platform lead | https://cinderlane.quivergtm.dev/research/res_80 |
| Research entry res_74, call with Ostrava Pay | Same pain in different words ("we built a retry queue twice"), not proposed: Ostrava has not approved quoting | https://cinderlane.quivergtm.dev/research/res_74 |

## 3. Checks

Duplicates in context: none; the closest existing quote is "Retries are the part nobody owns" (Ostrava Pay), a different statement.
Pending proposals on customerLanguage: none.
Prior rejections in history: none for these quotes.

## 4. What reads this field

copywriting, site-copy, content-draft, cold-email, sales-kit, listening, positioning-memo.

## 5. Score

Score: 28/30 (9.3/10). Strong on evidence and item quality: both quotes are verbatim with speaker, call and date, from a linked entry. Reviewable in one read scored 4 because the summary first listed the Ostrava source without saying why it wasn't proposed; fixed above. No dimension to fix before submitting.

## The second proposal, and one not made

research-ingest also suggested changing `productCategory` from "Event streaming for APIs" to "Webhook delivery infrastructure", because Haldane compared Cinderlane with building retries in-house, not with streaming platforms. One call is one source; a category change needs two or more. This skill proposed it instead as an `activeHypotheses` item:

| | Text |
|---|---|
| Proposed | hypothesis: "Buyers compare Cinderlane with in-house retry code, not with event streaming platforms." status: untested. evidence: "Validated if four of the next six discovery calls name in-house retries as the alternative; invalidated if two or more name a streaming platform." |

Score: 26/30 (8.7/10). Field fit 5: moved from positioning to hypotheses on one source.

Not proposed: a new `proofPoints` item "Cuts failed-delivery tickets by half". Haldane's lead said it about a trial week with no numbers shown; there is nothing an approver could check. Ruth asked Haldane for the ticket counts; when they arrive, the proof point gets proposed with them.

The submitted payload for the first proposal:

```json
{
  "proposals": [
    {
      "field": "customerLanguage",
      "op": "add",
      "items": [
        { "quote": "We were retrying webhooks by hand at 2am.", "source": "Haldane Freight, platform lead, discovery call, 2026-11-20" },
        { "quote": "Our customers find out a webhook failed before we do.", "source": "Haldane Freight, platform lead, discovery call, 2026-11-20" }
      ],
      "rationale": "Verbatim from research entry res_80 (transcript at 14:32 and 22:05). Haldane approved quoting in the call recap email, attached to res_80."
    }
  ],
  "source_note": "artemis:research-ingest, discovery call with Haldane Freight 2026-11-20"
}
```

## Open decisions

1. Submit the customerLanguage proposal (two quotes) for approval in Quiver? Recommend: yes. Ruth answered yes; it is pending on the Context page.
2. Submit the activeHypotheses proposal on buyer comparison? Recommend: yes. Ruth answered yes; it is pending on the Context page.
