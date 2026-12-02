# Publish record template

The skeleton printed after every `artemis:social-publish` run. One record per decision. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a reader which decision was carried out and with what outcome.
- **Length:** 15 to 40 words.
- **Structure:** `# Publish record: <platform> <post id>`, then one line: decision id, mode, outcome (done or failed), time of the run, Quiver decision link.
- **Voice notes:** no adjectives.

## 1. Approved item

- **Purpose:** the reader confirms the right post was handled.
- **Length:** 20 to 80 words.
- **Structure:** a table:

  | Field | Value |
  |---|---|
  | Artifact | |
  | Post id | |
  | Platform | |
  | Mode | |
  | Scheduled for | |
  | Opening line | |
  | Answered by and when | |

- **Voice notes:** values are copied from the decision, not paraphrased.

## 2. Preflight

- **Purpose:** the reader sees every check that ran and its result.
- **Length:** 40 to 120 words.
- **Structure:** a table:

  | Check | Result | Detail |
  |---|---|---|

- **Voice notes:** a failed check names the exact value that failed (the character count, the missing UTM, the word).

## 3. Result

- **Purpose:** the reader opens the post or sees why there is none.
- **Length:** 20 to 80 words.
- **Structure:** the result URL or the error text exactly as passed to `complete_decision`, then the distribution record status.
- **Voice notes:** one line per fact. No apology, no suggestion unless an unlock is needed, in which case one line naming the tool.

## Open decisions

- **Purpose:** what a person has to choose after a failure.
- **Length:** 0 to 60 words.
- **Structure:** a numbered list, each with the recommended answer.
- **Voice notes:** leave the section out on success.
