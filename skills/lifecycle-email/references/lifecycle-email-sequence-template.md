# Lifecycle email sequence template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance which audience, stage and goal the sequence serves.
- **Length:** 20 to 40 words.
- **Structure:** `# Lifecycle email: <audience> at <stage>`, then one line: date, owner, score, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Goal and audience

- **Purpose:** the owner confirms what the sequence is meant to cause.
- **Length:** 80 to 160 words.
- **Structure:** a short paragraph naming who receives it, then a table:

  | Audience | Stage | Goal behavior | Goal event | What blocks people | Source |
  |---|---|---|---|---|---|

- **Voice notes:** one goal. "What blocks people" is in `customerLanguage`. Source cites a research entry or the tracking plan.

## 2. Trigger, exit and suppression

- **Purpose:** the person pushing the sequence sets it up correctly in the email tool.
- **Length:** 80 to 180 words.
- **Structure:** one table:

  | Rule | Definition | Event or filter | Fired by the product |
  |---|---|---|---|

  Rows: trigger, entry condition, exit event, suppression and priority, frequency cap.
- **Voice notes:** "Fired by the product" is yes, no or unknown, from the tracking plan. A "no" becomes a task.

## 3. Sequence map

- **Purpose:** the reader sees the whole sequence on one table.
- **Length:** 80 to 200 words.
- **Structure:** one table:

  | # | Send offset | Branch condition | Purpose | Link | Success event | Skipped when |
  |---|---|---|---|---|---|---|

- **Voice notes:** offsets are relative to the trigger. Every row has a purpose of one sentence. At most two branches.

## 4. Emails

- **Purpose:** the approver reads each email as the recipient will.
- **Length:** 60 to 150 words per email body, plus subject and preview.
- **Structure:** one block per email:

  | Field | Content |
  |---|---|
  | Number and send offset | |
  | Sender | |
  | Subject | |
  | Preview text | |
  | Body | |
  | Link and page | |
  | Ask | |
  | Support for claims | |
  | Type | Transactional or lifecycle marketing |

- **Voice notes:** `brandVoice`; no words from `wordsToAvoid`; one link; commands copied from the linked page; claims from `proofPoints` or the cited page.

## 5. Measures

- **Purpose:** the owner reads the sequence's results.
- **Length:** 60 to 140 words.
- **Structure:** one table:

  | Measure | Definition | Source | Target set by | Read on |
  |---|---|---|---|---|

- **Voice notes:** goal-event rate is first. Opens are never the only measure.

## 6. Test

- **Purpose:** the owner decides whether to run a test.
- **Length:** 0 to 100 words.
- **Structure:** one table:

  | Hypothesis | Variant | Measure | Notes |
  |---|---|---|---|

- **Voice notes:** at most one test. Leave the section out when none is proposed.

## 7. Compliance flags

- **Purpose:** counsel and the owner review what is required before sending.
- **Length:** 60 to 140 words.
- **Structure:** a list from the compliance checklist, each with a status.
- **Voice notes:** flag, never draft footers, consent or unsubscribe wording.

## 8. Push

- **Purpose:** the person pushing the sequence sees what the email tool needs.
- **Length:** 60 to 140 words.
- **Structure:** one table:

  | Item | Value | Status |
  |---|---|---|

  Rows: sequence name, trigger event, entry filter, exit event, sender, adapter connected.
- **Voice notes:** status is ready, task, or blocked. The decision names who will receive email.

## Open decisions

- **Purpose:** what a person has to choose before this sequence is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. The push decision is in the Decisions block.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
