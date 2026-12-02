# Example: Popup plan for Lintwell

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished deliverable, filled to the template, for a fully invented company. Lintwell sells a command-line linter for infrastructure config files to platform engineers.

## Title block

# Popup plan: docs and blog pages

Audience: platform-engineer · 2026-11-27 · Owner: Dara Okafor (growth) · Quiver: artifact link on save · Score 8.3/10

## 1. Goal and baseline

The goal is newsletter subscriptions from readers of blog posts and a guide download from visitors on the docs "Getting started" page. No popup runs on the docs site.

| Metric | Baseline | Source | Date pulled |
|---|---|---|---|
| Blog email popup conversion | 1.9% | analytics adapter, popup events | 2026-11-24 |
| Blog popup close within 2 seconds | 61% | analytics adapter | 2026-11-24 |
| Complaints about popups (support tags) | 7 in 90 days | support adapter | 2026-11-24 |
| Docs guide download rate | not measured | stated by Dara | 2026-11-27 |

## 2. Popup specs

| Popup | Type | Trigger | Who sees it | Frequency | Pages excluded |
|---|---|---|---|---|---|
| A: Weekly digest | Slide-in, bottom right | 60% scroll on a blog post | New visitors from search | Once per session, 14 days after a dismissal | Docs, pricing, signup |
| B: Migration checklist | Click-triggered modal | Click on "Download the checklist" | Anyone | On click only | None |
| C: Release banner | Top bar | Page load | Returning visitors | Dismissable, 10 days after dismissal, removed after 14 days | Signup |

- A uses scroll depth because a 60% scroll shows the reader finished most of the post. The time-based alternative (30 seconds) was skipped: the median blog read is 4 minutes, so 30 seconds fires before engagement.
- B is click-triggered because the checklist is gated and the visitor has already asked for it.
- C is a bar, not a modal, because a release note does not justify blocking content.

## 3. Copy

| Popup | Headline | Subhead | CTA button | Decline link |
|---|---|---|---|---|
| A | One lint rule a week, from real incidents | Five minutes on Thursdays. Unsubscribe in one click. | Send me the digest | No thanks |
| B | The Terraform 1.9 migration checklist | 14 checks we run before every upgrade. | Email me the checklist | Close |
| C | Lintwell 2.4 adds drift checks | See what changed in the release notes. | Read the notes | Dismiss |

## 4. Design and mobile

| Popup | Device | Format and size | Close controls | Image |
|---|---|---|---|---|
| A | Desktop | 360px slide-in, bottom right | X top right, "No thanks" link, Escape | None |
| A | Mobile | Bottom sheet, 30% height | X, swipe down, "No thanks" | None |
| B | Desktop | 480px modal | X, outside click, Escape | Checklist cover |
| B | Mobile | Bottom sheet, 60% height | X, swipe down | Checklist cover |
| C | Both | Full-width bar, 44px | X, 44px tap target | None |

Accessibility: the modal traps focus, returns focus to the trigger on close, labels the dialog by its headline, and meets a 4.5:1 contrast ratio.

## 5. Conflict, frequency and compliance rules

1. If A and C qualify on the same view, C shows and A waits for the next qualifying view.
2. No popup shows to a visitor who subscribed or downloaded in the last 180 days.
3. A and C never show on pricing, signup or checkout pages.
4. The subscription form links to the privacy policy and has no pre-checked boxes.
5. Nothing covers more than 30% of the viewport on mobile before the reader scrolls.

## 6. Measurement and test hypotheses

Events logged: view, form focus, submit attempt, success, close click, outside click, Escape.

| Hypothesis | Change | Primary metric | Expected effect | Visitors needed per arm |
|---|---|---|---|---|
| Scroll depth beats a delay | A at 60% scroll vs. 45 seconds | Conversion | +0.5 to +1.5 points, based on the blog baseline | 9,000 |
| Naming the deliverable lifts clicks | B headline with the version vs. generic | Click-to-submit rate | +3 to +8 points | 2,500 |

## Open decisions

1. Run popup C at all, given 7 complaints in 90 days? Recommend yes, as a bar only, and review complaints after 30 days.
2. Gate the migration checklist behind an email? Recommend yes; ungated, the download cannot be measured.
