# Example: setup summary for Ferrowire

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Ferrowire is an invented company: an open-source schema migration tool for Postgres with a hosted control plane, sold to platform teams.

## Title block

# Artemis setup: Ferrowire

2026-11-27 · Set up by Dana Okafor (Head of Marketing) · Host: Cowork · Quiver: https://ferrowire.quivergtm.dev/artifacts/art_7k2m

## 1. Connection

Connector path: the quiver connector, fixed URL https://www.quivergtm.dev/api/mcp. Workspace picked on the consent screen: Ferrowire. Signed in as dana@ferrowire.dev.

## 2. Context

Context was empty. Dana chose the in-session draft from ferrowire.dev (home, pricing, docs index, about); the blog was skipped because its top post is a hiring announcement.

| Field | Status | Source |
|---|---|---|
| positioningStatement | proposed | Home page hero, reworded by Dana to name Postgres |
| productCategory | proposed | "Schema migrations for Postgres", Dana's answer |
| coreProblem | proposed | Docs index intro: migrations that lock tables in production |
| keyDifferentiators | proposed | Pricing page feature table, two of five kept |
| icpDefinition | left empty | Held in the audiences map instead |
| customerLanguage | left empty | A website is the team's own words; filled by research-ingest |
| proofPoints | left empty | No checkable evidence on the site |

## 3. Audiences

| Slug | Name | Who | Status |
|---|---|---|---|
| platform-engineers | Platform engineers | Own the internal platform at 50 to 500 person companies | proposed |
| backend-leads | Backend leads | Lead a product team that writes its own migrations | proposed |

Dana named a third group, data engineers. They use Ferrowire for warehouse schemas, but no messaging targets them, so they are a note under backend-leads.

## 4. Voice and rubrics

**Voice**

| Post | Loved or rejected | What it showed |
|---|---|---|
| "How we rewrote a 2TB table without a lock" (own blog) | Loved | Opens with the command; numbers in the first paragraph |
| Release notes for 3.0 (own blog) | Loved | Short sentences, every change has a before and after |
| A conference talk writeup by a customer engineer | Loved | First person, admits the failure first |
| "Migrations reimagined" (a competitor's launch post) | Rejected | "Reimagined", "seamless", no example |
| Ferrowire's own 2025 funding post | Rejected | Investor names before the product |
| A listicle on database tools | Rejected | Ranks without testing |

Proposed `brandVoice`: plain, technical, first person plural, starts from the command or the failure, numbers before adjectives. Proposed `wordsToUse`: "lock-free", "rollback", "dry run". Proposed `wordsToAvoid`: "seamless", "reimagined", "effortless".

**Rubrics**

| Output type | Started from | Lines added | Status |
|---|---|---|---|
| content-strategy | content-strategy shipped rubric | none | saved |
| copywriting | copywriting shipped rubric | Sure yes: "Opens with the command or the failure the reader recognises." | saved |
| launch-kit | launch shipped rubric | Sure no: "Names investors or funding before the change." | saved |

`cold-email` was offered and skipped: Ferrowire runs no outbound.

## 5. Integrations

| Category | Tool | Mapped fields | Unmapped |
|---|---|---|---|
| analytics | PostHog | events, funnels, UTM page results | none |
| repo | GitHub | ferrowire/ferrowire, ferrowire/site | none |
| publish | GitHub repo | ferrowire/site path content/blog | none |
| crm | Attio | contact email, name, company domain | company stage (no matching field) |

No search-console tool: seo-audit, daily-review and weekly-report run without search data. No social tool: social-publish cannot carry out a yes.

## 6. Paid data

Treg declined. Skills that would gain from it: ai-visibility (Google AI Overviews and AI Mode), seo-audit, content-strategy, competitors, listening, competitor-teardown.

## 7. Notifications

Slack, to #marketing-decisions. Set by Dana in Quiver's workspace settings under decision notifications.

## 8. The agent

The Artemis agent runs these skills on a schedule or on deploy events and carries out decisions answered on Quiver's Decisions page. Its repo is https://github.com/built-for-devs/artemis-agent; Ferrowire's platform lead, Sam Reyes, owns setting it up.

## Open decisions

1. Approve the eight context proposals on the Context page in Quiver. Recommend: approve all; edit keyDifferentiators to add the hosted control plane.
2. Connect Google Search Console. Recommend: yes, before the first weekly-report.
3. Map Attio's company stage to a custom field. Recommend: create a "Lifecycle" select in Attio, then rerun onboarding step 5.
