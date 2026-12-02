# Sales asset template

The skeleton every run of `sales-enablement` fills, whatever the asset: deck, one-pager, objection doc, battle card, demo script, cold call script, ROI calculator spec, playbook, persona card, proposal, case study brief or win-loss report. The asset's own structure comes from `SKILL.md` and the matching upstream file (`deck-frameworks.md`, `one-pager-templates.md`, `objection-library.md`, `demo-scripts.md`, `cold-call-scripts.md`, `win-loss-analysis.md`). Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a rep in one glance which asset this is, who it is for and how fresh its facts are.
- **Length:** 20 to 40 words.
- **Structure:** `# <Asset>: <subject>`, then one line: audience slug, asset type, funnel stage, date, owner, Quiver artifact link. Battle cards and objection docs add `Last verified: <date>`.
- **Voice notes:** no tagline, no adjectives.

## 1. Brief

- **Purpose:** the person approving the asset checks that it answers the request, and a rep knows the situation it was built for.
- **Length:** 60 to 150 words.
- **Structure:** a short paragraph, then a table:

  | Field | Value |
  |---|---|
  | Asset | deck, one-pager, objection doc, battle card, demo script, cold call script, ROI spec, playbook, persona card, proposal, case study brief, win-loss report |
  | User | AE, SDR, champion or prospect |
  | Stage | prospecting, discovery, demo, negotiation or close |
  | Buyer | role, and whether economic, technical, champion, end user or blocker |
  | Motion | self-serve, inside, field or hybrid; deal size; cycle length |
  | Source of the request | the person, or the deal for a live objection |

- **Voice notes:** states the situation the asset serves, in the buyer's words from `customerLanguage`. Must not describe the product.

## 2. The asset

- **Purpose:** the rep uses it in a call, an email or a meeting without opening anything else.
- **Length:** deck 900 to 1,800 words; one-pager 150 to 300; objection doc 40 to 90 per objection; battle card 350 to 600; demo script or cold call script 500 to 900; ROI spec 200 to 400; playbook 800 to 1,500; persona card 120 to 200; proposal 600 to 1,200; case study brief 100 to 180; win-loss report 500 to 1,000.
- **Structure:** the sections the asset type requires, in the upstream order. Tables where the upstream method uses them:
  - Deck: `Slide | Headline | Body | Speaker notes`.
  - Objection doc: `Objection | Why they say it | Response | Proof | Follow-up question`.
  - Battle card: the eight parts in `SKILL.md`, each as a heading, objections as `Objection | One-line response | Proof`.
  - Demo script: `Scene | Minutes | Talk track | Interaction point`.
  - Win-loss report: `Competitor | Wins | Losses | Primary reason | n | Source`.
- **Voice notes:** reps' language over marketing's. Short bullets, bold lead-ins, no paragraph over three lines. Every sentence a rep can say aloud.

## 3. Proof and sources

- **Purpose:** the approver and any rep can trace every claim in the asset to where it came from.
- **Length:** 40 to 200 words plus the table.
- **Structure:** a table, one row per claim in section 2:

  | Claim | Source | Date | Where a rep may use it |
  |---|---|---|---|

  Sources are `proofPoints`, a research entry, a quote, a CRM export or a dated competitor page. A claim with no source moves to the hypotheses list below the table, with the evidence that would confirm it.
- **Voice notes:** competitor facts are dated and phrased as "not listed on their site", never "they don't have it". No statement of a competitor's motives as fact.

## 4. Where we lose

- **Purpose:** a rep knows which deals to qualify out or narrow, so the asset stays credible in front of a buyer.
- **Length:** 40 to 150 words.
- **Structure:** a short list of deal profiles, each with the reason and what to do instead (qualify out, narrow scope, bring in a partner).
- **Voice notes:** names the competitor or alternative that fits better in each profile. Never softens a real gap into a feature.

## 5. How to use it

- **Purpose:** the rep and the approver agree on when the asset goes out and what the rep does after.
- **Length:** 50 to 150 words.
- **Structure:** a numbered list: when to use it, what to say first, what to ask next, what to log afterward (objection and outcome, for the objection library and win-loss).
- **Voice notes:** imperative. One action per line.

## 6. Follow-ups

- **Purpose:** the work the asset exposes gets an owner.
- **Length:** 0 to 120 words.
- **Structure:** a table:

  | Task | Owner | Due | Becomes |
  |---|---|---|---|

  `Becomes` is `create_task`, `propose_context_update` or `save_research_entry`.
- **Voice notes:** imperative, dated, one owner per row. Leave the section out when nothing follows.

## Open decisions

- **Purpose:** what a person has to choose before this asset is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
