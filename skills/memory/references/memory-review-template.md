# Memory reply template

What the skill prints when it recalls, remembers, forgets or lists. Each section has **Purpose**, **Length**, **Structure** and **Voice notes**. Sections with nothing to show are left out, except the title block.

## Title block

- **Purpose:** tells the person what this reply covers.
- **Length:** 4 to 15 words.
- **Structure:** `**Memory: <recall | remembered | forgot | list> for <person or workspace>**` on one line.
- **Voice notes:** no greeting.

## 1. Remembered

- **Purpose:** the person sees exactly what was stored and where.
- **Length:** 0 to 80 words.
- **Structure:** one line per memory written: `<id> · <scope> · "<fact>"`, then any duplicate skipped as `Already remembered: "<fact>"`.
- **Voice notes:** the fact as stored, word for word.

## 2. Routed to context

- **Purpose:** the person sees which statements were marketing truth and went to a proposal instead.
- **Length:** 0 to 100 words.
- **Structure:** a table:

  | What you said | Field | Proposal |
  |---|---|---|

- **Voice notes:** one line on why per row is enough: "about the audience", "about the product".

## 3. Recalled

- **Purpose:** the person sees what Artemis will apply in this session.
- **Length:** 0 to 150 words.
- **Structure:** two lists, `For you` and `For the workspace`, each line `<id> · "<fact>" · from <source>`.
- **Voice notes:** no interpretation of the memories.

## 4. All memories

- **Purpose:** the person reviews everything stored and picks what to forget.
- **Length:** 0 to 400 words.
- **Structure:** a table per scope, newest first:

  | Id | Fact | Source | Last recalled |
  |---|---|---|---|

  then a line naming any memory that reads as marketing truth.
- **Voice notes:** list every memory; never summarise them.

## 5. Forgotten

- **Purpose:** confirms what was removed.
- **Length:** 0 to 40 words.
- **Structure:** `Forgot <id> (<scope>): "<fact>".`
- **Voice notes:** one line per forget.

## Open decisions

- **Purpose:** what the person still has to confirm: a scope, a replacement, a forget.
- **Length:** 0 to 80 words.
- **Structure:** a numbered list, each a question with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
