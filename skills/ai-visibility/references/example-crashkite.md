# Example: AI visibility report for Crashkite

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Crashkite is an invented company: a crash-reporting SDK and dashboard for mobile teams shipping React Native and native iOS and Android apps. Its audience slug is `mobile-leads` (mobile tech leads at companies with 5 to 40 engineers). Competitors in its Quiver list: Crashbeacon and Faultline. Every figure below comes from the recorded run.

## Title block

# AI visibility: mobile-crash-reporting 2026-11-23

Audience: mobile-leads · Run: run_7d41c2 · Path: Treg · Engines: ChatGPT, Claude, Gemini, Perplexity, Google AI Overviews, Google AI Mode · Skipped: none · Answered: 169 of 192 · Owner: Priya Raman · Quiver: quivergtm.dev/a/art_51c0e9

## 1. Score and trend

Set score 34.9, named in 76 of 169 answered prompts. Up 2.6 on the previous run (2026-11-16) and up 6.4 on the run four weeks back (2026-10-26). Engines were the same in all three runs.

| Group | Score | Named in | vs previous | vs four weeks back |
|---|---|---|---|---|
| problem_aware | 11.4 | 13 of 81 | +2.1 | +4.0 |
| comparison | 39.6 | 30 of 54 | +3.4 | +9.8 |
| branded | 83.5 | 33 of 34 | +2.6 | +6.5 |
| Set | 34.9 | 76 of 169 | +2.6 | +6.4 |

Closed since the previous run: pa-06 "How do I see which app version introduced a crash?" (now named on 4 of 6 engines).

## 2. By engine

| Engine | Score | Named in | Cited in | Excluded (no_answer, no_overview) | vs previous |
|---|---|---|---|---|---|
| Perplexity | 47.5 | 19 of 32 | 15 | 0, 0 | +4.2 |
| ChatGPT | 34.1 | 14 of 32 | 9 | 0, 0 | +3.0 |
| Google AI Mode | 33.0 | 14 of 30 | 9 | 2, 0 | +1.1 |
| Gemini | 31.8 | 13 of 32 | 8 | 0, 0 | +2.6 |
| Claude | 30.2 | 12 of 32 | 6 | 0, 0 | +2.9 |
| Google AI Overviews | 28.6 | 4 of 11 | 3 | 0, 21 | +0.4 |

Perplexity names Crashkite on every branded prompt and on 4 problem-aware prompts, and cites the React Native setup page most. ChatGPT and Claude name it on comparison prompts when Crashbeacon is in the prompt, rarely otherwise. Google AI Overviews showed an overview on 11 of 32 queries; the 21 without one are excluded. Gemini hedges on 5 of its 13 mentions ("a newer option").

| Engine | Prompt | Quoted sentence | What context says |
|---|---|---|---|
| Gemini | br-03 "How much does Crashkite cost?" | "Crashkite starts at $49 per month for small teams." | `proofPoints`: free up to 10,000 events a month; paid plans from $29 |

## 3. Competitors and share of voice

| Brand | Share of voice | Named first | vs previous |
|---|---|---|---|
| Crashbeacon | 61% | 80 | -1 pt |
| Faultline | 44% | 27 | 0 pt |
| Crashkite | 45% | 34 | +2 pt |

Other brands noticed, not in `competitor_terms`: Stackwren (17 answers), Pinhole (6 answers). Adding either to the competitor list is a call for `competitor-profiling`, not this report.

## 4. Gaps

| # | Prompt | Engines absent with a competitor named | Competitors named | Repeat | Decision |
|---|---|---|---|---|---|
| 1 | pa-04 "How do I symbolicate iOS crash reports from a CI build?" | 5 of 5 answered | Crashbeacon (5), Faultline (2) | yes | D1 |
| 2 | pa-09 "Why does my React Native app crash only on some Android phones?" | 5 of 6 | Crashbeacon (5) | no | D2 |
| 3 | pa-12 "Cheapest way to get crash alerts in Slack for a mobile app" | 4 of 5 answered | Faultline (3), Crashbeacon (2) | yes | D3 |
| 4 | pa-02 "How do I track ANRs on Android without the Play Console?" | 2 of 6 | Crashbeacon (2) | no | D4 |

Left out: pa-07 "Crash-free sessions benchmark for mobile apps" already has a calendar slot (content_22af, owner Priya Raman). pa-15 is absent on one engine only, below the two-engine line.

## 5. Citations

| Ours: page | Times cited | Engines |
|---|---|---|
| https://docs.crashkite.dev/react-native/setup | 19 | 6 |
| https://crashkite.dev/pricing | 8 | 4 |
| https://crashkite.dev/blog/anr-vs-crash | 6 | 3 |

| Competitors': domain | Times cited | Engines |
|---|---|---|
| crashbeacon.io | 52 | 6 |
| faultline.dev | 28 | 5 |

| Third party: page | Times cited | Mentions brand | Cited on prompts |
|---|---|---|---|
| https://rnfieldnotes.com/posts/android-only-crashes | 10 | no | pa-09, pa-02 |
| https://iosbuildlog.dev/dsym-upload-in-ci | 8 | no | pa-04 |
| https://androidinternals.blog/anr-guide | 5 | yes | pa-02 |

Fastest wins: rnfieldnotes.com/posts/android-only-crashes (cited 10 times on two gap prompts, no mention of Crashkite) and iosbuildlog.dev/dsym-upload-in-ci (cited 8 times on gap 1).

## Open decisions

- D1 | yes_no | ai-visibility | Draft a page for 'How do I symbolicate iOS crash reports from a CI build?'? | recommend: yes | reason: absent on 5 of 5 answered engines, Crashbeacon named on all 5, second run in a row | score: 27/30 | evidence: quivergtm.dev/visibility/run_7d41c2 | artifact: quivergtm.dev/a/art_51c0e9
- D2 | yes_no | ai-visibility | Draft a page for 'Why does my React Native app crash only on some Android phones?'? | recommend: yes | reason: absent on 5 of 6 engines, Crashbeacon named on 5 | score: 27/30 | evidence: quivergtm.dev/visibility/run_7d41c2 | artifact: quivergtm.dev/a/art_51c0e9
- D3 | yes_no | ai-visibility | Draft a page for 'Cheapest way to get crash alerts in Slack for a mobile app'? | recommend: yes | reason: absent on 4 of 5 answered engines, Faultline named on 3; free tier in proofPoints answers it | score: 27/30 | evidence: quivergtm.dev/visibility/run_7d41c2 | artifact: quivergtm.dev/a/art_51c0e9
- D4 | yes_no | ai-visibility | Draft a page for 'How do I track ANRs on Android without the Play Console?'? | recommend: no | reason: absent on 2 of 6 only, and the existing post /blog/anr-vs-crash covers it; a section added there is cheaper | score: 27/30 | evidence: quivergtm.dev/visibility/run_7d41c2 | artifact: quivergtm.dev/a/art_51c0e9
