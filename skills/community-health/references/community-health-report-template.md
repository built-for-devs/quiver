# Community health report template

The skeleton every run of `community-health` fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the reader which community, which period and what was read.
- **Length:** 20 to 40 words.
- **Structure:** `# Community health: <community>`, then one line: audience slug, period, "as of" date, reply target, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Measures

- **Purpose:** the community lead sees the period's numbers against the previous period.
- **Length:** 80 to 200 words, mostly table.
- **Structure:** one sentence on what was read (channels, threads), then a table:

  | Measure | This period | Previous period | Change | How counted |
  |---|---|---|---|---|

  Rows: threads opened, threads eligible, threads unanswered (count and share), median time to first reply, share answered first by a member, active members, new members who posted, helpers who went quiet.
- **Voice notes:** every share shows its denominator. "No comparison" where there is no previous report.

## 2. Unanswered threads

- **Purpose:** the owner sees which threads wait and what each needs.
- **Length:** 80 to 220 words, mostly table.
- **Structure:** a table:

  | Thread | Opened | Waiting (hours) | Topic | What it needs | Owner |
  |---|---|---|---|---|---|

- **Voice notes:** "what it needs" is a docs answer, an engineer or a question back to the asker.

## 3. What is being asked

- **Purpose:** shows the topics that take the community's attention.
- **Length:** 80 to 200 words, mostly table.
- **Structure:** a table:

  | Topic | Threads | Previous | Change | Answered share | Example thread |
  |---|---|---|---|---|---|

- **Voice notes:** topics use the community's own words (`customerLanguage`).

## 4. Rising topics

- **Purpose:** the research and docs owners see what to act on.
- **Length:** 60 to 200 words.
- **Structure:** a table, one row per rising topic:

  | Topic | Count and previous | What it looks like | Evidence threads | Routed to |
  |---|---|---|---|---|

  "What it looks like": docs gap, bug, comparison or request, with what in the threads shows it.
- **Voice notes:** omit the section when nothing is rising, and say so in one line.

## 5. Who is active

- **Purpose:** the community lead knows who is helping and who went quiet.
- **Length:** 60 to 160 words.
- **Structure:** a table:

  | Handle | Answers given to others | Threads started | Note |
  |---|---|---|---|

- **Voice notes:** public handles only. No scores, no employer or role guesses.

## 6. Reply drafts

- **Purpose:** the person posting each reply copies it.
- **Length:** under 90 words per draft; one per unanswered thread.
- **Structure:** a heading per thread with the link, the draft, the link the draft uses and its source (content record or supplied URL), and the task created if an engineer is needed.
- **Voice notes:** brand voice, one link, no promise of a fix or a date, no capability absent from context.

## 7. Routed

- **Purpose:** shows where each finding went.
- **Length:** 40 to 140 words.
- **Structure:** a table:

  | Finding | Went to | Link |
  |---|---|---|

  Went to: research entry, task, context proposal, ambassador-program note.
- **Voice notes:** one line per finding.

## Open decisions

- **Purpose:** what a person has to choose before this report is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
