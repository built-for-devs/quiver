# Example: context health report for Vanecrest

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Vanecrest is an invented company: an edge function runtime that runs TypeScript handlers in 40 regions with a local emulator, sold to frontend platform teams. Its marketing lead, Hamid Sato, ran `/artemis:context-health` in Claude Code after six weeks without a review.

## Title block

# Context health: 2026-11-27

Workspace: Vanecrest · Stores: context, memory, artifacts, research · Run by Hamid Sato · Quiver: https://vanecrest.quivergtm.dev/artifacts/art_701

## 1. Counts

| Check | Context | Memory | Artifacts | Research |
|---|---|---|---|---|
| Contradictions | 2 | 1 | 1 | 0 |
| Stale facts | 2 | 0 | 1 | 0 |
| Duplicates | 1 | 1 | 1 | 0 |
| Unfiled research | 0 | 0 | 1 | 1 |

Severity 3: 3 · 2: 5 · 1: 4

## 2. Contradictions

| # | Severity | Statement A | Statement B | Where | Fix |
|---|---|---|---|---|---|
| 1 | 3 | `wordsToUse`: "serverless" | `wordsToAvoid`: "serverless" (added 2026-10-14) | context | Proposal: correct `wordsToUse`, remove "serverless" by replacing it with "edge functions" |
| 2 | 3 | Live landing page "Vanecrest for Next.js": "cold starts under 5ms" | `proofPoints`: "Median cold start 11ms across 40 regions (Sept 2026 benchmark)" | artifact art_512, context | Task: revise the landing page to the 11ms median |
| 3 | 3 | `positioningStatement`: "for frontend platform teams" | `audiences` has `backend-api-teams` only, added 2026-11-02 | context | Proposal: add a `frontend-platform` audience entry, evidence res_120 and res_124 |
| 4 | 2 | Memory m_88 (workspace): "Our main competitor is Stratus Edge." | `competitiveLandscape` lists Stratus Edge and Northpine Workers equally | memory | Decision: forget m_88; no proposal, context already holds both |

## 3. Stale facts

| # | Severity | Fact | Last evidence or change | Where | Fix |
|---|---|---|---|---|---|
| 5 | 2 | `proofPoints`: "Used by 300 teams" | Evidence dated 2025-06-30 | context | Proposal: correct the claim with the November usage export (res_131: 512 teams) |
| 6 | 2 | `activeHypotheses`: "Teams adopt the emulator before deploying" (testing) | Unchanged since 2026-07-22 | context | Task: Hamid to decide validate or invalidate with the emulator funnel by 2026-12-04 |
| 7 | 2 | Live docs-hub copy quotes the old positioning ("serverless at the edge") | Positioning changed 2026-10-14; artifact last edited 2026-09-30 | artifact art_455 | Task: revise art_455 to the current positioning |

Skipped: `brandVoice` is 14 months old but nothing contradicts it, so it is not a finding.

## 4. Duplicates

| # | Severity | Kept | Duplicate | Why the kept one | Fix |
|---|---|---|---|---|---|
| 8 | 2 | `messagingPillars`: "Deploy to 40 regions with one command" | "One command, every region" | Same meaning; the kept item names the number | Proposal: correct, replacing the duplicate with a pillar on the emulator from res_124 |
| 9 | 1 | Memory m_140: "Send Hamid drafts as plain text." | m_152: "Plain-text drafts for Hamid." | Older, recalled 9 times | Decision: forget m_152 |
| 10 | 1 | "Comparison: Vanecrest vs Stratus Edge" (art_655) | "Comparison: Vanecrest vs Stratus Edge (older copy)" (art_640) | art_655 has the October pricing and is linked from the site | Decision: archive art_640 |

## 5. Unfiled research

| # | Severity | Quote or fact | Found in | Fix |
|---|---|---|---|---|
| 11 | 1 | "We gave up on edge because we couldn't debug it locally." (Ravel Commerce, staff engineer, call 2026-11-18) | Feedback session "Ravel call notes", not in research | Decision: file as a research entry |
| 12 | 1 | The pain "can't reproduce edge bugs locally" appears in res_120, res_124 and res_127; no `customerLanguage` item covers it | research, context | Proposal: add the res_124 quote to `customerLanguage` |

Not flagged: the homepage line "Debug the edge on your laptop" is the team's copy, not customer language.

## 6. Fixes routed

| # | Route | Quiver object | Link |
|---|---|---|---|
| 1 | proposal | wordsToUse correction | https://vanecrest.quivergtm.dev/context/proposals/prp_301 |
| 2 | task | Revise "Vanecrest for Next.js" to 11ms median, due 2026-12-02 | https://vanecrest.quivergtm.dev/tasks/tsk_610 |
| 3 | proposal | audiences add frontend-platform | https://vanecrest.quivergtm.dev/context/proposals/prp_302 |
| 4 | decision | Forget m_88 | https://vanecrest.quivergtm.dev/decisions/dec_820 |
| 5 | proposal | proofPoints correction | https://vanecrest.quivergtm.dev/context/proposals/prp_303 |
| 6 | task | Decide emulator hypothesis, owner Hamid Sato, due 2026-12-04 | https://vanecrest.quivergtm.dev/tasks/tsk_611 |
| 7 | task | Revise docs-hub copy, due 2026-12-02 | https://vanecrest.quivergtm.dev/tasks/tsk_612 |
| 8 | proposal | messagingPillars correction | https://vanecrest.quivergtm.dev/context/proposals/prp_304 |
| 9 | decision | Forget m_152 | https://vanecrest.quivergtm.dev/decisions/dec_821 |
| 10 | decision | Archive art_640 | https://vanecrest.quivergtm.dev/decisions/dec_822 |
| 11 | decision | File Ravel quote | https://vanecrest.quivergtm.dev/decisions/dec_823 |
| 12 | proposal | customerLanguage add | https://vanecrest.quivergtm.dev/context/proposals/prp_305 |

## 7. Coverage

Context: all fields, 10 history versions. Memory: 23 workspace, 9 for Hamid. Artifacts: 41 live or approved listed, 6 opened in full, 4 rubrics. Research: 50 entries, 212 quotes. Sessions: 3 feedback sessions, 1 opened. Not checked: `aiVisibility` (absent from this workspace's context). Score: 27/30 (9.0/10); lowest, Coverage 4, because the session list was capped at 10.

## Open decisions

1. Forget memory m_88, "Our main competitor is Stratus Edge."? Recommend: yes; context holds both competitors.
2. Forget memory m_152, a duplicate of m_140? Recommend: yes.
3. Archive "Comparison: Vanecrest vs Stratus Edge (older copy)"? Recommend: yes; art_655 is current.
4. File the Ravel Commerce quote from the feedback session as a research entry? Recommend: yes.
