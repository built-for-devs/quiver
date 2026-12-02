# Method detail

## The fact table

Every integration kit starts from one table. A row without a source stays empty.

| Fact | Value | Source |
|---|---|---|
| What it does | one sentence, verb first | docs URL and section |
| Direction | from us to partner, from partner to us, or both, with the data named | docs |
| Needs | accounts, plan level, scopes, keys | docs |
| Setup steps | the docs' steps, in order, with their count | docs |
| Limits | rate limits, unsupported cases, plan restrictions | docs |
| Status | beta or general availability | the person |
| Maintainer | who fixes it when it breaks | the person |
| Support path | where a developer asks | the person |

Two facts decide the page's shape. If setup takes more than five steps, the page leads with a short "what you need" list before the steps. If direction is both, the page has one section per direction.

## Page outline

1. Title: `<Our product> and <Partner>: <what the integration does>`.
2. First paragraph, 40 to 50 words: what it does, who it is for, what they need.
3. What you can do: three to five items, each a developer outcome.
4. Setup: the docs' steps, with the docs' code verbatim.
5. Limits: from the fact table, plainly.
6. FAQ: questions that appear in research or in the partner's community, each answered in two sentences.
7. Links: both docs, the support path.

## Post outline

Headline names the outcome, not the partner. First paragraph states the integration and its status. Body walks one use case in the order a developer does it, using a quote from research when one exists. Last paragraph links the page and the docs. No more than one link to the partner.

## Partner-side draft

The blurb fits what the partner lists. If the person has not supplied the partner's format, write the blurb at 25 and 60 words and say which fits is unconfirmed. The message to the contact has three parts: what exists, what we propose, what we do in return. Each ask is one sentence a partner can say yes to without a meeting.

## Tracking links

Pattern: `https://<our-domain>/integrations/<slug>?utm_source=<partner-slug>&utm_medium=integration&utm_campaign=<integration-slug>`. One row per link in the kit: where it appears, where it points, the full URL.

## Worked example of a skipped fact

Docs say the integration "syncs events" and do not say how fast. The fact table row "Limits" reads "Sync delay: not stated in docs", the page says "Events sync from <partner>; the docs do not state a delay" and the open decisions list asks the owner to confirm it by asking the partner. The page does not say "in real time".
