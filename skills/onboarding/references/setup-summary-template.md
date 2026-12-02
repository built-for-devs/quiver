# Setup summary template

The record onboarding saves to Quiver: what was connected, proposed, saved and left open. Each section has **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a teammate in one glance which workspace was set up, when and by whom.
- **Length:** 15 to 35 words.
- **Structure:** `# Artemis setup: <workspace>`, then one line: date, person, host (chat, Cowork or Claude Code), Quiver artifact link.
- **Voice notes:** no adjectives, no welcome line.

## 1. Connection

- **Purpose:** a teammate checks how Quiver is connected before debugging a missing tool.
- **Length:** 15 to 50 words.
- **Structure:** one line each: connector path (fixed URL or custom connector), the URL, signed in as.
- **Voice notes:** never include a key or token.

## 2. Context

- **Purpose:** the person sees which context fields were proposed and approves them in Quiver.
- **Length:** 40 to 200 words.
- **Structure:** one sentence on the path taken (Quiver drafted from site, drafted in session, or confirmed existing), then a table:

  | Field | Status | Source |
  |---|---|---|

  Status is one of: confirmed, proposed, left empty. Source names the page, the person's answer or the existing version.
- **Voice notes:** quote no field longer than one line; link to the Context page for the full text.

## 3. Audiences

- **Purpose:** every drafting skill takes an `audience` input; this lists the slugs it can use.
- **Length:** 30 to 150 words.
- **Structure:** a table:

  | Slug | Name | Who | Status |
  |---|---|---|---|

- **Voice notes:** say in one line when Quiver has one audience slot and `icpDefinition` holds it.

## 4. Voice and rubrics

- **Purpose:** the person sees what the voice was built from and which rubrics the workspace starts with.
- **Length:** 60 to 250 words.
- **Structure:** a sub-heading **Voice** with the six posts as a table:

  | Post | Loved or rejected | What it showed |
  |---|---|---|

  then a sub-heading **Rubrics** with a table:

  | Output type | Started from | Lines added | Status |
  |---|---|---|---|

- **Voice notes:** each added line is quoted exactly.

## 5. Integrations

- **Purpose:** a technical teammate sees which tool fills each adapter category and what is unmapped.
- **Length:** 40 to 200 words.
- **Structure:** a table:

  | Category | Tool | Mapped fields | Unmapped |
  |---|---|---|---|

  then one line per empty category naming the skills that need it.
- **Voice notes:** name tools, never connection secrets.

## 6. Paid data

- **Purpose:** records whether Treg is connected and what that changes.
- **Length:** 15 to 80 words.
- **Structure:** one line with the answer (connected, declined), then the skills it unlocks as a comma-separated list.
- **Voice notes:** no selling. One mention.

## 7. Notifications

- **Purpose:** records where decision notifications go.
- **Length:** 10 to 40 words.
- **Structure:** one line: channel (Slack, email, none) and where in Quiver it is set.
- **Voice notes:** never paste the webhook URL into the summary.

## 8. The agent

- **Purpose:** points a technical teammate at the agent.
- **Length:** 20 to 50 words.
- **Structure:** two sentences: what it does, where its repo is.
- **Voice notes:** no setup steps.

## Open decisions

- **Purpose:** what the person still has to do for setup to be complete.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one item per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
