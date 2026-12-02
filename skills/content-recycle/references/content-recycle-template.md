# Content recycle template

The skeleton every run of `content-recycle` fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the approver which audience, how many posts were considered and how many redrafts follow.
- **Length:** 20 to 40 words.
- **Structure:** `# Recycle batch: <audience slug>`, then one line: date, window, threshold, owner, Quiver artifact link, number of redrafts.
- **Voice notes:** no tagline, no adjectives.

## 1. Candidates

- **Purpose:** the approver sees why these posts and not others.
- **Length:** 80 to 300 words.
- **Structure:**

  | Post | Published | Metric | Evergreen | Format gap | Last recycled | Score | Kept |
  |---|---|---|---|---|---|---|---|

  Scores are the parts and the total out of 10. List every post that scored 4 or more.
- **Voice notes:** metric cells carry the number and the metric's name; "performed well" is not a metric.

## 2. Redrafts

- **Purpose:** the approver reads each new piece and decides.
- **Length:** the range for the format in `references/method.md`, per redraft.
- **Structure:** one subsection per redraft: `### <format> from "<source title>" (decision <id>)`, a table:

  | Field | Value |
  |---|---|
  | Source | content id and live URL |
  | Format | content type |
  | What is new | the one thing the source did not carry |
  | Score | out of 10 |
  | Content record | Quiver link |

  then the full text of the redraft.
- **Voice notes:** the redraft stands alone; one link to the source; no claim outside the source's evidence and `proofPoints`.

## 3. Freshness

- **Purpose:** the approver sees that the source's claims were checked.
- **Length:** 60 to 250 words.
- **Structure:**

  | Source post | Claim | Still true | Source of the check | Action |
  |---|---|---|---|---|

  Action is `keep`, or a task link for a refresh.
- **Voice notes:** one claim per row; the check source is an id or URL.

## 4. Skipped

- **Purpose:** the approver sees what was considered and left out.
- **Length:** 0 to 150 words.
- **Structure:** a list of post and format pairs with the reason.
- **Voice notes:** leave the section out when nothing was skipped.

## Open decisions

- **Purpose:** what a person has to choose before the batch is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
