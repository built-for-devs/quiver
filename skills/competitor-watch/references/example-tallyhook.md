# Example: Competitor brief for Tallyhook

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Tallyhook is an invented webhook delivery service for developers. It sells to platform engineers at companies that send webhooks to their own customers. Its differentiator is a flat price per endpoint with no event meter.

## Title block

# Competitor brief: Relaybox, Hookmill

Audience: platform-engineers · Window: 14 to 27 Nov 2026 · Written: 27 Nov 2026 · Owner: Priya Raman, product marketing · Quiver: quiver.example/artifacts/cb-0412

## 1. What needs a response

Three changes cleared the threshold of 3; one needs a response. Relaybox moved to per-event billing with 500,000 free events a month, which neutralises our "flat price per endpoint, no event meter" differentiator for teams under that volume. Proposed: redraft the pricing comparison page against the new Relaybox unit. Hookmill's two changes need no response.

## 2. Changes

| # | Competitor | Change | Type | Evidence grade | Source | Observed | Captured | Significance | Anchor |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Relaybox | Billing unit changed from endpoints to events; Free tier includes 500,000 events a month; Pro is $49 for 5,000,000 events | pricing | A | relaybox.example/pricing | 19 Nov | 27 Nov | 4 | Differentiator "flat price per endpoint, no event meter"; platform-engineers |
| 2 | Hookmill | Publishes "Migrating from Tallyhook" guide with a CLI that imports endpoints | docs and DX | A | hookmill.example/docs/migrate-tallyhook | 21 Nov | 27 Nov | 3 | Switching dynamic "migration costs a day of endpoint re-registration"; platform-engineers |
| 3 | Hookmill | Retry schedule is configurable per endpoint, up to 12 attempts | capability | A | hookmill.example/changelog#2026-11-24 | 24 Nov | 27 Nov | 3 | Pillar "Retries you can reason about"; platform-engineers |

Row 1 note: the Pro price for 5,000,000 events is quoted from their page; their overage rate is not published.

## 3. Reading against our positioning

**Row 1.**
- *What they say:* "Pay for events, not endpoints. 500,000 free every month."
- *What we say:* "One flat price per endpoint. No event meter, no overage surprises." (tallyhook.example/pricing, hero)
- *What differs:* below 500,000 events a month Relaybox is free and we are not; the platform-engineers entry in context puts median volume at 2.1 million events a month (research entry "Volume survey, Sep 2026"), so most of the audience sits above their free line.

**Row 2.**
- *What they say:* "Import your Tallyhook endpoints in one command."
- *What we say:* the switching dynamic in context says moving away from us costs a day of re-registration. The guide shortens that. No live page of ours makes the claim, so nothing contradicts.
- *What differs:* the objection "hard to leave" no longer holds for the audience. It is still not a reason to choose them.

**Row 3.**
- *What they say:* "Set retry timing per endpoint. Up to 12 attempts."
- *What we say:* "Retries you can reason about" (pillar), supported on tallyhook.example/docs/retries by a fixed 8-attempt schedule.
- *What differs:* configurability is a capability we do not offer. The pillar is about predictability, which a fixed schedule serves; no contradiction, but a buyer can read their page as flexibility versus ours as rigidity.

## 4. Responses

| Decision | Change # | Response | Skill that does it | Owner | Output | Due |
|---|---|---|---|---|---|---|
| D1 | 1 | Redraft the Relaybox comparison page with a cost table at 500,000, 2,100,000 and 10,000,000 events | competitors | Priya Raman | Updated comparison artifact | 4 Dec 2026 |

## 5. Held back

| Competitor | Change | Evidence grade | Significance | Reason held |
|---|---|---|---|---|
| Relaybox | Kafka sink "in progress", per a Reddit thread | C | 2 | Unconfirmed, no source from Relaybox; capped at 2 |
| Relaybox | Docs sidebar reorganised | A | 1 | No anchor in context |
| Hookmill | New dark theme on dashboard | A | 0 | No buyer-visible effect on any claim |

## 6. Coverage

| Competitor | Window | Newest scan | Scan decision | Not covered |
|---|---|---|---|---|
| Relaybox | 14 to 27 Nov | 27 Nov | none needed | Overage rate, not published |
| Hookmill | 14 to 27 Nov | 27 Nov | none needed | Community server, no listening adapter connected |

Treg would add traffic and keyword movement for both domains; it is not connected.

## Open decisions

1. D1 | yes_no | Redraft the Relaybox comparison page against per-event pricing and a three-volume cost table? Recommend: yes, because 4 of 5 platform-engineers in the Sep survey sit above their free line and the page still says "no event meter" is unique.
