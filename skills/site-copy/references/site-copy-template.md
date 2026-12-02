# Site copy template

The skeleton every page of `site-copy` fills. One document per page. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reviewer which page this is, for whom and where it stands.
- **Length:** 20 to 50 words.
- **Structure:** `# Site copy: <page name>`, then one line: path, audience slug, date, owner, page brief link, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Page job and visitor

- **Purpose:** the reviewer checks the page does one thing for one visitor.
- **Length:** 40 to 120 words plus the table.
- **Structure:**

  | Field | Value |
  |---|---|
  | Job | |
  | Primary call to action | |
  | Visitor arrives from | |
  | Visitor's question, in their words | |
  | Success measure | |

- **Voice notes:** one job, one primary call to action. The question is a quote or close to one, with a source link. The success measure is something the analytics tool can count.

## 2. Meta

- **Purpose:** controls how the page appears in search and when shared.
- **Length:** 30 to 80 words.
- **Structure:**

  | Element | Text | Characters |
  |---|---|---|
  | Title | | 60 or fewer |
  | Description | | 155 or fewer |
  | Social title | | 70 or fewer |

- **Voice notes:** the title names the page's subject in the visitor's words. No promises the page cannot keep.

## 3. Hero

- **Purpose:** the visitor knows within seconds what this is and what to do.
- **Length:** 40 to 120 words.
- **Structure:**

  | Element | Recommended | Alternate 1 | Alternate 2 |
  |---|---|---|---|
  | H1 | | | |
  | Subhead | | | |
  | Primary call to action | | | |
  | Secondary call to action | | | |

- **Voice notes:** H1 of 12 words or fewer; subhead of 30 words or fewer. The H1 states what it is and for whom, or the outcome, in the audience's words. Alternates differ in claim or angle, not in wording. Call to action is a verb and an object.

## 4. Sections

- **Purpose:** the body copy, in page order.
- **Length:** 200 to 700 words.
- **Structure:** for each section, a block:

  `### <order>. <Heading>`
  the copy
  `Proof:` the proof point or research entry beside it
  `Link or call to action:` where it leads

- **Voice notes:** each heading answers a visitor question or states a claim. Copy is specific: names, numbers with their period, real code or interface where a developer expects it. Proof sits next to the claim it supports.

## 5. Objections answered on this page

- **Purpose:** the page answers the doubts a visitor has at this point.
- **Length:** 60 to 250 words plus the table.
- **Structure:**

  | Objection | Where it is answered | Answer on the page | Proof |
  |---|---|---|---|

  Objections not answered appear with the reason and a task.
- **Voice notes:** answers are two sentences or fewer. No answer without proof; mark `open`.

## 6. FAQ

- **Purpose:** gives visitors, search engines and AI assistants direct answers.
- **Length:** 150 to 500 words.
- **Structure:** a block per question: the question as a heading, then an answer whose first sentence is complete and 60 words or fewer, then detail.
- **Voice notes:** five to eight questions taken from research, quotes, support or AI visibility prompts. Each has a source. No filler questions.

## 7. Closing call to action and links

- **Purpose:** closes the page and sends the visitor on.
- **Length:** 30 to 100 words plus the table.
- **Structure:** a closing heading and line, then:

  | Link text | Destination | Why here |
  |---|---|---|

- **Voice notes:** the closing call to action repeats the primary one. Link text describes the destination. Destinations exist in the site architecture.

## 8. Claims ledger

- **Purpose:** every claim traces to proof before anything is published.
- **Length:** one row per claim.
- **Structure:**

  | Claim or number | Where it appears | Proof point or research entry | Allowed on this page |
  |---|---|---|---|

  Allowed is `yes`, `no` or `restricted: <where>`.
- **Voice notes:** a row marked `no` is removed from the copy before the decision. Numbers carry period and method in the Claim cell.

## 9. Publishing

- **Purpose:** tells the reviewer and the carry-out exactly what a yes will change.
- **Length:** 30 to 100 words plus the table.
- **Structure:**

  | Item | Value |
  |---|---|
  | Publish adapter | connected (name) or not connected |
  | Repository | |
  | Path | |
  | Format | |
  | Pull request | none; opened only when the decision is answered yes |

- **Voice notes:** state facts. When the adapter is not connected, say which connection unlocks the pull request.

## Open decisions

- **Purpose:** what a person has to choose before this page is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The first line is the page's `yes_no` decision.
- **Voice notes:** leave out any item that is not a real choice. Never pad it.
