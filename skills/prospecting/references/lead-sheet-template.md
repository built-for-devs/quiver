# Lead sheet template

The skeleton every run of `prospecting` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). Sections 2 and 3 are the upstream chat table, "Top outreach targets" and CSV; the Demand-signal variant is noted in each section.

## Title block

- **Purpose:** tells a reader in one glance what list this is, for whom and how current it is.
- **Length:** 20 to 50 words.
- **Structure:** `# Lead sheet: <ICP or segment>`, then one line: branch, audience slug, date, owner, Quiver artifact link, rubric score, row count.
- **Voice notes:** no tagline, no adjectives.

## 1. Search parameters

- **Purpose:** the next person can rerun the search and see what it covered.
- **Length:** 60 to 140 words.
- **Structure:**

  | Parameter | Value |
  |---|---|
  | Branch | SaaS, B2B, Local SMB or Demand-signal |
  | ICP | the `icpDefinition` or audience entry used, with the disqualifiers |
  | Geography or radius | |
  | Target count and count delivered | |
  | Buying signal prioritized | |
  | Sources and tools used | |
  | Date generated | |

- **Voice notes:** the ICP is quoted from context; must not widen it to reach the target count.

## 2. The sheet

- **Purpose:** the person filing leads reads one row per prospect and sees why it is on the list.
- **Length:** one row per lead, 15 to 40 words in "why it's a prospect".
- **Structure:** SaaS and B2B (25 rows or fewer in chat; the CSV is attached above that):

  | Score | Company | Industry | Size | Signal | Contact | Email status | Source | Confidence |
  |---|---|---|---|---|---|---|---|---|

  Local SMB (15 rows or fewer):

  | Score | Business | Category | Area | Website status | Website or social | Phone | Why it's a prospect | Confidence |
  |---|---|---|---|---|---|---|---|---|

  Demand-signal:

  | Prospect | Source and date | Pain or timing signal | Observed or inferred | Demand-fit score (0 to 100) | Stage | Why now | Channel |
  |---|---|---|---|---|---|---|---|

  Score is Hot, Warm, Cold or Skip for the first two branches. Every Hot row has a verified contact and at least one source URL.
- **Voice notes:** Confidence "High" means two independent sources; the signal column states what happened and when; must not label a row Hot with no signal.

## 3. Top outreach targets

- **Purpose:** the person who writes the outreach starts with the three to five leads most likely to reply.
- **Length:** 15 to 35 words per lead.
- **Structure:** a numbered list of the top three to five leads, each with one sentence on why to reach it first. Demand-signal runs add a seven-day manual outreach plan and one drafted opener per top prospect, under 90 words each, marked "draft, not sent".
- **Voice notes:** the reason cites the signal and its date; must not draft outreach for a lead the sheet scores Cold.

## 4. Excluded and invalid

- **Purpose:** shows what was removed so nobody re-adds it.
- **Length:** 40 to 120 words.
- **Structure:**

  | Company or contact | Reason removed | Evidence |
  |---|---|---|

  Reasons: failed email verification, duplicate, already in the crm, disqualifier hit, closed business, personal-distress context.
- **Voice notes:** failed emails are listed in this table, never in section 2.

## 5. Sources and lineage

- **Purpose:** supports consent and audit records for every contact.
- **Length:** 40 to 140 words.
- **Structure:**

  | Source URL | Date captured | Lead rows it supports | Terms checked |
  |---|---|---|---|

- **Voice notes:** state which sources were prohibited and skipped (bulk LinkedIn and bulk Google Maps extraction); must not list a source whose terms were not checked.

## 6. Open questions

- **Purpose:** what the person should look at because it could not be verified.
- **Length:** 0 to 100 words.
- **Structure:** a short list, each line naming the lead and what is unverified.
- **Voice notes:** leave empty when nothing is open.

## Open decisions

- **Purpose:** what a person has to choose before this sheet is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
