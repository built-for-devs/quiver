# Onboarding method detail

## Step 1: which connection path applies

| What the session shows | Path | What to tell the person |
|---|---|---|
| `get_context` returns context or "No active context version found" | Connected | "Quiver is connected to <workspace name>." |
| Quiver tools missing, a `quiver` connector listed but not signed in | Fixed URL `https://www.quivergtm.dev/api/mcp` | Open the quiver connector in Claude's connector settings, sign in, pick the workspace on the consent screen. |
| Quiver tools missing, no `quiver` connector, chat or Cowork | Custom connector | Settings, then Connectors, then Add custom connector. Name `quiver`. URL `https://www.quivergtm.dev/api/mcp`. Sign in and pick the workspace. |
| Quiver tools missing, no `quiver` connector, Claude Code | Connector by command | The one command below, then `/mcp` and sign in. |
| Tools present, every call returns 401 | Expired sign-in | Sign in again on the quiver connector. |

The Claude Code command:

```
claude mcp add --transport http quiver https://www.quivergtm.dev/api/mcp
```

Every workspace uses this one URL. When the person belongs to more than one workspace, the consent screen asks which one.

## Step 2: drafting context from the site

Pages to read, in order, stopping at five: home, pricing, docs index, about, one top blog post. Draft only the fields the site supports: `positioningStatement`, `productCategory`, `coreProblem`, `keyDifferentiators`, `icpDefinition`. Leave `customerLanguage` and `proofPoints` empty: a website is the team's own words, not a customer's, and a proof point needs evidence a person can check. Say so in one line.

Walk through each drafted field: show it, ask "Right, wrong, or missing something?", fold in the answer. Submit all fields in one `propose_context_update` call, with `source_note: "onboarding draft from <site URL>"`.

## Step 3: audience entry shape

```json
{
  "slug": "platform-engineers",
  "name": "Platform engineers",
  "who": "Engineers who own the internal developer platform at 50 to 500 person companies",
  "measuredOn": "Deploy frequency, incident count, time to provision a new service",
  "fears": "A migration that locks the database during business hours",
  "words": ["zero-downtime", "rollback", "drift"]
}
```

Slugs are lowercase kebab-case. They become the `audience` input every drafting skill takes and a tag on every artifact.

## Step 4: voice from six posts

For each of the six posts, note three things: sentence length, the stance (teaches, sells, opines), and one phrase that shows the register. The voice is what the three loved posts share and the three rejected ones lack. A trait present in only one loved post is not voice; leave it out.

`wordsToUse` come from phrases in the loved posts. `wordsToAvoid` come from phrases in the rejected posts that the team would plausibly write ("revolutionary", "seamless"). Each word cites its post in the rationale.

Rubric edits: one sure-yes line and one sure-no line per rubric, at most, and only when a post shows it directly. "Opens with the command the reader runs" is a line; "is engaging" is not.

## Step 5: integrations config

`set_integrations` takes the whole mapping for one category and tool, every value a string. Example for a CRM whose person said yes to auto-sync:

```json
{
  "category": "crm",
  "tool": "attio",
  "fields": {
    "contact.email": "email_addresses",
    "contact.name": "name",
    "company.domain": "domains",
    "company.stage": "lifecycle_stage",
    "auto_sync": "true"
  }
}
```

Settings stored in `fields` alongside the mapping, each set only from the person's own answer:

| Category | Key | Value | Read by |
|---|---|---|---|
| crm | `auto_sync` | `"true"` lets routine syncs write without a decision; absent means every sync ends in a decision | crm-sync |
| treg | `cap_usd_per_run` | USD, e.g. `"2.00"`; a Treg-backed run estimated under it runs without a decision | ai-visibility |
| ai-visibility | `cap_usd_per_run` | USD, e.g. `"1.50"`; a run on model keys or a paid Magister check estimated under it runs without a decision | ai-visibility |
| enrichment | `cap_usd_per_run` | USD, e.g. `"1.00"`; paid enrichment layers outside Treg (Dev Trace's Hunter and Tabstack) estimated under it run without a decision | enrich, enrichment-dev-trace |
| enrichment (dev-trace) | `checkout` | the Dev Trace checkout path on the host, or empty to clone it pinned as the adapter's "Install, pinned" step shows | enrichment-dev-trace |
| enrichment (dev-trace) | `paid_layers` | comma-separated `hunter`, `tabstack`, `sixtyfour`, or empty for free layers only; SixtyFour still needs a decision per lookup | enrichment-dev-trace |

Dev Trace questions, asked only when the person works where a shell exists (Claude Code or artemis-agent), one at a time: the checkout path or a pinned clone, which paid layers to allow, and the enrichment cap when any paid layer is allowed. With no answers, Dev Trace's free layers still run.

The first CRM sync and any sync past the size guard raise a decision whatever `auto_sync` says. A run with no cap set always raises a decision with its estimate.

The keys on the left are the adapter interface's fields (from the adapter's own SKILL.md). The values are the tool's field names, read from the tool. Show the person the table (interface field, tool field, example value) before writing. A field with no match is left out and named.

Which skills each category serves, for the "nothing connected" lines:

| Category | Skills that stop without it |
|---|---|
| analytics | daily-review, weekly-report, journey-metrics, experiments, content-performance |
| search-console | seo-audit, daily-review, weekly-report |
| crm | prospect-scan, revenue-influence, audience-review |
| listening | listening |
| publish | content-publish |
| social | social-publish |
| repo | change-pipeline |

## Step 6: what Treg unlocks

| Skill | With Treg | Without Treg |
|---|---|---|
| ai-visibility | ChatGPT, Claude, Gemini, Copilot and Perplexity answers with citations, plus Google AI Overviews and AI Mode; no model keys needed for the run | Only the engines the workspace has model keys for; Google engines skipped |
| seo-audit | Keyword volume, difficulty, backlinks and live SERPs behind each finding | Search Console and site checks only |
| content-strategy, competitors | SERP and keyword volume per topic | Topics ranked from context and research only |
| audience-review, audience-profile | Follower makeup of the brand's social accounts | Analytics and CRM data only |
| sponsorships | Follower and audience data per creator | Published numbers only |
| listening | Web monitoring matches | The listening connector only |
| competitor-teardown | Traffic and keyword data per competitor | Hands-on walk only |
| research-ingest | Page scraping of URLs | Pasted text and documents only |
| enrich, prospect-scan, lead-qualify | Hunter, Clearbit and other enrichment | GitHub public profiles only |

## Step 7: notifications

Quiver posts to one webhook URL per workspace when new pending decisions arrive. Slack: an incoming webhook URL from the Slack workspace's app settings. Email: the address the team's tool gives for inbound mail, when their notification tool supports it. Onboarding records which one was chosen; it does not set the URL itself.
