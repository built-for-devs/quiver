# Programmatic SEO plan template

The skeleton every run of `programmatic-seo` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). Sections 1 and 2 are the upstream Strategy Document; section 3 is the upstream Page Template; sections 4 to 6 carry the implementation framework and the quality checks.

## Title block

- **Purpose:** tells a reader in one glance what page set this plans, for whom and how large it is.
- **Length:** 20 to 50 words.
- **Structure:** `# Programmatic SEO plan: <pattern>`, then one line: audience slug, date, owner, Quiver artifact link, rubric score, planned page count.
- **Voice notes:** no tagline, no adjectives.

## 1. Opportunity analysis

- **Purpose:** the approver decides whether the page set is worth building.
- **Length:** 150 to 300 words.
- **Structure:** a paragraph naming the pattern, its variables and the playbook (from the 12 in `SKILL.md`), then:

  | Pattern | Variables | Combinations | Aggregate monthly volume | Head versus long tail | Source and date |
  |---|---|---|---|---|---|

  Then a competitor table:

  | Who ranks now | Page type | What their page offers | Can this site beat it, and why |
  |---|---|---|---|

- **Voice notes:** when volume data is unavailable (no Treg), the column reads `unavailable` and the sizing uses Search Console impressions; must not estimate volume.

## 2. Data and uniqueness

- **Purpose:** the data owner confirms each page has something no other page has.
- **Length:** 120 to 260 words.
- **Structure:**

  | Data field | Source (first-party, licensed, public) | Owner | Refresh cadence | What it adds to the page |
  |---|---|---|---|---|

  Then one paragraph on conditional content: which sections appear or change by data, and what original analysis each page carries.
- **Voice notes:** must state which pages will be noindexed for thin data; must not rely on a swapped variable as the unique element.

## 3. Page template

- **Purpose:** the person building the template implements it without a question.
- **Length:** 150 to 350 words.
- **Structure:**

  | Element | Specification |
  |---|---|
  | URL structure | |
  | Title template | |
  | Meta description template | |
  | H1 | |
  | Content outline | |
  | Unique intro rule | |
  | Schema markup | |
  | CTA by intent | |

  Then a worked example: one page's real title, meta and intro from real data.
- **Voice notes:** the worked example uses `brandVoice` and avoids `wordsToAvoid`; must not use placeholder text in the example.

## 4. Internal linking and indexation

- **Purpose:** keeps pages reachable and crawlable.
- **Length:** 100 to 220 words.
- **Structure:** a short description of the hub-and-spoke model (hub page, spokes, cross-links), then:

  | Page type | Sitemap | Index or noindex rule | Linked from |
  |---|---|---|---|

- **Voice notes:** state the crawl budget concern and how the batch size addresses it.

## 5. Build platform and rollout

- **Purpose:** engineering and marketing agree where the pages live and in what order they ship.
- **Length:** 100 to 220 words.
- **Structure:** platform choice with the reason and the alternative skipped (see `implementation-platforms.md`), then:

  | Batch | Page count | Selection rule | Success check | Owner |
  |---|---|---|---|---|

- **Voice notes:** the first batch is small enough to read every page; must not schedule a full release before the first batch indexes.

## 6. Quality checks and monitoring

- **Purpose:** the reviewer verifies before launch and tracks after.
- **Length:** 100 to 220 words.
- **Structure:**

  | Check | Pass criterion | Result (pass, fail, not checked) |
  |---|---|---|

  Rows: unique value per page, search intent match, unique titles and metas, heading structure, schema, page speed, orphan pages, sitemap, crawlability, noindex conflicts. Then a monitoring line: indexation rate, rankings, traffic, engagement, conversion, and the warnings to watch.
- **Voice notes:** a check not run is marked "not checked", never pass.

## Open decisions

- **Purpose:** what a person has to choose before this plan is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
