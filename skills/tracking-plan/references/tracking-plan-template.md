# Tracking plan template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance which product the plan covers, for whom and who owns it.
- **Length:** 20 to 40 words.
- **Structure:** `# Tracking plan: <product>`, then one line: audience, date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Questions the data must answer

- **Purpose:** the owner and the engineers use it to agree what is worth measuring.
- **Length:** 120 to 280 words.
- **Structure:** one table, one row per stage in scope:

  | Stage | Question | Decision it informs | Owner | Source of the question | Events that answer it |
  |---|---|---|---|---|---|

- **Voice notes:** questions are answerable with a number. Source cites a hypothesis, a learning or a research entry. No event appears in section 3 without a row here.

## 2. Milestones

- **Purpose:** everyone uses it to share one definition of each stage.
- **Length:** 100 to 220 words.
- **Structure:** one table:

  | Stage | Milestone event | Definition | Fires where | Client or server |
  |---|---|---|---|---|

- **Voice notes:** First Value is the first working result in the audience's words. Definitions are checkable from the event alone.

## 3. Events

- **Purpose:** engineers implement from it and analysts query from it.
- **Length:** 200 to 500 words.
- **Structure:** one table:

  | Event | Trigger | Required properties | Optional properties | Surface | Client or server | Status | Owner |
  |---|---|---|---|---|---|---|---|

- **Voice notes:** names follow the naming rules in method.md. Status is live, needs a change, or missing, from the audit.

## 4. Properties and identity

- **Purpose:** engineers use it to keep properties and identities consistent.
- **Length:** 120 to 300 words.
- **Structure:** a table, then the identity rules as a list:

  | Property | Type | Allowed values | On events |
  |---|---|---|---|

- **Voice notes:** state how anonymous visitor, user and account link. State what is never stored: emails, tokens, code.

## 5. UTM convention

- **Purpose:** everyone who writes a link uses it.
- **Length:** 100 to 220 words.
- **Structure:** a table, then the first-touch and last-touch rule:

  | Parameter | Rule | Allowed values or format | Example |
  |---|---|---|---|

- **Voice notes:** campaign values match Quiver campaign slugs. Source and medium come from a fixed list.

## 6. Dashboards

- **Purpose:** the team uses it to know what will be built and for whom.
- **Length:** 100 to 220 words.
- **Structure:** one table:

  | Dashboard | Audience | Question | Charts | Events used | Built by |
  |---|---|---|---|---|---|

- **Voice notes:** each dashboard answers a question from section 1.

## 7. Audit of live events

- **Purpose:** the analyst uses it to see what is firing now and what to retire.
- **Length:** 120 to 300 words.
- **Structure:** a line stating the period and the volume threshold used, then a table:

  | Live event | Volume | In the plan | Problem | Action |
  |---|---|---|---|---|

- **Voice notes:** every row comes from the `analytics` read. Say how many events were read.

## 8. Implementation tasks

- **Purpose:** engineers use it to ship and verify each event.
- **Length:** 120 to 300 words.
- **Structure:** one table:

  | Event | Fires in | Owner | Verification | Task |
  |---|---|---|---|---|

- **Voice notes:** verification states the action to trigger the event and the query that confirms it. Fires in is the engineer's answer.

## 9. Privacy flags

- **Purpose:** counsel and the owner use it to review consent and retention.
- **Length:** 60 to 140 words.
- **Structure:** a list: consent, telemetry opt-out, region rules, retention, each with status.
- **Voice notes:** flag, never draft.

## Open decisions

- **Purpose:** what a person has to choose before this plan is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
