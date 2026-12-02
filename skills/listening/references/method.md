# Method detail

## Qualification test

A thread is reply-worthy when all four hold.

| Test | Pass | Fail |
|---|---|---|
| Audience | The author describes a role, stack or situation inside the audience profile | Student, recruiter, vendor, bot, unknown |
| Open | The question has no accepted answer, or the top answer is wrong or incomplete | Solved and agreed |
| Fresh | Inside the window below | Archived or locked |
| Fit | The product's core capability addresses what is asked | The product would be a stretch |

Windows:

| Platform | Window |
|---|---|
| X | 3 days |
| LinkedIn | 7 days |
| Reddit | 14 days |
| Quora, YouTube | 90 days when cited by an assistant, otherwise 30 |

A cited thread (an AI assistant cited it in the latest visibility run) has no freshness limit if it is not locked.

## Ranking

| Factor | Order |
|---|---|
| Cited by an assistant | first |
| Fit with `coreProblem` | high before low |
| Recency | newer before older |
| Reach (replies, views) | larger before smaller |

Show the factors in the table, not a combined score.

## Reply rules

1. Answer the question in the first sentence.
2. Say who you are: "I work on <product>."
3. Mention the product only when it answers what was asked; otherwise answer without it.
4. Link only when asked or when the page is the answer.
5. Use `proofPoints` for any claim; no invented numbers.
6. Match the platform's length: X under 280 characters, Reddit two to five short paragraphs, LinkedIn under 120 words.
7. Never argue with a competitor's user; correct facts, once, politely.
8. No words from `wordsToAvoid`.

Worked example. Thread: "How do you replay a failed webhook without rewriting the payload?" Draft: "You can store the raw body at receipt and replay from that. Most libraries re-serialise, which changes signatures. I work on Pagewire, which keeps the raw body for 30 days and replays it with the original signature; happy to explain how it does it either way." Link omitted because none was asked for.

## Signals to research

Themes qualify as a research entry when three or more distinct authors on at least two threads state the same pain. File up to three per run: choose by author count, then by closeness to `coreProblem`.

## Cited threads

`get_visibility_history(set, 1)` returns the latest run's citations split into ours, competitors' and third party. Take third-party URLs on reddit.com, linkedin.com, youtube.com, quora.com and x.com. Each item carries the prompt that cited it; keep the prompt in the draft's context so the reply answers what the assistant's users ask.

## Deduplication

`last_seen("listening")` returns handled ids. Use the platform id plus the thread URL as the key. Write keys with `mark_seen` only after the artifact and decisions save.
