# Community health audit template

The skeleton for the Health Audit Report. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**. Metric definitions and warning signs come from the Community Health Metrics section of `SKILL.md`.

## Title block

- **Purpose:** tells a reader which community was audited, on what data and by whom.
- **Length:** 20 to 40 words.
- **Structure:** `# Community health audit: <community name>`, then one line: audience slug, date, owner, data window, data source (community adapter or export), Quiver artifact link.
- **Voice notes:** no verdict in the title.

## 1. Snapshot

- **Purpose:** the owner reads the current numbers against their benchmarks.
- **Length:** 80 to 180 words.
- **Structure:** a table:

  | Metric | Current | Benchmark | Status (healthy, watch, failing, not measured) |
  |---|---|---|---|

  Rows: DAU to MAU ratio, new member post rate within 7 days, thread reply rate, lurker ratio (joined, no post in 30 days or more), share of posts not written by staff.

- **Voice notes:** "not measured" is a valid status when no `community` adapter or export supplies the number. Never estimate a metric.

## 2. Warning signs

- **Purpose:** the owner sees which known failure patterns are present, with proof.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Warning sign | Present (yes, no, unknown) | Evidence | Where seen |
  |---|---|---|---|

  Rows: most posts from staff, questions unanswered over 24 hours, the same five people produce 80 percent or more of engagement, new members stop after the intro message.

- **Voice notes:** evidence is a count or a linked thread, not an impression.

## 3. Where members drop off

- **Purpose:** the owner finds the leaky stage before choosing a fix.
- **Length:** 100 to 220 words.
- **Structure:** a table:

  | Stage | Members | Share lost | Likely cause | Evidence |
  |---|---|---|---|---|

  Stages: joined, introduced themselves, posted once, posted again, active in the last 30 days.

- **Voice notes:** one likely cause per row, labelled "observed" or "inferred".

## 4. Diagnosis

- **Purpose:** the owner learns whether this is a launch problem, a habit problem or a community that cannot be saved.
- **Length:** 100 to 200 words.
- **Structure:** a paragraph stating the diagnosis and the model in use (`community-models.md`), then one sentence on whether the community can be saved and what would change the answer.
- **Voice notes:** say plainly when a community cannot be saved. No softening.

## 5. Top three priorities

- **Purpose:** the owner starts with three fixes, in order.
- **Length:** 120 to 250 words.
- **Structure:** a table:

  | Priority | Action | Playbook | Owner | Measure and target |
  |---|---|---|---|---|

- **Voice notes:** exactly three rows. Each action is one the owner can start this week.

## 6. Unanswered threads

- **Purpose:** the owner sees which threads need a reply and has a draft for each.
- **Length:** 0 to 300 words.
- **Structure:** a table, then the drafts:

  | Thread | Age | Asker | Draft reply |
  |---|---|---|---|

- **Voice notes:** drafts use `brandVoice` and one link at most. A draft is posted only through its own decision. Leave the section out when the `community` adapter is not connected and no export lists threads.

## Open decisions

- **Purpose:** what a person has to choose before the audit is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
