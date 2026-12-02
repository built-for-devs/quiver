# SMS program template

The skeleton every run of `sms` fills. Copy patterns by flow are in `sequence-templates.md`, consent and registration detail in `compliance.md`, platform comparison in `platforms.md`, WhatsApp specifics in `whatsapp.md`. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the approver in one glance which business, region and channel this plan covers.
- **Length:** 20 to 50 words.
- **Structure:** `# SMS program: <business>`, then one line: audience slug, regions, channel (SMS, MMS, WhatsApp), platform, goal, date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Compliance check

- **Purpose:** the approver sees every blocker before any copy.
- **Length:** 100 to 300 words plus the table.
- **Structure:** a table, one row per region and requirement:

  | Region | Requirement | Status | Evidence | Blocker |
  |---|---|---|---|---|

  Requirements: written consent and its disclosure, A2P 10DLC registration (US), quiet hours, STOP and HELP handling, GDPR or CASL consent, WhatsApp opt-in and templates. `Status` is met, not met or unknown; `Blocker` is yes or no.
- **Voice notes:** cites the section of `compliance.md`. An unknown status is listed with the evidence that would settle it. Must not call a requirement met without evidence.

## 2. Strategy

- **Purpose:** the owner sees which flows to build, in order, and why.
- **Length:** 100 to 250 words plus the table.
- **Structure:** a table ranked by expected return for this business model:

  | Rank | Flow | Why this rank | Consent needed | Skipped options |
  |---|---|---|---|---|

  The last column holds flows left out and the reason.
- **Voice notes:** reasons come from the goal, list size and `learnings`. Must not rank by assumption of a benchmark.

## 3. Sequence designs

- **Purpose:** the person loads each flow into the platform without asking what to write.
- **Length:** 40 to 80 words per message, plus a table per flow.
- **Structure:** one subsection per flow with a trigger line, then a table:

  | Send | Delay | Condition | Copy | Characters | Encoding | Segments | CTA and link |
  |---|---|---|---|---|---|---|---|

  Copy starts with the sender name, carries one CTA and one short link, and shows the `utm_source=sms` tag.
- **Voice notes:** `brandVoice`, no `wordsToAvoid`, claims and offers only from `proofPoints`. A discount appears only where `sequence-templates.md` allows it.

## 4. Platform recommendation

- **Purpose:** the owner picks or confirms the platform.
- **Length:** 80 to 200 words.
- **Structure:** a short paragraph and a table of the options considered:

  | Platform | Fits because | Misses because |
  |---|---|---|

- **Voice notes:** based on stack, list size and complexity from the intake. Names the missing adapter.

## 5. Measurement plan

- **Purpose:** the owner knows what proves or stops the program.
- **Length:** 100 to 250 words plus the tables.
- **Structure:** a KPI table and a test queue:

  | Metric | Baseline | Healthy range from `SKILL.md` | Stop threshold |
  |---|---|---|---|

  | Test | Variable | Primary metric | Sample note |
  |---|---|---|---|

- **Voice notes:** a baseline is "not read" when analytics was not connected. Opt-out rate has a stop threshold.

## 6. Compliance footer

- **Purpose:** the person pastes the required disclosures and keyword replies into the platform.
- **Length:** 80 to 200 words.
- **Structure:** the opt-in disclosure, the STOP reply, the HELP reply, and the footer line per sequence type.
- **Voice notes:** wording follows the templates in `compliance.md`. Names the sender and the support contact.

## Open decisions

- **Purpose:** what a person has to choose before loading the plan.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
