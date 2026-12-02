# Schema spec template

The skeleton every run of `schema` fills: the markup for one page or one page template, with the evidence that Google or another consumer supports it and the checks that prove it valid. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**. Complete JSON-LD examples by type are in `schema-examples.md`.

## Title block

- **Purpose:** tells an engineer in one glance which page this covers and what it produces.
- **Length:** 20 to 40 words.
- **Structure:** `# Schema spec: <page or template>`, then one line: URL or template path, date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Scope and current state

- **Purpose:** the engineer knows which pages are in scope and what markup already exists.
- **Length:** 60 to 150 words plus the table.
- **Structure:** a short paragraph, then a table:

  | Page or template | Primary content | Existing markup | How it was checked |
  |---|---|---|---|

  `How it was checked` is one of: rendered with the browser adapter, Rich Results Test, pasted by the person, or not checked. Never "none found" for a page that was not rendered.
- **Voice notes:** states what each page is in plain words. Must not guess at existing markup.

## 2. Feature support check

- **Purpose:** the approver sees which search appearance each type can earn, before any code is written.
- **Length:** 80 to 200 words plus the table.
- **Structure:** a table:

  | Type | Target consumer | Google feature status | Decision |
  |---|---|---|---|

  `Google feature status` cites Google's current structured data gallery or the dated announcement for a retired feature. `Decision` is implement, implement as semantic markup only, or skip, with the reason.
- **Voice notes:** separates "valid Schema.org" from "earns a Google appearance". Names the consumer when markup is kept for a retired feature. Must not promise a rich result.

## 3. Markup

- **Purpose:** the engineer copies the markup into the template.
- **Length:** 80 to 160 words of notes, plus the code blocks (no word limit on code).
- **Structure:** one subsection per page or template, each a `json` code block using `@graph` where several types share a page, followed by a table:

  | Property | Source on the page | Value rule |
  |---|---|---|

  Every property in the block appears in the table with where its value comes from.
- **Voice notes:** every property matches visible page content. Valid JSON as written: no comments, no placeholders.

## 4. Validation

- **Purpose:** the engineer and the approver know what was checked and what is still to run.
- **Length:** 40 to 120 words plus the table.
- **Structure:** a table:

  | Check | Tool | Result |
  |---|---|---|

  Rows: Schema.org Validator; Rich Results Test (supported features only); required-property errors; recommended-property warnings; match to visible content; Search Console enhancement report (when a supported feature applies).
- **Voice notes:** `Result` is pass, fail with the message, or not run with the reason. Must not mark a check passed that was not run.

## 5. Implementation notes

- **Purpose:** the engineer knows where and how to render the markup in this stack.
- **Length:** 60 to 150 words.
- **Structure:** a short list: stack, placement (`head` or end of `body`), rendering method (static partial, server-rendered component, CMS plugin), how values are populated, what to re-check when content changes.
- **Voice notes:** names the file or plugin when known. Imperative.

## Open decisions

- **Purpose:** what a person has to choose before the spec is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
