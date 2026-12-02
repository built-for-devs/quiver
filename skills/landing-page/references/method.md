# Method detail

## Length rule

| Action asked | Cost to the visitor | Length | Sections |
|---|---|---|---|
| Get an API key, join a waitlist, subscribe | Low, no card, no meeting | Short: 250 to 500 words | Hero, how it works, proof, final CTA |
| Start a trial with a card, request a demo, book a call | Time or money | Long: 700 to 1,400 words | Hero, problem, how it works, proof, objections, comparison or switching, FAQ, final CTA |
| Security or procurement step (SSO, data processing agreement) | A review inside their company | Long, with a section for the reviewer | As above plus a "for your security team" section |

## Section order

1. First screen: headline, subhead, primary CTA, one proof element (a line of proof or a real artifact such as a command).
2. The problem in the visitor's words (2 to 4 sentences, `customerLanguage`).
3. How it works: three steps, each with what the visitor does and what they get. For developers, the first step is a command or code that runs.
4. Proof: quotes and figures from `proofPoints`, each beside the claim it supports.
5. Objections, ranked, one short section each.
6. Switching: for a visitor leaving something, what moves and what it costs, from `switchingDynamics`.
7. FAQ: only questions research shows people ask.
8. Final CTA: the same action as the first screen, one sentence of reason.

## Proof slot rules

| Slot | Fill from | Permission check |
|---|---|---|
| A figure | `proofPoints` with its evidence | The entry's "where it may be used" includes landing pages |
| A quote | `list_quotes` | The quote's usage field allows public pages and a named attribution, or states anonymous |
| A logo | `proofPoints` | Written permission recorded |
| A code or command sample | docs page from `list_content` | Marked verified when run against the current docs, otherwise unverified |

An unfilled slot is written as `[gap: needs a quote from a platform engineer about setup time]` in the brief only. The copy shown in the content record omits the slot, so nothing placeholder reaches publish.

## Headline method

Write three. Variant A states the outcome. Variant B names the problem in the visitor's words. Variant C names the mechanism. Choose the one whose words appear most in `customerLanguage` and research; if the source asset used a phrase, prefer the variant that matches it.

## Tracking events

| Event | Fires when | Properties |
|---|---|---|
| `lp_view` | page loads | `page`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` |
| `lp_cta_click` | primary CTA clicked | `page`, `position` (hero or final) |
| `lp_submit` | form or key request succeeds | `page` |
