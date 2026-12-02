# Example: Integration kit for Tallyhook

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Tallyhook is an invented webhook delivery API for backend teams. The partner, Pagewire, is an invented on-call paging tool.

## Title block

# Integration kit: Pagewire

Audience: backend-leads · 2026-11-24 · Owner: Maya Ostrowski · Status: beta · Quiver: artifact "Integration kit: Pagewire 2026-11-24"

## 1. Facts

Shared job, in the audience's words: "know the second a customer's webhook endpoint starts failing, not when the customer emails."

| Fact | Value | Source |
|---|---|---|
| What it does | Opens a Pagewire incident when a Tallyhook endpoint fails delivery on every retry | Pagewire integration docs, "Incidents" |
| Direction | Tallyhook to Pagewire: delivery failure events | docs, "Overview" |
| Needs | Pagewire API key with the `incidents:write` scope; Tallyhook Team plan | docs, "Setup" |
| Setup steps | 4 | docs, "Setup" |
| Limits | One incident per endpoint per failure streak; sync delay not stated | docs, "Limits" |
| Status | Beta | Maya Ostrowski |
| Maintainer | Tallyhook integrations squad | Maya Ostrowski |
| Support path | #integrations in the Tallyhook community, support@ address on the docs page | Maya Ostrowski |

## 2. Integration page

**Tallyhook and Pagewire: page your on-call team when a webhook endpoint keeps failing**

The Pagewire integration opens an incident when a Tallyhook endpoint fails every retry. It is for backend teams that run an on-call rotation in Pagewire. You need a Tallyhook Team plan and a Pagewire API key with the `incidents:write` scope. The integration is in beta.

### What you can do
- Open an incident per failing endpoint, with the endpoint URL and the last response code.
- Route by endpoint tag to a Pagewire service.
- Close the incident when deliveries recover.

### Set up
1. In Pagewire, create an API key with `incidents:write`.
2. In Tallyhook, open Settings, Integrations, Pagewire, and paste the key.
3. Map endpoint tags to Pagewire services.
4. Send a test failure from the endpoint's page.

### Limits
One incident opens per endpoint per failure streak. The Pagewire docs do not state a sync delay.

### Questions
**Does it work on the Free plan?** No. It needs the Team plan.
**Who fixes problems?** The Tallyhook integrations squad; ask in #integrations.

### Links
Tallyhook docs: Pagewire. Pagewire docs: Tallyhook. Support: #integrations.

## 3. Announcement post

**Get paged when a webhook endpoint keeps failing (Tallyhook and Pagewire, beta)**

The Tallyhook and Pagewire integration is in beta. It opens a Pagewire incident when an endpoint fails every retry. Here is one setup: a payments team tags its three billing endpoints `billing`, maps that tag to the Billing service in Pagewire and runs the test failure from the endpoint page. The on-call engineer sees the endpoint URL and the last response code in the incident. Full setup is on the integration page, with the limits listed.

## 4. Partner-side draft

### Message to Dev Annan, Pagewire partnerships
We shipped a beta integration that opens Pagewire incidents from failed Tallyhook deliveries. We propose a listing in Pagewire's integrations directory and a link from your Incidents docs. In return we link your docs from our page and name Pagewire in our changelog.

### Listing blurb
25 words: Open a Pagewire incident when a Tallyhook webhook endpoint fails every retry, with the endpoint and last response code attached.
60 words: not drafted; Pagewire's directory format is unconfirmed.

| Ask | What we offer in return | Owner on our side |
|---|---|---|
| Listing in the integrations directory | Link to Pagewire docs on our page | Maya Ostrowski |
| Link from the Incidents docs page | Name Pagewire in the changelog entry | Maya Ostrowski |

## 5. Links and tracking

| Link | Appears in | Points to | Full URL with UTMs |
|---|---|---|---|
| Integration page | Pagewire directory | tallyhook.example/integrations/pagewire | tallyhook.example/integrations/pagewire?utm_source=pagewire&utm_medium=integration&utm_campaign=pagewire-beta |
| Post | Our blog, changelog | tallyhook.example/blog/pagewire-beta | tallyhook.example/blog/pagewire-beta?utm_source=pagewire&utm_medium=integration&utm_campaign=pagewire-beta |

## Open decisions

1. Sync delay is not in the Pagewire docs. Owner asks Dev Annan before the page says anything about timing. Recommend: ask.
2. The 60-word blurb waits on Pagewire's directory format. Recommend: ask in the same message.
3. Skipped: a second kit for the platform-engineer audience. Their job is a different one (fleet-wide delivery SLOs). Recommend: skip.
