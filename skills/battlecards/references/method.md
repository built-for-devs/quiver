# Method detail

Framework detail `battlecards` loads when a step needs it.

## Stance per competitor

The stance sets how much space a card gives to each section.

| Stance | When | Card emphasis |
|---|---|---|
| win | The product wins most deals where this alternative appears | Where we win, lines, switching |
| contest | Wins and losses are mixed | Both tables, qualifying questions, traps |
| avoid | The product loses most deals against it or the buyer is outside the audience | Where we don't win, disqualifiers |

Stance comes from win-loss research entries and quotes. Count the entries in the overview. With fewer than three entries, say "thin evidence" in the stance cell.

## Response types for losses

| Type | Use when | Example |
|---|---|---|
| concede | The competitor is better for this buyer's need and the product will not close the gap | "Our reports are for engineers. If your auditors need a dashboard, Driftwatch is built for that." |
| reframe | The comparison is on the wrong axis for this buyer | "Compare when you find out, not how the dashboard looks." |
| disqualify | The buyer is an anti-persona or outside the audience | Point to a free guide and end the evaluation politely |

A reframe must use a fact that is true and checkable. If the only reframe available needs the buyer to misunderstand something, use concede or disqualify.

## Line rules

1. 25 words or fewer.
2. States what the product does, not what the competitor lacks.
3. Uses `wordsToUse` and `customerLanguage` where they fit; never anything in `wordsToAvoid`.
4. Has a proof entry beside it.
5. One idea per line.
6. Answers a competitor claim or a buyer question already in the table; does not introduce a claim of its own.

## Trap rules

A trap is a question with a true answer that favors the product. Check each:

- Would an honest buyer answer it the way the table says?
- Is the fact behind it public or in a proof point?
- Would the competitor's own seller agree with the fact?

If any answer is no, the question is removed or turned into a qualifying question.

## Competitor facts

| Allowed | Not allowed |
|---|---|
| Public pages, with the URL and the date read | Anything from a private account, shared login or leaked document |
| Buyer reports in research entries | A seller's memory with no record |
| `get_competitive_intel` output with its date | Guesses at pricing, headcount or revenue |
| Published benchmarks, with their method | Claims about security, compliance or customers without a public source |

When a needed fact is unknown, write `unknown` and add a task when sellers hit the gap repeatedly.

## Freshness

| Intel age | Treatment |
|---|---|
| 0 to 90 days | Current. The date still appears. |
| More than 90 days | Marked stale in the title block and section 9; a refresh decision is raised |
| Pricing older than 30 days | The pricing row carries the date in bold and the line "check the page before quoting" |

Never call `run_competitor_scan` from this skill. The refresh decision's action is `competitor-watch`, which runs the scan only after a yes.

## Cards for non-vendor alternatives

For an in-house script or a platform feature, the snapshot's rows change: what it is, who builds it, what it costs in engineering time (from research quotes), where it breaks. Pricing rows read "no price; cost is engineering time, see R-45". The same sections apply.
