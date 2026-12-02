# Brand guidelines template

The skeleton every run of `brand-guidelines` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader which version they hold and whether it matches context.
- **Length:** 20 to 50 words.
- **Structure:** `# Brand guidelines: <company>`, then one line: mode (build or sync), date, owner, context version read, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Who we are

- **Purpose:** gives every writer the anchor the voice rests on.
- **Length:** 60 to 150 words.
- **Structure:** the `positioningStatement` in a quote block, then one line each for the audience and the problem they have, taken from context.
- **Voice notes:** quote context exactly. No new description of the company.

## 2. Voice

- **Purpose:** a writer can sound like the company without asking.
- **Length:** 200 to 500 words plus the tables.
- **Structure:** two tables.

  | Attribute | What it means | Do | Don't | Example and source |
  |---|---|---|---|---|

  Three to five rows.

  | Situation | What changes | What never changes | Published example |
  |---|---|---|---|---|

  Situations: docs, changelog, social, support, incident update, sales email.
- **Voice notes:** attributes come from `brandVoice` or are marked "derived from content, confirm". Every example is a real sentence with a link. A situation with no example says "no published example".

## 3. Vocabulary

- **Purpose:** every writer uses the same words and spells names the same way.
- **Length:** 150 to 400 words plus the tables.
- **Structure:** four tables.

  | Use | Why | Source |
  |---|---|---|

  | Avoid | Why | Use instead |
  |---|---|---|

  | Name or term | Exact form | Definition or note | Source |
  |---|---|---|---|

  | Their words | Our words | Source |
  |---|---|---|

- **Voice notes:** avoided words appear only in the Avoid table, never in prose. Names show exact casing from published content; conflicting spellings are listed with the question of which wins.

## 4. Writing rules

- **Purpose:** settles the small choices that make a document read as one voice.
- **Length:** 120 to 350 words plus the table.
- **Structure:**

  | Rule | Applies to | Source |
  |---|---|---|

  Areas: punctuation, headings, numbers, code formatting, links, person, tense.
- **Voice notes:** each rule is one checkable sentence. Source is context, observed content or the person. No rule without a source.

## 5. Examples

- **Purpose:** shows the voice and the rules in the company's own writing.
- **Length:** 200 to 500 words plus the table.
- **Structure:**

  | This | Not that | What differs | Source |
  |---|---|---|---|

  At least six rows when the corpus allows.
- **Voice notes:** "This" is a real sentence with a link. "Not that" is a counter-example of the same sentence, labelled as such. Drafted examples say "drafted example". If fewer than six real examples exist, say so in one line.

## 6. Visual rules

- **Purpose:** designers and writers apply logo, color, type and imagery consistently.
- **Length:** 100 to 350 words plus the table.
- **Structure:**

  | Area | Rule | Source | Status |
  |---|---|---|---|

  Areas: logo and clear space, logo misuse, color, type, imagery, diagrams, code blocks, screenshots.
- **Voice notes:** status is `provided`, `from asset` or `not provided`. Values (hex codes, font names, sizes) only when the source gave them. A `not provided` row names the owner to ask.

## 7. Using it by channel

- **Purpose:** a writer in one channel finds the rules that matter there.
- **Length:** 100 to 250 words plus the table.
- **Structure:**

  | Channel | Voice dial | Vocabulary notes | Rules that matter most |
  |---|---|---|---|

  Channels: docs, blog, social, email, support, sales.
- **Voice notes:** each cell points back to a section above; it adds no new rule.

## 8. Context gaps and proposals

- **Purpose:** shows where context and published work disagree, and what to propose.
- **Length:** 60 to 250 words plus the table.
- **Structure:**

  | Finding | Evidence | Context field | Proposed addition |
  |---|---|---|---|

  Findings: words used in approved content and missing from `wordsToUse`; avoided words found in published content; casing conflicts; derived attributes missing from `brandVoice`.
- **Voice notes:** every finding links the content. Proposed additions are final text and never repeat existing items. A proposal is filed only after the decision is answered yes. Leave the section out when there are none.

## 9. Changelog

- **Purpose:** shows what changed, when and why, so a reader trusts the version.
- **Length:** one row per change.
- **Structure:**

  | Date | Context fields changed | What changed here | Context version |
  |---|---|---|---|

- **Voice notes:** facts only. The first row records the build.

## Open decisions

- **Purpose:** what a person has to choose or supply before the guidelines are final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one item per line, each with the recommended answer. The first line is the `yes_no` decision to publish. Visual rules marked `not provided` follow, each with the owner.
- **Voice notes:** leave out any item that is not a real choice. Never pad it.
