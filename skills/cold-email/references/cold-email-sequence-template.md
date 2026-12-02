# Cold email sequence template

The skeleton every run of `cold-email` fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**. The method behind it is in `SKILL.md`; the reference files it cites are in this folder (`personalization.md`, `frameworks.md`, `subject-lines.md`, `follow-up-sequences.md`, `deliverability.md`, `multichannel-cadence.md`, `reply-handling.md`).

## Title block

- **Purpose:** tells a reader in one glance who the sequence is for, what it asks for and who owns it.
- **Length:** 20 to 40 words.
- **Structure:** `# Cold email sequence: <segment>`, then one line: audience slug, date, owner, goal (reply, intro, meeting), Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Segment and goal

- **Purpose:** the sender confirms who is being written to and what a yes looks like before reading any copy.
- **Length:** 80 to 160 words.
- **Structure:** one sentence naming the segment, then a table:

  | Field | Value | Source |
  |---|---|---|
  | Reader (role, company type) | | context or the person |
  | Outcome wanted | | the person |
  | Problem solved for people like them | | `coreProblem`, `customerLanguage` |
  | Proof used | | `proofPoints` entry |
  | Research signals available | | research, enrichment, the person |

- **Voice notes:** every row names its source. A row with no source says "missing" and says what would fill it. No invented proof.

## 2. Personalization plan

- **Purpose:** the sender sees what each email's opening line is built from and whether it connects to the problem.
- **Length:** 80 to 200 words.
- **Structure:** a table, one row per personalization level used:

  | Level | Signal | Source | Where it appears | Connects to the problem because |
  |---|---|---|---|---|

- **Voice notes:** apply the removal test from `SKILL.md`: if the personalized opening is deleted and the email still reads the same, the row fails. State the test result in the last column.

## 3. First email

- **Purpose:** the sender picks the first-touch email to send.
- **Length:** 150 to 400 words in total across two or three variants; each body 50 to 120 words.
- **Structure:** a table, then the bodies as plain text blocks:

  | Variant | Subject (2 to 4 words, lowercase) | Framework | Word count | Ask |
  |---|---|---|---|---|

- **Voice notes:** `brandVoice` calibrated to the reader's seniority (C-suite and enterprise: ultra-brief, peer-level, understated). You and your outnumber I and we. One ask, interest-based. No links beyond one, no HTML.

## 4. Follow-up sequence

- **Purpose:** the sender sees what each touch adds and when it goes out.
- **Length:** 200 to 500 words.
- **Structure:** three to five rows, the last a breakup email:

  | Step | Send on | New angle | Subject | Body | Words |
  |---|---|---|---|---|---|

- **Voice notes:** each step stands alone and adds something the previous one lacked: a different angle, fresh proof, a useful resource. Each body is shorter than the one before it; the Words column shows the drop. Never "just checking in" or "just bumping".

## 5. Send readiness

- **Purpose:** whoever sends confirms the emails can reach an inbox and comply with the rules.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Check | Status (pass, fail, unchecked) | Evidence |
  |---|---|---|
  | Sending from a secondary domain | | |
  | SPF, DKIM, DMARC set | | |
  | Mailboxes warmed for 3 to 4 weeks | | |
  | List verified before upload, bounces under 2% | | |
  | Open and click tracking off | | |
  | Plain-text opt-out line and postal address | | |
  | EU and UK consent rules checked for this list | | |

- **Voice notes:** "unchecked" is a valid status when no adapter can confirm it; the Evidence cell then names the adapter that would confirm it (the `email` adapter for domain, authentication, warm-up and tracking rows). Each fail or unchecked row becomes a `create_task`. Never mark pass without evidence. Threshold detail lives in `deliverability.md`.

## 6. Channels and stop rule

- **Purpose:** the sender sees which channels run beside email and what stops them.
- **Length:** 60 to 150 words.
- **Structure:** a table, then one sentence stating the stop rule:

  | Channel | Step | Day | Owner |
  |---|---|---|---|

- **Voice notes:** a reply on any channel stops every channel. Say so in the sentence. Call scripts belong to `artemis:sales-enablement`.

## 7. Reply handling

- **Purpose:** whoever monitors the inbox knows what to do with each reply type.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Reply type | Answered by | Within | Next step |
  |---|---|---|---|

  Rows: positive, information request, objection, not now, referral, out of office, unsubscribe.

- **Voice notes:** positive replies get two proposed times and a booking link. State what an agent may answer alone and what goes to a person, per `reply-handling.md`.

## 8. Quality check

- **Purpose:** the reviewer confirms the five gut-checks before the decision.
- **Length:** 40 to 100 words.
- **Structure:** a table:

  | Check | Yes or no | Note |
  |---|---|---|
  | Sounds like a person wrote it | | |
  | Would you reply to it | | |
  | Every sentence serves the reader | | |
  | Personalization connects to the problem | | |
  | One low-friction ask | | |

- **Voice notes:** a no needs a note naming the line to fix.

## Open decisions

- **Purpose:** what a person has to choose before the sequence goes out.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. Every assumption the run made is listed here.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
