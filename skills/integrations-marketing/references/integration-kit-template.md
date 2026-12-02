# Integration kit template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance which integration this is, for whom and who owns it.
- **Length:** 20 to 40 words.
- **Structure:** `# Integration kit: <partner>`, then one line: audience, date, owner, status (beta or general), Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Facts

- **Purpose:** the owner and reviewer check what the kit is allowed to claim.
- **Length:** 80 to 200 words.
- **Structure:** one line naming the shared job in `customerLanguage`, then a table:

  | Fact | Value | Source |
  |---|---|---|

  Rows: what it does, direction, needs, setup steps (count), limits, status, maintainer, support path.
- **Voice notes:** must show an empty value as "not stated" with the source column blank; must not fill a row from inference.

## 2. Integration page

- **Purpose:** a developer deciding whether to connect the two products, or an assistant answering that question, reads it.
- **Length:** 400 to 700 words.
- **Structure:** page title; a first paragraph of 40 to 50 words; then `## What you can do`, `## Set up`, `## Limits`, `## Questions`, `## Links` in that order.
- **Voice notes:** must state what it does and for whom in the first paragraph; must copy code from the docs verbatim; must not use `wordsToAvoid` or claim anything about the partner's product without a cited source.

## 3. Announcement post

- **Purpose:** the audience reading the blog or a feed learns the integration exists and sees one use case.
- **Length:** 350 to 600 words.
- **Structure:** headline, first paragraph with status, the use case in working order, a closing paragraph with links.
- **Voice notes:** must name the status in paragraph one; must use one use case, not a feature list; must not use launch language the facts do not support.

## 4. Partner-side draft

- **Purpose:** the owner sends it to the partner's contact; the partner decides what to list.
- **Length:** 200 to 400 words.
- **Structure:** `### Message to <contact>` (what exists, what we propose, what we do in return); `### Listing blurb` (25 and 60 word versions); then a table:

  | Ask | What we offer in return | Owner on our side |
  |---|---|---|
- **Voice notes:** every ask is one sentence a partner can answer yes to; must not script the partner's own marketing beyond the blurb.

## 5. Links and tracking

- **Purpose:** whoever publishes pastes the links as written.
- **Length:** 30 to 120 words.
- **Structure:** a table:

  | Link | Appears in | Points to | Full URL with UTMs |
  |---|---|---|---|
- **Voice notes:** every row has `utm_source`, `utm_medium=integration` and `utm_campaign`.

## Open decisions

- **Purpose:** what a person has to choose before this kit is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
