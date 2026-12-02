# Popup plan template

The skeleton every run of `popups` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). The upstream Popup Design, Multiple Popup Strategy and Test Hypotheses blocks map to sections 2, 5 and 6.

## Title block

- **Purpose:** tells a reader in one glance what this plan covers, for whom and on which pages.
- **Length:** 20 to 40 words.
- **Structure:** `# Popup plan: <page or goal>`, then one line: audience slug, date, owner, Quiver artifact link, rubric score.
- **Voice notes:** no tagline, no adjectives.

## 1. Goal and baseline

- **Purpose:** whoever builds the popups reads this to know what success is and what the numbers are before any change.
- **Length:** 80 to 160 words.
- **Structure:** one paragraph naming the goal (email capture, lead magnet, announcement, exit-intent save, feedback), then a table:

  | Metric | Baseline | Source | Date pulled |
  |---|---|---|---|

  Rows: impression rate, conversion rate, close rate, time to close, complaints. A baseline that was stated and not measured says "stated" in the Source column.
- **Voice notes:** must cite where each number came from; must not give benchmarks as if they were the workspace's own numbers.

## 2. Popup specs

- **Purpose:** the person implementing the popup tool configures each popup from one row.
- **Length:** 40 to 80 words per popup, plus the table.
- **Structure:** one table, one row per popup:

  | Popup | Type | Trigger | Who sees it | Frequency | Pages excluded |
  |---|---|---|---|---|---|

  Under it, one line per popup giving the reason the trigger was chosen over the nearest alternative.
- **Voice notes:** must name the alternative that was skipped and why; must not use a time-on-page trigger under 30 seconds without a stated reason.

## 3. Copy

- **Purpose:** the person writing or pasting copy into the tool uses it as final text.
- **Length:** 15 to 40 words per popup.
- **Structure:**

  | Popup | Headline | Subhead | CTA button | Decline link |
  |---|---|---|---|---|

  The CTA is specific ("Send me the checklist"), not generic ("Submit"). The decline link is neutral.
- **Voice notes:** must use `brandVoice` and `wordsToUse`; must not use anything in `wordsToAvoid`; must not shame the decline.

## 4. Design and mobile

- **Purpose:** a designer builds each popup without asking a question.
- **Length:** 60 to 140 words.
- **Structure:** a table, one row per popup and device:

  | Popup | Device | Format and size | Close controls | Image |
  |---|---|---|---|---|

  Followed by the accessibility checks that apply: keyboard path, focus trap, contrast, screen reader label.
- **Voice notes:** must give a mobile format for every popup (exit intent cannot be detected on mobile, so the alternative is named); must not specify a full-screen overlay on mobile.

## 5. Conflict, frequency and compliance rules

- **Purpose:** keeps two popups from stacking and keeps the site inside consent and search rules.
- **Length:** 80 to 180 words.
- **Structure:** a numbered rule list covering: which popup wins when two qualify, session and multi-day caps, exclusions (converted visitors, recent dismissals, checkout and conversion flows), consent language and privacy link, and the interstitial rule for search.
- **Voice notes:** one rule per line; each rule is testable on the live site.

## 6. Measurement and test hypotheses

- **Purpose:** the person running experiments knows what to log and what to test first.
- **Length:** 100 to 220 words.
- **Structure:** the events to log (view, form focus, submit attempt, success, close click, outside click, escape key), then:

  | Hypothesis | Change | Primary metric | Expected effect | Visitors needed per arm |
  |---|---|---|---|---|

- **Voice notes:** must state the expected effect as a range with its basis; must not list a test with no primary metric.

## Open decisions

- **Purpose:** what a person has to choose before this plan is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
