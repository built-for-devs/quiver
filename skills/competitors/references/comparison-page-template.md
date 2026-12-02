# Comparison page template

The skeleton every run of `competitors` fills for a page: singular alternative, plural alternatives, you vs competitor, or competitor vs competitor. It builds on `templates.md` (section wording blocks) and `content-architecture.md` (the centralized competitor data). Each section has four parts: Purpose, Length, Structure, Voice notes.

## Title block

- **Purpose:** tells a reader and the publisher which page this is and where it goes.
- **Length:** 30 to 60 words.
- **Structure:** `# <Format>: <page title>`, then one line: format by name (singular alternative, plural alternatives, you vs competitor, competitor vs competitor), target keyword, URL path, audience, date, owner, Quiver artifact link; then meta title (60 characters or fewer) and meta description (155 characters or fewer).
- **Voice notes:** the keyword appears once in the title and once in the description. No tagline.

## 1. TL;DR

- **Purpose:** a scanner decides in ten seconds whether to read on.
- **Length:** 40 to 80 words.
- **Structure:** directly under the title block, before any other section. The TL;DR block from `templates.md`: what the competitor does well, where it struggles, who each option is for.
- **Voice notes:** names a strength of the competitor. No superlatives about us.

## 2. Who it's for

- **Purpose:** an evaluator sees which option fits their situation.
- **Length:** 100 to 200 words.
- **Structure:**

  | Choose | If | Because | Source |
  |---|---|---|---|

  One row for the competitor, one for us (or one per alternative on a roundup).
- **Voice notes:** honest about our limits. Uses `customerLanguage` for the situations.

## 2b. Why <us> (omit on a neutral competitor vs competitor page)

- **Purpose:** the reader sees where our product fits and what sets it apart, stated once and sourced.
- **Length:** 80 to 180 words.
- **Structure:**

  | Differentiator | What it means for this audience | Proof | Source |
  |---|---|---|---|

  Rows come from `keyDifferentiators`; proof only from `proofPoints` or a cited source.
- **Voice notes:** placed prominently but after the TL;DR. Names the situation where the competitor is the better choice.

## 3. Paragraph comparisons

- **Purpose:** explains why each difference matters, beyond a table.
- **Length:** 250 to 500 words.
- **Structure:** one short paragraph per dimension (for example setup, workflow, integrations, support), each ending in a bottom line.
- **Voice notes:** no claim about the competitor without a row in the evidence table (section 7).

## 4. Feature comparison

- **Purpose:** a table for readers who compare line by line.
- **Length:** 80 to 200 words plus the table.
- **Structure:**

  | Capability | Competitor | Us | How we know (source, date) |
  |---|---|---|---|

  Competitor cells are "yes", "not listed on <page> (as of <date>)" or "no, per <docs or trial> (as of <date>)".
- **Voice notes:** a cross appears only when docs or a trial confirm the absence. Otherwise "not listed" with a date, or the row is dropped.

## 5. Pricing comparison

- **Purpose:** a buyer sees cost for a sample team.
- **Length:** 80 to 180 words plus the table.
- **Structure:**

  | Tier | Competitor price | Our price | What is included | Sample cost (team size named) | As of |
  |---|---|---|---|---|---|

- **Voice notes:** every competitor price carries an as-of date. "No public pricing" is stated as that.

## 6. Migration

- **Purpose:** a switcher sees what moves and what is rebuilt.
- **Length:** 100 to 220 words.
- **Structure:** what transfers, what needs reconfiguration, support offered, a switcher quote only from `list_quotes` or research.

  | Step | What happens | Time or effort | Source |
  |---|---|---|---|

- **Voice notes:** no quote or timing that is not in Quiver.

## 7. Evidence table

- **Purpose:** the reviewer checks every competitor claim before publication.
- **Length:** one row per claim; 40 to 250 words in total.
- **Structure:**

  | Claim | Page section | Source URL | Checked on | Status (observed, confirmed absent, hypothesis) |
  |---|---|---|---|---|

- **Voice notes:** motive is never a claim. Fact, interpretation and recommendation are in separate rows.

## 8. Competitor data

- **Purpose:** the single source for every page that mentions this competitor.
- **Length:** 150 to 400 words in the structure from `content-architecture.md`.
- **Structure:** positioning, audience, tiers, feature ratings, strengths, weaknesses, best for, not ideal for, common complaints, migration notes, each with source and date.
- **Voice notes:** saved separately; updated first when a fact changes.

## 9. Page set plan (only when more than one page is requested)

- **Purpose:** the owner orders the pages.
- **Length:** 60 to 200 words.
- **Structure:** `| Page | Format | Target keyword | Search volume | Priority | Internal links to |`; volume is "not collected" when `treg` is not connected.
- **Voice notes:** priority follows search volume where known, then sales demand.

## 10. FAQ and CTA

- **Purpose:** closes the page and supplies the FAQ schema text.
- **Length:** 100 to 250 words.
- **Structure:** three to six questions with answers, then one call to action.
- **Voice notes:** each answer repeats only claims from the evidence table.

## 10b. Monetization (neutral publisher pages only)

- **Purpose:** a review site or other unaffiliated publisher sees how the page earns without biasing the comparison.
- **Length:** 40 to 120 words.
- **Structure:** `| Placement | Model (affiliate link, sponsored slot, newsletter capture) | Disclosure wording |`.
- **Voice notes:** affiliate links go to both products or neither. The disclosure sits above the first link.

## Open decisions

- **Purpose:** what a person chooses before the page is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. Every assumption the run made (format, keyword, a figure the person supplied) is listed here, with the verification task id where one was created.
- **Voice notes:** leave out when nothing is open. Never pad it.
