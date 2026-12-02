# Example: Conversion tracking audit for Fernpath

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Fernpath is an invented company: an API gateway for platform teams, sold through a demo request on a Webflow site. Every section of the template is present, in order.

## Title block

# Conversion tracking audit: fernpath.example

Audience: platform engineers at Series A to C companies · 2026-11-27 · Owner: Dana Okoye, growth lead · Symptom: "Google Ads shows 6 demo requests this month, the sales inbox has 31" · Quiver: artifact link

## 1. Verdict and coverage

Partly working. The Google Ads conversion exists and is Primary, but nothing in the page tells it when a demo request is confirmed, so most requests are never counted.

| Checks applicable | Verified | Unknown | Not applicable | Audit status |
|---|---|---|---|---|
| 22 | 14 | 8 | 3 | Provisional (64% coverage) |

## 2. The three facts

| Question | Answer | Source |
|---|---|---|
| What counts as a conversion | A confirmed demo request; newsletter signups are excluded | Reported by Dana Okoye |
| Where it needs to land | Google Ads and GA4 | Reported |
| What runs the moment | Typeform embedded in an iframe on /demo, Webflow site, GTM-K4R7TWX loaded | Observed in fetched HTML |

Dana reports nothing sends from a server or a native integration. The HubSpot connection receives Typeform responses by webhook, which sends nothing to ad platforms.

## 3. Findings

| # | Severity | Finding | Evidence (label) | Mechanism | Fix | Class |
|---|---|---|---|---|---|---|
| 1 | High | The conversion tag waits for an event the page never pushes | Published container has an `__awct` tag whose trigger predicate is `typeform_submit`; the page pushes no such event (observed, `gtm.js` and the rendered /demo HTML) | The tag never fires, so 25 of 31 requests are uncounted. The 6 counted are probably people who reached a thank-you page the redirect rule sends them to (inferred) | Install the shipped Typeform detector `assets/snippets/typeform.js` and change the trigger to the custom event `typeform_form_submitted` | CLIENT-SIDE |
| 2 | Medium | The conversion action counts Every, not One | Dana's Goals screenshot shows "Count: Every" on "Demo request" (reported) | A person who submits twice is counted twice and Smart Bidding learns from inflated volume | Goals, Conversions, "Demo request", Settings, set Count to One | SETTINGS |
| 3 | Low | Cause of the 6 counted conversions is unresolved | The thank-you redirect exists on one of two forms (observed); which form produced the 6 is unknown | Cannot separate real confirmations from refreshes | Open the Google Ads conversion detail and report the "Conversion source" column | SETTINGS |

## 4. What is working

- Conversion Linker and Google tag load on every page (observed, `gtm.js`).
- `?gclid=TEST123` survives the http to https and non-www to www redirects (observed, request chain).
- Auto-tagging is on (reported).

## 5. What I could not check

- Whether the container has unpublished work or a paused second conversion tag; no container API access.
- Whether attribution works. The test click ID proves the query string survives and nothing more.
- The HubSpot webhook, which was not read.
- Consent: the banner defaults to denied and I could not confirm what updates it.

## 6. Expected losses after the fixes

| Loss | Typical size for this traffic | Recoverable by | Source |
|---|---|---|---|
| Ad blockers | 40 to 60% of developer audiences run one (vendor estimate) | Server-side options in `references/server-side.md`; a decision for Dana, not required to finish this audit | `discrepancies.md` |
| Safari cookie limits | Safari is about 20 to 30% of lead-gen traffic; the loss applies to returning visitors | Same | `discrepancies.md` |
| Consent denied | Varies by region | Not recoverable, and must not be | `discrepancies.md` |

## 7. Next steps and named checks

1. Count setting to One (finding 2).
2. Install the Typeform detector and repoint the trigger (finding 1).
3. Fire one test lead after the owner approves the URL.

| Check | Where to look | Expected result | Owner | Due |
|---|---|---|---|---|
| Submit one test lead as test+1127@fernpath.example | GA4 DebugView | One `typeform_form_submitted` event | Dana Okoye | 2026-11-30 |
| Same lead | Google Ads, Goals, Conversions | Status moves from Unverified within 48 hours | Dana Okoye | 2026-12-02 |

## Open decisions

1. Turn "Demo request" to Count: One in Google Ads? Recommend: yes.
2. Add the Typeform detector to GTM-K4R7TWX through a MERGE import and review it in Preview? Recommend: yes.
3. Fire one test submission at https://fernpath.example/demo? Recommend: yes, and name the test address.
