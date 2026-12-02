# Method detail

Loaded when a step in `SKILL.md` needs the working rules.

## What makes a quote usable

| Test | Pass | Fail |
|---|---|---|
| Names an event | "we deleted the retry cron" | "it's great" |
| Contains one idea | one claim | three claims in a paragraph |
| Reads alone | clear without the interview | needs the question |
| Speaker is near the audience | a backend developer for a backend audience | a buyer for a developer audience |
| Free of `wordsToAvoid` | yes | no (paraphrase with approval, or skip) |

A quote must pass the first three. The fourth sets its rank.

## Attribution levels

| Level | Written as | Allowed when |
|---|---|---|
| Named | Name, role, company | the speaker approved all three for this use |
| Role-only | "A backend lead at a payments company" | the speaker approved a description, not a name |
| Anonymous | "A customer" | the speaker approved the words only |

The level can differ per use: a speaker may be named on the website and role-only in outbound. The pieces file the use beside the level.

## The four formats

| Format | Length | Structure |
|---|---|---|
| Proof line | 25 words or fewer | the claim and its source: "Backend teams delete their retry crons after moving to Sundial (Dara Whitlock, platform lead)." |
| Quote card | the quote (40 words or fewer) | the quote, name or descriptor, role, company, link to the source page when public |
| Mini story | 120 to 180 words | situation, what they did, what changed, the quote |
| Sales pull | the quote | the objection it answers (from `objections`), one line on when to use it |

## Trim marks

A cut is shown as an ellipsis in square brackets. Example. Original: "We ran the retry cron every five minutes, it kept double-sending, and honestly after the second week we just deleted it." Trimmed: "We ran the retry cron every five minutes [...] after the second week we just deleted it." Reordering, joining and substituting words are not trims and are not done.

## Fact check table

Before the pieces are final, each fact in a mini story gets a row.

| Fact in the piece | Research entry | Line in the entry |
|---|---|---|

A fact with no row is deleted from the piece.

## Context feed

- Phrases the audience uses that are not in `customerLanguage`: proposed as additions, each with the entry and the quote.
- A quote that contradicts a messaging claim: proposed as a `learnings` entry with the entry cited; the pieces do not use it as proof.
- Measured results with baseline and period and approval: proposed as `proofPoints`, or sent to `artemis:case-study`.

## Worked example, a thin quote

Quote: "Honestly it's just nice not to think about it." (speaker, backend developer)

- Names an event: no. Contains one idea: yes. Reads alone: yes.
- Result: fails the first test. Not used. Noted in "Set aside" with the reason, so the next run does not pick it up again.
