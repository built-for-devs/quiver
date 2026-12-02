# Example: Content review for Grainline

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Grainline is an invented company: a mock API server for frontend teams, driven by an OpenAPI file. Every figure below is invented for this example.

## Title block

# Content review: Stop waiting for the backend

Audience: frontend-leads · Quiver content/grn-0231 · 27 Nov 2026 · Reviewer: Artemis (reviewer pass by Tobias Nwosu) · Quiver: artifact/rev-4410

## 1. Verdict

Revise. Score 6.7 out of 10. Fix findings 1, 2 and 4 first, then rereview.

- Claim: a mock server generated from the OpenAPI file lets frontend work proceed before the backend ships.
- Reader: frontend-leads on teams that wait on another team's API.
- Action asked: install the CLI and point it at an OpenAPI file.

## 2. Scores

| Dimension | Score | One-line reason |
|---|---|---|
| Voice fit | 4 | Second person and short sentences match the three published posts; the closing paragraph turns formal |
| Vocabulary | 2 | "Seamless" appears twice; the audience says "contract" and the piece says "schema" |
| Claims | 2 | Three unsourced figures |
| Principles | 4 | Supports the pillar "Work against the contract"; no proof point cited |
| Audience fit | 5 | Examples are React fetch calls, which is this audience |
| Economy | 3 | The second section restates the first |

Total 20 of 30. No sure-no line applies.

## 3. Findings

| # | Location | Dimension | Severity | Problem | Replacement |
|---|---|---|---|---|---|
| 1 | "The cost of waiting", "Teams lose an average" | Claims | high | "40% of sprint time" has no source | source needed: a research entry or survey with this figure; otherwise cut |
| 2 | "Seamless mocking", heading | Vocabulary | high | "Seamless" is in wordsToAvoid | "Mocking from the contract" |
| 3 | "Seamless mocking", "our seamless" | Vocabulary | high | Second "seamless" | "our generated responses" |
| 4 | "How it works", "The server reads your schema" | Vocabulary | medium | Audience says "contract" (customerLanguage, R-19) | "The server reads your contract" |
| 5 | "Why it matters", first paragraph | Economy | medium | Repeats "The cost of waiting" | cut |
| 6 | "Get started", "We hope you'll consider" | Voice fit | low | Hedged and formal; published posts use imperatives | "Run `grainline init` and point it at your OpenAPI file." |

## 4. Claims check

| Claim | Class | Source | Action |
|---|---|---|---|
| Teams lose 40% of sprint time | Unsourced | none | Cut, or source needed: the survey behind it |
| Responses generated for every path in the file | Product behaviour | docs /mocking#generated, PP-3 | Keep |
| Used by 2,000 teams | Contradicted | proofPoints PP-9 says 1,400 teams | Replace with "1,400 teams" |

## 5. Vocabulary

| Term in piece | List or context term | Location | Use instead |
|---|---|---|---|
| seamless | wordsToAvoid | heading; "Seamless mocking" | mocking from the contract |
| schema | customerLanguage: contract | "How it works" | contract |

## 6. Keep

- The React `fetch` example in "How it works": it runs as written and shows the result (Audience fit).
- The opening sentence, which states the problem in the reader's words (Vocabulary, Audience fit).

## Open decisions

1. Cut the "40% of sprint time" claim or hold the post for a source? Recommend: cut it, and add the figure back only with a research entry behind it.
2. Skipped: a comparison table against two named mock tools. Reason: no competitor record holds their behaviour, so the table would be unsourced.
