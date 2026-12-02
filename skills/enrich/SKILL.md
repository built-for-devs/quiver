---
name: enrich
description: "When the person wants a signup, a contact or a list of domains turned into a profile: company, role, stack and public footprint, each with its source. Also use when they say 'who signed up', 'enrich these contacts', 'look up this company', 'what do we know about this account', 'who is behind this email', or 'is this signup our audience'. For finding teams that have not signed up, see prospect-scan. For putting signups in the CRM, see crm-sync. For researching a competitor, see competitor-profiling."
metadata:
  artemis-inputs: "audience, contacts (emails or domains), batch size"
  artemis-reads: "audience"
  artemis-pulls: "none"
  artemis-writes: "artifact"
  artemis-adapters: "enrichment, treg (optional)"
  artemis-output-type: "enrichment-profile"
  artemis-public: "false"
  artemis-decision: "yes_no"
---

# Enrich

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the field in `artemis-reads`: the audience entry (or `icpDefinition`), which sets the roles, stacks and company sizes a profile is read against.
2. **Memory.** `recall(query: "enrichment", scope: "me")` and `recall(query: "enrichment", scope: "workspace")` when the memory tools exist.
3. **Rubric.** Look up the workspace rubric for `enrichment-profile` (conventions, section 5). When there is none, offer the shipped one in `references/enrichment-profile-rubric.md`.
4. **Adapter.** The `enrichment` adapter turns an email or domain into a profile. It is required: when none is available, stop and say "This step needs enrichment (Dev Trace or GitHub public, both free). Connect one and run again." Use them in this order:
   - **Dev Trace first** (`enrichment-dev-trace`) for every email address, when a shell is available: a free waterfall (address validation, Gravatar, the company homepage, GitHub) that returns each field with its confidence, its sources and any conflict. In Claude chat, with no shell, it says so in one line and the run moves to the next source.
   - **Treg next** (`enrichment-treg`), only for the fields Dev Trace left empty and only under the paid-lookup rule in step 5.
   - **GitHub public** (`enrichment-github`) for domains (Dev Trace takes addresses only) and as the free source when Dev Trace cannot run.
   Dev Trace's own paid layers (Hunter, Tabstack) follow the paid-lookup rule in step 5 with the enrichment cap (`get_integrations(category: "enrichment")`, `fields.cap_usd_per_run`). Dev Trace's free layers need no mapping or cap and always run when a shell is available. Its SixtyFour layer (`--deep`) never runs from this skill's cap: only on a `yes_no` decision a person answered yes (Output).
5. **Treg.** Treg is optional. Connected, it adds company and contact data from paid providers. Not connected, the run uses public GitHub and the company's own site, and the coverage line says which fields Treg would have added (company size, funding, verified role). Paid lookups run only for the batch in this request. Estimate their cost first (lookups times the provider price from `catalog_get`). Under the `treg` `fields.cap_usd_per_run` the person set in onboarding (`get_integrations(category: "treg")`), the cap is a standing approval (conventions section 10): the lookups run, and the estimate, the cap and the actual cost go in the run's finding (`run_finished` `summary`) and the coverage line. Dev Trace's Hunter and Tabstack layers use the `enrichment` `fields.cap_usd_per_run` the same way. At or over the relevant cap, or with no cap set, no paid lookup runs: the run finishes on the free sources and raises the spend decision in Output. When the run pays both Treg and Dev Trace layers, the two estimates together must also stay under the larger of the two caps (conventions section 10, one run, one budget); over that, every paid lookup in the run waits for the one decision. Paid lookups stop at 1.5 times the estimate on every path, cap or decision.
6. **Questions.** Ask only for what is missing: the list of contacts or domains. Confirm context in one line: "Context says the audience is backend engineers at companies with 20 to 500 engineers. Read the profiles against that?"

## Method

Load `references/method.md` for the field list, the confidence labels, the exclusions and the fit read.

1. **Clean the input.** Lowercase, trim, drop duplicates, split emails into person and domain. Role mailboxes (info, support, hello) resolve to a company only. Free-mail domains give no company. Report the counts removed.
2. **Resolve the company.** From the domain: the company's own site (what it does, product, engineering size if it publishes it), and, through Treg when connected, size and funding. Funding and headcount appear only with a source and a date.
3. **Resolve the person.** Role and title from a public profile the person published (the company's team page, a public GitHub profile bio, a conference speaker page). Do not use private pages. Do not scrape LinkedIn. When no public source states the role, the field reads "not found".
4. **Read the public footprint.** Public repositories and the languages they use, public organization memberships, talks and posts about the product's problem space. At most three items per person, each with a URL and why it matters to the audience.
5. **Label confidence.** Every field is `confirmed` (two sources, or first-party), `single source`, or `inferred` (and the inference is stated). An inferred field is never presented as fact. With Dev Trace, read the label from the field's envelope: two or more `sources` and no `conflict` is confirmed; one source is single source; a `conflict` shows both values with their sources and is never confirmed. A Dev Trace result with `match_status` `unverified_candidates` is listed as a candidate, not as the person.
6. **Read fit.** Compare role, stack and company size to the audience entry. Fit is strong, partial, weak or unknown, with the reasons. It describes the match to the audience, not the worth of the person.
7. **Apply the exclusions.** Never collect: home address, personal phone numbers, family, health, politics, religion, age, gender or nationality inferences, private or personal social accounts, or anything behind a login. A field not on the list in method.md is not collected.
8. **Report gaps.** A field with no source is empty, with the reason. "Not found" is a valid result. Never fill a gap with a guess.
9. **Hand off.** Profiles stay in the artifact for the next skill to use: `artemis:prospect-scan` per prospect, `artemis:pql` for accounts, `artemis:lifecycle-email` for audience-fit decisions. This skill writes nothing to the CRM.
10. **Score and save.** Fill `references/enrichment-profile-template.md`, score against the rubric and route by conventions section 6.

## Output

- **Deliverable.** Follows `references/enrichment-profile-template.md`, every section in order and within its word range. Match the specificity of `references/example-quillon.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Enrichment: <batch name> <YYYY-MM-DD>", skill_used: "artemis:enrich", tags: ["artemis", "enrich", "<audience slug>"])`. A rerun the same day on the same batch calls `update_artifact`. Profiles hold personal data from public sources; the template's handling section states the retention the person chose, and the artifact is archived with `archive_artifact` when they ask.
- **Score.** Against the rubric, routed by conventions section 6. A score below the high line is shown at the top of the artifact. The skill raises no decision about the profiles; its result stays in the workspace.
- **Ends with.** The artifact link, the coverage line (sources used, whether Dev Trace ran or why not, Treg connected or not, paid calls made, estimate and cap), the score. A Dev Trace deep lookup (SixtyFour) is offered only for a named, high-value contact the free and capped layers left without a role, as its own `yes_no` decision: "Run one SixtyFour deep lookup on <address> at tier low for about <credits> credits ($<estimate>)?", with the action `{ "skill": "enrich", "params": { "carry": "deep-lookup", "email": "<address>", "tier": "low" } }`; a yes runs that one lookup through `enrichment-dev-trace`, then `update_artifact` and `complete_decision(id, result_url)`. No Decisions block, except when paid lookups were held at or over the cap or with no cap set: then one `yes_no` decision, "Run <n> paid lookups (<Treg, Dev Trace Hunter, Dev Trace Tabstack>) for <batch name> for an estimated $<estimate>? The per-run cap is $<cap>." (or "No per-run cap is set."), with the lookups by provider and layer in the summary and the action `{ "skill": "enrich", "params": { "carry": "paid-lookups", "artifact_id": "<id>", "providers": ["treg", "dev-trace:hunter"], "estimate_usd": 0.0 } }`, filled in. A yes is carried out by running steps 2 to 10 for that batch with exactly the named providers and layers (Treg through `enrichment-treg`, Dev Trace layers through `enrichment-dev-trace`), with a hard stop at 1.5 times the estimate, then `update_artifact` and `complete_decision(id, result_url)` with the artifact URL, or `complete_decision(id, error)`.

## Pitfalls

- Filling a gap with a plausible title.
- Treating a GitHub profile's stated company as confirmed employment without a second source.
- Reading fit as the person's value. It is a match to the audience entry.
- Collecting more than the field list names.
- Keeping profiles after they have served their purpose.
- Running paid lookups at or over the cap, or with no cap set, without a decision answered yes.
- Treating a SixtyFour deep lookup as covered by the per-run cap. Each one is a person's decision.
- Reading a role mailbox's GitHub match as the company. Dev Trace's adapter drops those fields; keep the company fields only.

## Related

- `artemis:crm-sync`: writes signups and usage to the CRM.
- `artemis:prospect-scan`: finds teams that fit, then uses this skill's profile format.
- `artemis:pql`: reads usage and profile together.
- `artemis:audience-review`: uses profiles of real signups to revise an audience.
- `artemis:cold-email`: outreach, which needs its own decision per contact.
