# AI visibility report template

The skeleton every `run` of this skill fills. One report per set per run. Five sections in this order: score and trend, by engine, competitors and share of voice, gaps, citations. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**. Facts only.

## Title block

- **Purpose:** tells a reader which set, which run and which engines, in one glance.
- **Length:** 30 to 70 words.
- **Structure:** `# AI visibility: <set> <YYYY-MM-DD>`, then one line: audience, run id, engine path (Magister, Treg or model keys), engines run, engines skipped with the reason, prompts answered of prompts run, Quiver artifact link.
- **Voice notes:** no adjectives; skipped engines always named.

## 1. Score and trend

- **Purpose:** the person sees whether visibility moved and by how much.
- **Length:** 60 to 160 words.
- **Structure:** one sentence with the set score, named in N of M, and the change against the previous run and the run four weeks back. Then a table:

  | Group | Score | Named in | vs previous | vs four weeks back |
  |---|---|---|---|---|

  One row per group (`problem_aware`, `comparison`, `branded`) and one for the set. Then one line of closed gaps since the previous run, when any.
- **Voice notes:** must give N of M beside every rate; must say "first run" when there is no history; must not describe the change as good or bad.

## 2. By engine

- **Purpose:** the person sees which assistants name the brand and which don't.
- **Length:** 100 to 300 words.
- **Structure:** a table:

  | Engine | Score | Named in | Cited in | Excluded (no_answer, no_overview) | vs previous |
  |---|---|---|---|---|---|

  Then the shape line per engine from the answer-scoring rubric, one or two sentences each. Then, when any, a misstatements table from branded prompts:

  | Engine | Prompt | Quoted sentence | What context says |
  |---|---|---|---|

- **Voice notes:** must quote misstatements verbatim; must not speculate about why an engine behaves the way it does.

## 3. Competitors and share of voice

- **Purpose:** the person sees who the assistants name instead.
- **Length:** 80 to 220 words.
- **Structure:** a table, the brand's own row included, sorted by share:

  | Brand | Share of voice | Named first | vs previous |
  |---|---|---|---|

  Then a line listing other brands the scorer noticed that are not in `competitor_terms`, with their counts.
- **Voice notes:** must list other brands separately from known competitors; must not add them to the competitor list (that is a context proposal for `competitor-profiling`).

## 4. Gaps

- **Purpose:** the person decides which missing answers get a page.
- **Length:** 80 to 300 words.
- **Structure:** a table, ranked:

  | # | Prompt | Engines absent with a competitor named | Competitors named | Repeat | Decision |
  |---|---|---|---|---|---|

  The Decision column holds the decision number (D1, D2). Gaps left out because a slot or pending decision exists are listed in one line under the table.
- **Voice notes:** only `problem_aware` prompts; must quote the prompt exactly; leave the table out and write "No gaps this run." when there are none.

## 5. Citations

- **Purpose:** the person sees which pages the assistants trust and where to earn a mention.
- **Length:** 80 to 260 words.
- **Structure:** three short tables, ranked by citation count:

  | Ours: page | Times cited | Engines |
  |---|---|---|

  | Competitors': domain | Times cited | Engines |
  |---|---|---|

  | Third party: page | Times cited | Mentions brand | Cited on prompts |
  |---|---|---|---|

  Then the fastest wins: the third-party pages with "Mentions brand: no" cited on gap prompts.
- **Voice notes:** full URLs for pages; must not recommend outreach tactics here.

## Open decisions

- **Purpose:** the gaps a person approves for a page.
- **Length:** 0 to 200 words.
- **Structure:** the Decisions block from conventions section 9, one line per gap: `- D1 | yes_no | ai-visibility | Draft a page for '<prompt>'? | recommend: yes | reason: absent on <n> of <m> engines, <competitor> named on <k> | score: <n>/30 | evidence: <run link> | artifact: <artifact link>`.
- **Voice notes:** leave the section out when there are no gaps. Never pad it.
