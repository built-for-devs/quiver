# Link building plan template

The skeleton every run of `link-building` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). The method behind each section is in `../SKILL.md`; tactic playbooks are in `tactics.md`, outreach mechanics in `prospecting-and-outreach.md`, and the policy in `risk-policy.md`.

## Title block

- **Purpose:** tells a reader in one glance which pages the plan covers, for whom and who owns it.
- **Length:** 20 to 40 words.
- **Structure:** `# Link building plan: <target page or pages>`, then one line: audience, date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Diagnosis

- **Purpose:** the owner of the page decides whether links are the bottleneck or whether the page needs work first.
- **Length:** 150 to 350 words.
- **Structure:** one paragraph on the page check (indexed, matches intent, covers what the top results cover), then a table:

  | Target page | Query | Current position | Page-level referring domains | Outranking page 1 (domains) | Outranking page 2 (domains) | Outranking page 3 (domains) | Reading | Next step |
  |---|---|---|---|---|---|---|---|---|

  `Reading` is one of the four rows of the Step 1 table (authority gap, content or intent gap, low-competition query, foundation gap). End with the internal-link change from the strongest pages to each target.
- **Voice notes:** name the source of every count (Treg, an Ahrefs export, Search Console). When no backlink data was available, write "not measured" in the count columns. Never compare domain ratings in place of page-level counts.

## 2. Assets

- **Purpose:** the owner sees what a site could link to and what has to be built first.
- **Length:** 100 to 250 words.
- **Structure:** a table, then one line naming the asset to build first when none exists:

  | Asset | Type | URL or status | Links to which target page | Internal link in place |
  |---|---|---|---|---|

- **Voice notes:** every asset names the target page it feeds. An asset that is not near its target page is listed with the internal link that would carry authority across.

## 3. Tactic mix

- **Purpose:** the owner agrees which three or four tactics run first, and why the others do not.
- **Length:** 150 to 300 words.
- **Structure:** a table of chosen tactics, then a table of skipped ones:

  | Tactic | Target page | Why it fits | Effort (hours per week) | Owner | First action and date |
  |---|---|---|---|---|---|

  | Skipped tactic | Reason |
  |---|---|

- **Voice notes:** order by effort and quality, lowest effort and highest quality first. Skipped tactics carry a reason tied to the audience, the budget or the policy, never "not a priority". Handoffs (public-relations, directory-submissions, referrals, community-marketing) are named as skipped here with the skill that picks them up.

## 4. Prospect list

- **Purpose:** whoever does outreach has a qualified list with the page, the person and the angle for each.
- **Length:** 200 to 600 words (a table of 8 to 25 rows).
- **Structure:** a table:

  | Domain | Specific page | Tactic | Contact (name, role) | Cited by an engine for which prompt | Relevance | Real traffic | Angle | Status |
  |---|---|---|---|---|---|---|---|---|

  `Status` is one of: new, drafted, approved, contacted, replied, placed, declined. A line below the table lists domains dropped at qualification, with the reason.
- **Voice notes:** one row per page, deduplicated by domain. Pages engines cite are marked even when the site would not give a followed link. No row without a named contact or a stated way to find one.

## 5. Outreach drafts

- **Purpose:** the owner approves the copy before anyone is contacted.
- **Length:** 150 to 500 words (one draft per chosen tactic, each 50 to 120 words).
- **Structure:** for each draft: `### <tactic>`, a line with the prospect and the page it is about, then `Subject:` and the body.
- **Voice notes:** short, specific, about their page, one ask. The writer chooses the anchor text; the draft never supplies one. Written in `brandVoice`, with no word from `wordsToAvoid`. Drafts only: nothing is sent.

## 6. Risk notes

- **Purpose:** the owner decides on any tactic or purchase inside Google's link spam policy with the rule and the risk in front of them.
- **Length:** 80 to 250 words.
- **Structure:** a table:

  | Item | What Google's policy says | Risk | What the plan does |
  |---|---|---|---|

  Items cover the current link profile (past vendors, swaps, manual actions) and every proposed paid placement, marketplace, vendor or link exchange. Followed by the per-site check result for each paid site, taken from `risk-policy.md`.
- **Voice notes:** state the rule and the risk once, in facts, and leave the decision to the person. No repeated warnings. No promise of a ranking lift.

## 7. Measurement

- **Purpose:** the owner knows what moved and where the links went.
- **Length:** 100 to 250 words.
- **Structure:** a table by target page:

  | Target page | Metric | Baseline | Day 30 target | Day 90 target | Source | Cadence |
  |---|---|---|---|---|---|---|

  Metrics: new referring domains to the page, position for the target query, mentions on engine-cited pages, AI mention rate for the target prompts, outreach funnel counts, referral traffic and conversions.
- **Voice notes:** targets are tied to a baseline from a named source. Placements are reported by target page, never as one total.

## Open decisions

- **Purpose:** what a person has to choose before the plan is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
