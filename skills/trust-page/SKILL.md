---
name: trust-page
description: "When the person wants a security, privacy and compliance page (a trust page) written from what is true, with gaps flagged for the team. Also use when they say 'security page for the site', 'trust center', 'what do we publish about SOC 2', 'buyers keep asking where our data lives', 'update the security page', 'add subprocessors', or, casually, 'we need a security page before the big deal'. For answering a customer's questionnaire, see rfp-answers. For site copy in general, see copywriting."
metadata:
  artemis-inputs: "facts from the team (answers, policies, audit reports), existing page URL (optional), security owner, legal owner"
  artemis-reads: "positioning, voice, proof"
  artemis-pulls: "artifacts, research"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "trust-page"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Trust page

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`. Quiver context holds no security facts as a rule; those come from the team in step 3.
2. **Artifacts.** `list_artifacts` for the artifact tagged `rfp-answer-bank` and read it with `get_artifact`: its confirmed, in-date rows are security and privacy facts the team already approved. Also read any earlier artifact tagged `trust-page` and any `rfp-answers` artifact that listed consistency notes. Reviewer questions that buyers repeated in research entries (`list_research_entries`, tag security or procurement) tell which sections to put first.
3. **Facts from the team.** The person supplies the facts, or points to the documents: audit reports, policies, subprocessor list, DPA, architecture notes. Use the fact list in `references/method.md` as the checklist. Ask for the security owner and the legal owner by name; both are needed to sign the page.
4. **Existing page.** When a URL is given, read it as the current page and compare it to the facts register; do not treat it as a source of truth.
5. **Memory.** `recall(query: "trust page", scope: "me")` and `recall(query: "trust page", scope: "workspace")` when the memory tools exist.
6. **Rubric.** Look up the workspace rubric for `trust-page` (conventions, section 5). When there is none, offer the shipped one in `references/trust-page-rubric.md`.
7. **Questions.** Ask only what the bank, context and the supplied documents don't answer. Ask for the fact list as one grouped request, not one question at a time. Confirm what the bank gives: "The bank says SOC 2 Type II, period ending 30 June 2026, confirmed by Ines Duarte. Still the current report?"

## Method

Load `references/method.md` for the fact checklist, the wording rules and the section list.

1. **Build the facts register.** One row per fact: the statement, its status (`confirmed`, `unconfirmed`, `absent`, `unknown`), source, owner, the date confirmed and a review-by date. A fact is `confirmed` only when its owner has said so in this run or in a dated bank entry. `absent` means the owner confirmed the thing does not exist; it is not the same as `unknown`.
2. **Choose sections by what is confirmed.** The page has a section only when it has at least one confirmed fact. A missing section is a gap listed for the team, not a heading with placeholder text under it.
3. **Write each claim with its scope and date.** "SOC 2 Type II, period ending 30 June 2026, covering the hosted service" and not "SOC 2 compliant". "Aligned with" is allowed only when the owner confirms alignment was assessed and by whom. No claim about a standard the company has not been audited against.
4. **Split public from on-request.** Public: what a reviewer needs to decide whether to proceed. On request or under NDA: audit reports, pen-test summaries, detailed architecture. The page says which and how to ask, with a named contact address.
5. **Put the reviewer's questions first.** Order: at a glance, certifications and audits, where data lives, how it is protected, access control, product security, incident response, privacy and the DPA, subprocessors, continuity, reporting a vulnerability, contact. Keep to the sections with confirmed facts.
6. **Match the bank.** Compare the page against the answer bank and flag any difference in number, scope or date for the owner. The page does not go out with an unresolved difference.
7. **Raise gaps as work.** Each unconfirmed or unknown fact the reviewer would expect gets an owner and a task: `create_task` per owner, grouped, dated. Never fill a gap with typical industry wording.
8. **Voice.** Plain and exact. No "we take security seriously", no "bank-grade", no "military-grade". Sentences state what is done, by whom, how often.
9. **Sign-off.** The decision names both owners. The recommendation is `no` while any section's facts are `unconfirmed`, or while the bank and the page disagree.

## Output

- **Deliverable.** Follows `references/trust-page-template.md`, every section in order and within its word range. Match the specificity of `references/example-wicket.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "landing_page", title: "Trust page: <company> <YYYY-MM-DD>", skill_used: "artemis:trust-page", tags: ["artemis", "trust-page", "<audience slug>"])`. A rerun the same day uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Publish the trust page as drafted, signed by <security owner> and <legal owner>?", with the score, the biggest reason, and the evidence link (the bank entry or document behind the most consequential claim). The skill does not publish; a yes goes to whoever publishes the site.

## Pitfalls

- Writing from what competitors publish. Their facts are not yours.
- "Compliant" where the fact is "audited" or "aligned". Each word means something different to a reviewer.
- Listing a certification that is in progress as if it were held.
- A section of generic text so the page looks complete. Omit it and list the gap.
- Subprocessor lists copied from a vendor's marketing page and not checked against the company's contracts.
- Publishing the page and not updating the answer bank. The two have to agree.

## Related

- `artemis:rfp-answers`: the answer bank this page and the questionnaires share.
- `artemis:sales-kit`: security objection handling for calls.
- `artemis:content-publish`: opens the pull request for approved site pages when the site repository is connected.
- `artemis:ai-seo`: making the page readable to AI assistants.
