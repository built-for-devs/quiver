---
name: oss-program
description: "When the person wants to decide how the company shows up in open source: which repos to support, how to run contributions to its own repos, how to treat maintainers, and how to talk about it publicly. Also use when they say 'open source strategy', 'which projects should we sponsor', 'we depend on a library one person maintains', 'write our CONTRIBUTING file', 'how do we work with maintainers', or 'we want to give back to open source'. For credits to open-source projects, see credits-program. For community spaces, see community-program."
metadata:
  artemis-inputs: "audience, the company's open-source repos, support capacity (funds and engineer hours), who owns the program"
  artemis-reads: "positioning, audience, voice, proof, objections"
  artemis-pulls: "research"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "repo, publish, email"
  artemis-output-type: "oss-program-plan"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# Open-source program

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`, `objections`.
2. **Lists.** `list_research_entries` filtered to the audience (what they think of companies in open source, what projects they rely on).
3. **Memory.** `recall(query: "open source program", scope: "me")` and `recall(query: "open source program", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `oss-program-plan` (conventions, section 5). When there is none, offer the shipped one in `references/oss-program-rubric.md`.
5. **Adapter.** The `repo` adapter reads the company's repositories, their manifests and dependencies, and opens pull requests. It is required: without it the skill stops at step 2 and says "This step needs repo (GitHub or GitLab). Connect one and run again."
6. **Questions.** Ask only what Quiver didn't answer: which repos are the company's own, the support capacity in funds and engineer hours, and who owns the program. Confirm context in one line: "Context says the audience is backend and database engineers. Is that who the program should earn trust with?"

## Method

Load `references/method.md` for the support-selection scoring, the contribution-file checklist and the first-contact skeleton.

1. **Choose the stance.** Three modes, which can be combined: steward the company's own projects; support projects the product depends on or works with; take part in community projects the audience uses. Each chosen mode needs a goal in the audience's terms (trust, supply-chain safety, ecosystem integrations) and a named owner. A program whose only goal is reach with developers is dropped back to `artemis:community-marketing` or `artemis:content-strategy`.
2. **Inventory.** With the `repo` adapter, read each of the company's public repositories: license, last release, open issue and pull request age, and whether `CONTRIBUTING`, `CODE_OF_CONDUCT`, `SECURITY`, issue and pull request templates and a governance file exist. Read direct dependencies from the product repositories' manifests. Record what was read and what was unreadable.
3. **Choose repos to support.** Score each dependency and adjacent project by criticality to the product, health risk, audience overlap, how open the maintainers are to support (a funding file, a stated policy) and the company's ability to contribute. Pick as many as the capacity allows. Support takes the form of money, engineer time, infrastructure or credits, in that order of preference for maintainers; promotion only when maintainers ask for it.
4. **Write contribution guidelines for the company's own repos.** Draft the missing files and edits from the inventory: how to contribute, how issues are triaged, a response-time commitment the owner can keep, the sign-off approach (DCO or CLA, which is flagged for counsel), the code of conduct and who enforces it, a security reporting path. The skill proposes the files as pull requests through the `publish` adapter's `open_pr_to_repo_path` (the `repo` adapter only reads). Nothing is opened without a decision.
5. **Plan maintainer relations.** Contribute first, ask second. Read each maintainer's stated preferences before writing. First-contact drafts say who is writing, what the company uses the project for, what it offers and that no reply is expected. Employees who contribute upstream say who employs them. Contacting a maintainer is a decision per maintainer.
6. **Set the public posture.** What the company says about its support, where, and with whose consent. Never claim credit for another project's work, and never name a maintainer or a sum publicly without their yes.
7. **Name risks and flags.** License compatibility, trademark rules of supported projects, contributor agreement, security disclosure handling, the burden of attention on a small project, and "sponsorship washing". Legal items are flagged for counsel, never drafted.
8. **Set measures.** Merged upstream contributions, time to first response on the company's repos, first-time contributor pull requests, supported projects' health indicators, and the audience's view of the company (from research). Sources are `repo` reads and research.
9. **Score and save.** Fill `references/oss-program-template.md`, score against the rubric and route by conventions section 6.

## Output

- **Deliverable.** Follows `references/oss-program-template.md`, every section in order and within its word range. Match the specificity of `references/example-hollowbrook.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Open-source program: <company> <YYYY-MM-DD>", skill_used: "artemis:oss-program", tags: ["artemis", "oss-program", "<audience slug>"])`. A rerun the same day on the same audience calls `update_artifact`. Setup items (name the triage owner, set the sponsorship budget, counsel review of the sign-off approach) become `create_task` with an owner and a date.
- **Score.** Against the rubric, routed by conventions section 6. The program is public and contacts people outside the company, so it always becomes a decision.
- **Ends with.** D1, a `yes_no`: "Adopt this open-source program as drafted?" with the score, the biggest reason and the evidence link. Then one `yes_no` per pull request ("Open the pull request adding CONTRIBUTING.md to hollowpool?") and one per maintainer contact ("Send this first message to the maintainer of pgframe?"), each with `action: { "skill": "decisions", "params": { "mode": "adapter", "adapter": "publish", "operation": "open_pr_to_repo_path", "payload": { "repo": "<owner/name>", "base_branch": "main", "branch": "<branch>", "path": "<file path>", "content": "<file content>", "title": "<PR title>", "body": "<PR body>", "draft": false } } }` for pull requests (one decision per file), or `"adapter": "email"`, `"operation": "transactional"`, `"payload": { "to": "<maintainer email>", "subject": "<subject>", "body_html": "<html>", "body_text": "<text>", "idempotency_key": "oss-program:<artifact id>:<repo>" }` for messages. The decision's `summary` shows the payload in full, per conventions section 9. They run only on a yes and end with `complete_decision(id, result_url | error)`.

## Pitfalls

- Choosing projects to support by how many followers they have rather than how much the product depends on them.
- Money with strings. Sponsorship that asks for logos or posts the maintainer did not offer.
- A response-time promise on the company's own repos that nobody owns.
- Contributing upstream without saying who employs the contributor.
- Announcing a support list before the maintainers agreed to be on it.
- Drafting a CLA or license text. Flag it.

## Related

- `artemis:credits-program`: credits for open-source projects.
- `artemis:community-marketing`: where a community of contributors lives.
- `artemis:readme-writer`: README work in the company's own repos.
- `artemis:changelog`: release notes for those repos.
- `artemis:ambassador-program`: contributors who want a wider role.
- `artemis:social-publish`: carries out approved public posts.
