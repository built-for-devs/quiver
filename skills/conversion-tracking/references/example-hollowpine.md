# Example: Conversion tracking setup for Hollowpine

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Hollowpine is an invented company: a feature flag service where signup completes in the backend after email verification. Every section of the template is present, in order.

## Title block

# Conversion tracking setup: hollowpine.example

Audience: staff engineers at Series B companies · 2026-11-27 · Owner: Marcus Bell, marketing engineer · Destinations: GA4 and Google Ads · Quiver: artifact link

## 1. The three facts

| Question | Answer | Source |
|---|---|---|
| What counts as a conversion | A verified account, not a submitted signup form | Reported by Marcus Bell |
| Where it needs to land | GA4 and Google Ads | Reported |
| What runs the moment | Next.js app; account created in the backend after the email link is clicked; GTM-P8Q2LMD loaded | Observed in the codebase and fetched HTML |

Nothing sends from a server (reported). No tags for conversions exist in the published container (observed), so this run is a setup, not an audit.

## 2. Conversions defined

| Conversion | Counts when | Primary or Secondary | Count | Value | Destination |
|---|---|---|---|---|---|
| Verified account | The backend marks the email verified | Primary | One | None | GA4 key event, Google Ads |
| Pricing page viewed | Page load | Secondary | One | None | GA4 only |

Refused: a click on "Create account" as a conversion. It counts bots and failed validations.

## 3. Success signal

| Moment | Tool | Success signal | dataLayer event | Asset used |
|---|---|---|---|---|
| Verified account | Custom backend | No browser event exists; the server sends after verification | Not applicable | Server call to GA4 Measurement Protocol and a Google Ads click-ID upload |

The click ID is captured on landing and stored with the signup row so the server can send it after verification.

## 4. Delivery path

| Option | Covers | Cost | Effort | Gaps | Chosen |
|---|---|---|---|---|---|
| Own API calls from the backend | Both destinations | Engineering time | A day for each destination | Marcus maintains it | Yes |
| Server-side GTM | Both | Hosting fee | More than own calls for one event | Needs a container server | No: one event does not justify it |
| Managed tool | Both | Subscription | Low | Another vendor to run | No: Marcus prefers owning the code |

No native integration exists for a custom backend.

## 5. What was built

| Piece | Where it lives | ID or name | Status |
|---|---|---|---|
| Click ID capture on landing | `app/lib/attribution.ts` | `gclid` cookie, 90 days | Built |
| Server send | `app/api/verify/route.ts` | `verified_account` | Built |
| GA4 key event | GA4 admin | `verified_account` | Installed |

Consent: the banner updates `ad_storage` and `analytics_storage` on accept; the server sends only when the signup row records consent.

## 6. Verification

| Claim | Evidence | Label | Check for the person | Expected result |
|---|---|---|---|---|
| Server call succeeds | HTTP 204 from Measurement Protocol debug endpoint | Observed | None | None |
| Event reaches GA4 | Not visible from here | Pending | Open DebugView after a test signup | One `verified_account` within a minute |
| Conversion reaches Google Ads | Not visible from here | Pending | Goals, Conversions, "Verified account" | Status leaves Unverified within 48 hours |

A fabricated click ID would test transport only, so the Google Ads check uses a real ad click.

## 7. Hand-over

- **IDs and events:** GTM-P8Q2LMD, GA4 key event `verified_account`, cookie `gclid`.
- **Re-verify in five minutes:** sign up with test+marcus@hollowpine.example, verify the email, watch DebugView.
- **Loss to expect:** ad blockers affect the landing capture only; the server send is unaffected. Consent denial is not recovered.
- **Likely to break it:** a change to the verification route, or a cookie policy change on the landing page.

## Open decisions

1. Deploy the verification route change to production? Recommend: yes.
2. Fire one test signup at https://hollowpine.example/signup? Recommend: yes.
