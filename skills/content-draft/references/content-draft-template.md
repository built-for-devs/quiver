# Content draft template

The skeleton every run of `content-draft` fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the approver in one glance what the piece is, for whom and from which slot.
- **Length:** 20 to 40 words.
- **Structure:** `# Content draft: <post title>`, then one line: audience slug, format, calendar slot or "off-calendar", date, owner, Quiver content link.
- **Voice notes:** no tagline, no adjectives.

## 1. Brief

- **Purpose:** the approver and the next drafter check that the piece aims at the right reader and asks one thing of them.
- **Length:** 80 to 160 words.
- **Structure:** a table, then one sentence on overlap:

  | Field | Value |
  |---|---|
  | Reader | audience slug and the reader's question in their own words |
  | Thesis | one sentence a reader could disagree with |
  | Pillar | pillar name from the content strategy |
  | Journey stage | one of the seven stages |
  | Next step | the single action and its link |
  | Target length | word range for the format |

  Then: the published posts compared for overlap and why this one does not repeat them.
- **Voice notes:** must use `customerLanguage` in the reader row; must not describe the product in the brief.

## 2. Draft

- **Purpose:** the text a reader will read, ready to publish after approval.
- **Length:** the range for the format in `references/method.md`.
- **Structure:** a front-matter table (`title`, `slug`, `description` of 120 to 155 characters, `tags`, `audience`), then the body with headings in sentence case. Code blocks run as written. One link for the next step.
- **Voice notes:** must follow `brandVoice` and use `wordsToUse`; must not contain any `wordsToAvoid` term, an unsourced figure, an em dash or a closing summary that repeats the post.

## 3. Evidence

- **Purpose:** the approver checks any claim in under a minute.
- **Length:** 40 to 200 words, as a table.
- **Structure:**

  | Claim | Source | Used in section |
  |---|---|---|

- **Voice notes:** one claim per row; the source is an id or URL, never "internal".

## 4. Gaps

- **Purpose:** shows what the draft left out because it had no source.
- **Length:** 0 to 100 words.
- **Structure:** a list, each item with the task link created for it.
- **Voice notes:** leave the section out when empty.

## Open decisions

- **Purpose:** what a person has to choose before the piece is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
