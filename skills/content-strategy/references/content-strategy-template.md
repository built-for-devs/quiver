# Content strategy template

The skeleton every run of `content-strategy` fills. It follows the upstream Output Format (pillars, priority topics, topic cluster map) and adds the calendar, owners and distribution that the method calls for. It cites `content-distribution.md` for distribution and `headless-cms.md` when the CMS shapes the content model. Each section has four parts: Purpose, Length, Structure, Voice notes.

## Title block

- **Purpose:** says what this is, for whom and for what period.
- **Length:** 20 to 40 words.
- **Structure:** `# Content strategy: <subject>`, then one line: audience, primary goal (traffic, leads, awareness, thought leadership), date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Goal and constraints

- **Purpose:** the owner and writers see what the plan optimizes for and what limits it.
- **Length:** 80 to 160 words.
- **Structure:** the goal in one sentence, then

  | Constraint | Value | Source |
  |---|---|---|

  Rows: writers, hours per week, formats the team can produce, budget, CMS.
- **Voice notes:** values come from context, the person or `list_content`. A value the run had to assume is marked "assumed" and listed under Open decisions.

## 1a. Diagnosis

- **Purpose:** when content already exists, the owner sees why it underperforms before the plan changes it.
- **Length:** 80 to 250 words; "Not applicable: no existing content" when the blog starts from zero.
- **Structure:**

  | Symptom (random topics, flat traffic, no pillars, no hub and spoke, weak topical authority, no buyer-stage coverage, written and forgotten) | Evidence (`list_content`, `get_content_metrics`, analytics) | Cause |
  |---|---|---|

  then one line: the topical authority gap, the pillars where pieces exist without a hub.
- **Voice notes:** every symptom cites a count or a metric, or says "not on file".

## 1b. Audience notes

- **Purpose:** writers know what this audience reads and where it finds content.
- **Length:** 50 to 150 words.
- **Structure:** a bullet list: what the audience expects in a piece, the formats it uses, the community channels where it finds content.
- **Voice notes:** for a developer audience, name technical depth and practical value (working code, benchmarks, real configurations), substance over marketing language, and the developer communities (Stack Overflow, Reddit, Hacker News, GitHub discussions, Discord) the pieces are found in.

## 2. Content pillars

- **Purpose:** the strategist and writers agree on 3 to 5 content pillars, found through the product-led, audience-led, search-led and competitor-led questions.
- **Length:** 150 to 350 words.
- **Structure:**

  | Pillar | Why (customer evidence) | Subtopic clusters | Connection to the product | Buyer stages covered |
  |---|---|---|---|---|

- **Voice notes:** every pillar cites a research entry, quote or `customerLanguage` phrase. Pillars use the audience's words.

## 2a. Keyword research by buyer stage

- **Purpose:** writers see the questions and keywords for each stage of the purchase.
- **Length:** 100 to 250 words.
- **Structure:**

  | Buyer stage (awareness, consideration, decision, implementation) | Keyword or question | Modifier pattern | Volume (Treg or "not collected") | Content type | Pillar |
  |---|---|---|---|---|---|

- **Voice notes:** all four stages appear. Volume is never estimated.

## 2b. Ideation sources

- **Purpose:** the editor sees where each idea came from.
- **Length:** 60 to 150 words.
- **Structure:** `| Source (keyword data, call transcripts, survey responses, forum research, competitor analysis, sales and support input) | What it gave | Ideas it produced |`
- **Voice notes:** a source not used is listed with "not used" and the reason.

## 3. Priority topics

- **Purpose:** the editor picks what gets made first.
- **Length:** one row per piece; 200 to 500 words in total.
- **Structure:**

  | Topic or title | Searchable, shareable or both | Content type | Target keyword | Buyer stage | Customer impact (40%) | Content-market fit (30%) | Search potential (20%) | Resources (10%) | Score | Why (evidence) |
  |---|---|---|---|---|---|---|---|---|---|---|

  Score is the weighted sum of 1 to 10 factors (the Prioritizing Content Ideas scoring template). Rows are sorted so high-impact, lower-effort pieces come first, then the line: the mix of searchable and shareable pieces in the list.
- **Voice notes:** search potential reads "not collected" when no keyword source is connected; it is never estimated. Every row names a content type from the method (use-case, how-to, comparison, template, thought leadership, original data, link-earning formats).

## 4. Topic cluster map

- **Purpose:** writers see the hub and spoke structure that builds topical authority inside each pillar.
- **Length:** 100 to 400 words.
- **Structure:**

  | Pillar | Hub (pillar page) | Spokes (8 to 15 where the pillar supports it), each with its content type | Internal links (hub to spoke, spoke to hub, spoke to spoke) |
  |---|---|---|---|

  then the URL line (under `/blog`, or a dedicated hub path only for layered depth).
- **Voice notes:** a spoke without a keyword or question behind it is cut. The hub is built before the spokes.

## 5. Calendar and owners

- **Purpose:** the team sees cadence, who does what and the mix.
- **Length:** 100 to 250 words.
- **Structure:** the cadence in one line (pieces per week, from the constraints), the split (searchable, shareable, experimental; 60/30/10 as the starting ratio, with the reason for any change), then

  | Week | Piece | Format | Owner | Distribution cuts planned |
  |---|---|---|---|---|

- **Voice notes:** the cadence fits the constraints in section 1. Owners are named people or roles from Quiver.

## 6. Distribution

- **Purpose:** each flagship has a plan to be seen.
- **Length:** 100 to 250 words.
- **Structure:** one line framing each piece as brand surface area and its own launch; then the failure modes this plan avoids, named (spray-and-pray, platform dependency, the ownership paradox), with the one that applies to the current practice; then per flagship, the ORB Framework as a funnel (borrowed to rented to owned, every route ending in an owned capture) and the atomized cuts (see `content-distribution.md`):

  | Flagship | Owned | Rented | Borrowed | Cuts |
  |---|---|---|---|---|

  then the cross-links: `artemis:launch` for the ORB channel playbook, `artemis:social` for atomization.
- **Voice notes:** distribution is designed in at the creation of the piece. Posting a link once on each social platform is not a distribution plan.

## 7. Measures

- **Purpose:** the owner knows what counts as working.
- **Length:** 60 to 150 words.
- **Structure:** `| Measure | Source | Baseline | Review date |`; baseline "not collected" when no analytics adapter is connected.
- **Voice notes:** no target without a baseline.

## Open decisions

- **Purpose:** what a person chooses before the strategy is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. Every assumption the run made in place of a question is listed here.
- **Voice notes:** leave out when nothing is open. Never pad it.
