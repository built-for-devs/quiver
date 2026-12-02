---
name: prospect-scan
description: "When the person wants to find teams that fit the audience and have shown a public sign of the problem, and put them in the CRM with the evidence. Also use when they say 'find us prospects', 'which companies should we go after', 'who is hiring for the thing we solve', 'build a target account list', 'who uses our competitor', or 'scan for teams like our best customers'. For writing to a prospect, see outreach and cold-email. For profiling a signup, see enrich. For accounts already using the product, see pql."
metadata:
  artemis-inputs: "audience, signal types, batch size, exclusions"
  artemis-reads: "positioning, audience, objections, switchingDynamics"
  artemis-pulls: "research, competitors"
  artemis-writes: "artifact, decision"
  artemis-adapters: "crm, enrichment, treg (optional)"
  artemis-output-type: "prospect-scan-list"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Prospect scan

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

This skill can run on a schedule as well as on request. It follows the silent rule (conventions, section 7).

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry, `objections`, `switchingDynamics` (what makes a team move).
2. **Lists.** `list_research_entries` filtered to the audience, for how the problem shows up in their own words. `list_competitors` and `get_competitor` for the competitors whose public customer lists or integrations are readable.
3. **Memory.** `recall(query: "prospect scan", scope: "me")` and `recall(query: "prospect scan", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `prospect-scan-list` (conventions, section 5). When there is none, offer the shipped one in `references/prospect-scan-rubric.md`.
5. **Adapters.** The `crm` adapter finds existing records and, on a yes, upserts a company. The `enrichment` adapter profiles a company from public sources. Both are required: when either is missing, stop and say "This step needs crm (Attio, HubSpot, Airtable, Folk or a Notion database) and enrichment (GitHub public is free). Connect them and run again." Treg is optional; connected, it adds web monitoring for job posts, funding news and competitor mentions, and company data. Without it, the scan covers the company's own site and public GitHub, and the coverage line says what Treg would have added.
6. **Questions.** Ask only what Quiver didn't answer: the exclusion list (customers, partners, competitors, do-not-contact), the batch size and the signal types worth chasing. Confirm context in one line: "Context says the audience is ML platform engineers at companies running models in production. Scan for those teams?"

## Method

Load `references/method.md` for the signal table, the scoring and the CRM fields.

1. **Write the fit rules.** From the audience entry and `switchingDynamics`: must-haves (role, stack, size, a running production system), signals that raise fit, and disqualifiers. Cite the context field for each rule.
2. **Choose signals.** Public and citable only: a job post that names the problem or stack, a public repository using a related tool or a competitor's SDK, an engineering post or postmortem describing the problem, a conference talk, a published competitor customer list, a funding announcement. Each signal carries a URL and a date. LinkedIn is never scraped.
3. **Scan.** Through the `enrichment` adapter and Treg when connected. Record how many sources were queried and how many candidates each returned.
4. **Remove what is excluded.** Look up each candidate domain with the `crm` adapter. Drop existing customers, partners, competitors and the exclusion list. A candidate already in the CRM as a prospect is listed separately, with its stage, and is not proposed again.
5. **Require evidence.** A prospect needs at least two independent signals (different sources), at least one about the problem rather than only the stack, both dated inside the recency window the person sets. A candidate with less is counted as rejected.
6. **Score and rank.** Fit 0 to 2, signal strength 0 to 3, recency 0 to 2. Rank by total. Take as many as the batch size. The reasons are written so a person can answer from the row alone.
7. **Name the people at the team only by public role.** The proposal lists a role (for example "head of platform") when the company's own site states it. No personal email is found, guessed or stored. Writing to anyone is a separate skill with its own decision.
8. **Propose each prospect.** One decision per prospect: "Add <company> to the CRM as a prospect?" with the best signal as evidence. On a yes, the `decisions` skill upserts the company through the `crm` adapter with the stage, source and the signal links.
9. **Handle privacy.** Company data only, public sources, minimal fields, no sensitive attributes. Regional rules on business contact data are flagged for counsel.
10. **Score and save.** Fill `references/prospect-scan-template.md`, score against the rubric and route by conventions section 6.

## Output

- **Deliverable.** Follows `references/prospect-scan-template.md`, every section in order and within its word range. Match the specificity of `references/example-wrenfield.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Prospect scan: <audience> <YYYY-MM-DD>", skill_used: "artemis:prospect-scan", tags: ["artemis", "prospect-scan", "<audience slug>"])`. A rerun the same day calls `update_artifact`. When no candidate passes the evidence rule, no artifact is saved and the whole output is `prospect-scan: nothing new (threshold 1).`
- **Score.** Against the rubric, routed by conventions section 6. The result goes into an outside system, so it always becomes decisions.
- **Ends with.** One `yes_no` per prospect, numbered D1, D2 and so on: "Add Northfield Freight Systems to the CRM as a prospect?" with `recommend`, `reason`, `score` (prospect score out of 7), `evidence_url` (the best signal) and `action: { "skill": "decisions", "params": { "mode": "adapter", "adapter": "crm", "operation": "upsert_company", "payload": { "domain": "<domain>", "name": "<company name>", "stage": "<prospect stage as the CRM spells it>", "source": "artemis:prospect-scan", "notes": "<signal links>" } } }`. The decision's `summary` shows the payload in full, per conventions section 9. They run only on a yes and end with `complete_decision(id, result_url | error)`.

## Pitfalls

- Treating a stack match as a problem signal. A team using the language is not a team with the pain.
- One source quoted twice. Two signals from the same page are one signal.
- Proposing companies already in the CRM, or customers' competitors that the team does not want.
- Listing a person's name, email or social account. Roles only, from the company's site.
- Padding the list to reach the batch size. Fewer, better-evidenced prospects are the result.
- Stale signals. Check dates.

## Related

- `artemis:enrich`: profile of a signup or contact.
- `artemis:outreach`: sequences for a prospect segment, with their own decisions.
- `artemis:cold-email`: the vendored guidance on cold email copy.
- `artemis:prospecting`: the vendored guidance on prospecting motions.
- `artemis:pql`: accounts that already use the product.
- `artemis:competitor-teardown`: for the competitor whose customers are scanned.
