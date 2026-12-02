# Example: CRO review for Kestrel Queue

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Kestrel Queue is an invented company: a managed job queue for backend developers. The page reviewed is its paid-traffic landing page.

## Title block

# CRO review: kestrelqueue.example/start

Audience: backend-developers · 2026-11-27 · Owner: Joss Okafor · Page: https://kestrelqueue.example/start · Quiver: artifact link

## 1. Page and goal

| Field | Value | Source |
|---|---|---|
| Page type | Landing page | the person |
| Primary conversion goal | Free account signup | the person |
| Traffic context | Paid search on "background job queue" | the person |
| Current conversion rate | 2.1% of 6,200 visits last month | `analytics` |
| What has been tried | A shorter form in October, no change | the person |
| Page seen how | Live page through the `browser` adapter | `browser` |

## 2. Analysis

| Dimension | Finding | Evidence | Basis | Impact |
|---|---|---|---|---|
| Value proposition | Headline names the category, not the outcome | "The modern job queue platform" | observed | high |
| Headline | Does not match the ad copy, which promises "retries that just work" | ad text from the person | observed | high |
| CTA | Two equal buttons: "Get started" and "Book a demo" | hero | observed | high |
| Visual hierarchy | Code sample sits below the fold on a laptop screen | screenshot at 1440 by 900 | observed | medium |
| Trust | Logos appear after the third scroll; no usage figure | page | observed | medium |
| Objections | Migration from the current queue is not addressed, though `objections` lists it first | `objections`, entry 1 | observed | high |
| Friction | Signup asks for company size and phone | form | observed | medium |

## 3. Quick wins

| # | Change | Where on the page | Why it should help | Effort |
|---|---|---|---|---|
| 1 | Make "Start free" the one primary button; turn the demo link into text | hero | removes a competing action | under an hour |
| 2 | Match the headline to the ad: "Retries that just work for background jobs" | hero | message match with paid traffic | under an hour |
| 3 | Remove phone and company size from the form | form | fewer fields; both are collected after signup | one hour |

## 4. High-impact changes

| # | Change | Expected effect | Effort | Depends on |
|---|---|---|---|---|
| 1 | Add a "Move from your current queue" section with a three-step migration | answers the first listed objection | two days | docs team |
| 2 | Move the code sample above the fold | shows the product in the first screen | one day | design |

## 5. Test ideas

| # | Hypothesis | Variant | Primary metric | Source |
|---|---|---|---|---|
| 1 | If the headline matches the ad, signup rate rises because visitors see the promise they clicked | ad-matched headline | signup rate | `experiments.md`, landing page hero |
| 2 | If the migration section appears under the hero, trial starts rise because the first objection is answered | migration section | signup rate | `activeHypotheses`, H2 |

Design and sample size go to `artemis:ab-testing`. Skipped: a pricing section test, because the page has no pricing and the goal is signup.

## 6. Copy alternatives

| Element | Current | Alternatives | Rationale |
|---|---|---|---|
| Headline | The modern job queue platform | Retries that just work for background jobs; Run background jobs without writing retry code | matches the ad and uses the words in quotes from interview 3 |
| Primary button | Get started | Start free; Create a free queue | names the value and the price |

## Open decisions

1. Remove the demo button from the landing page entirely or keep it as a text link? Recommend: keep as a text link, since 9 percent of past paid signups booked a demo after signing up (research entry "Signup paths").
