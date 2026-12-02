---
name: skillify
description: "When the person wants to create, adapt or update a skill: a new Artemis skill from a workflow in the chat, a recording, a pasted brief or a fresh idea; an external skill ported into the catalog with a license check and attribution; or a learning applied across the skills it touches. Every result is in full catalog shape and goes out as a pull request only on a yes. Also use when they say '/skillify', 'create a skill', 'make this a skill', 'skill from this chat', 'adapt this skill', 'port this skill', 'update X skill', 'propagate this learning', or the casual 'can we turn what we just did into a skill'. For wiring a marketing tool in for skills to call, copy adapters/_template/. For running a skill on a schedule, see its schedule.md recipe."
metadata:
  version: "0.2.0"
  artemis-inputs: "mode (create, adapt, update), source (chat, video, dump, URL, skill name), target repo"
  artemis-reads: "none"
  artemis-pulls: "artifacts"
  artemis-writes: "artifact, decision"
  artemis-adapters: "repo"
  artemis-output-type: "skill-package"
  artemis-public: "true"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/makerskills skills/skillify @1868b81"
  artemis-license: "MIT"
---

# /skillify — Create, adapt, or update a skill

> Vendored from [coreyhaines31/makerskills](https://github.com/coreyhaines31/makerskills) (`skills/skillify`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published, with the Artemis catalog shape added.

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** None. `artemis-reads` is `none`: a skill must stay generic and read company facts from Quiver at run time, so the skill being written never copies context into its own text.
2. **Lists.** `list_artifacts(type: "other")` filtered to the tag `skillify`, for skill packages drafted earlier (an update to one is an update, not a new package).
3. **Memory.** `recall(query: "skills and conventions", scope: "me")` and the same with `scope: "workspace"` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `skill-package` (conventions, section 5). When there is none, offer the shipped one in `references/skill-package-rubric.md`.
5. **Adapters.** `repo`: the target repository, for reading existing skills and for the pull request on a yes. Without it, the package is printed in the session and saved to Quiver, and nothing is pushed.
6. **Shell.** Cloning a source, grep across skills and running the checks need a shell: Claude Code or Cowork. In Claude chat, draft the files and leave the checks as a step for the person.
7. **Target repo.** The Artemis catalog (`built-for-devs/artemis`) for a skill every workspace can use; the company's own plugin layer for a custom skill (their CRM fields, their SDK reference, named author voices). Read `${MAKERSKILLS_CONFIG:-$HOME/.config/makerskills}/skillify/repos.yaml` when a shell has it; otherwise ask once which of the two.
8. **Questions.** Only what Step 0 and the source don't settle.

Where the method saves a principle to `~/.claude/memory/feedback_<topic>.md`, call `remember(fact, scope: "me", source: "artemis:skillify")` instead; a fact about the product, market or an audience is a context proposal (`propose_context_update`), never a memory. Where it names `watch-video` or `decide`, read `artemis:watch-video` or `artemis:decide`. Its examples also name maker skills this catalog does not ship (a kanban, a notes vault, a book reader); read those as Quiver tasks, Quiver research and artifacts, and `artemis:research-ingest`. Where it says "commit + push", the change goes on a branch and the pull request waits for the decision (conventions section 10).

## The Artemis catalog shape

When the target is the Artemis catalog or a plugin layer built on it, every mode produces this shape, on top of the method below. `skills/_template/` is the starting point (`cp -R skills/_template skills/<name>`, rename `SKILL.template.md` to `SKILL.md`).

- **Frontmatter.** Only `name`, `description` and `metadata`, string values only. `metadata` holds the eight contract keys from `skills/conventions/SKILL.md` section 0: `artemis-inputs`, `artemis-reads`, `artemis-pulls`, `artemis-writes`, `artemis-adapters`, `artemis-output-type`, `artemis-public`, `artemis-decision`. The description starts "When the person wants ...", lists trigger phrases with one casual, and names the neighbouring skills.
- **SKILL.md body.** Load conventions first; Intake (context fields by name, lists, memory, rubric, questions confirmed rather than re-asked); Method with the judgment calls; Output (template, the Quiver object it becomes, the score, the exact decision it ends with); Pitfalls; Related.
- **references/.** `<deliverable>-template.md` with Purpose, Length, Structure and Voice notes per section; `<deliverable>-rubric.md` when the skill scores or ranks, with `output_type` (equal to `artemis-output-type`), `audience`, `shipped: true`, `high`, `low`, 0 to 5 score guides, total, sure yes, sure no and the shape paragraph; `example-<company>.md`, one finished deliverable for an invented company; `method.md` when the method needs framework detail.
- **evals/evals.json.** Three or more evals, one phrased casually, each with `expected_output` and plain-English assertions. No golden outputs.
- **schedule.md** when the skill is recurring: the scheduled-task prompt, cadence, the unattended rule and the limits (copy `skills/weekly-report/schedule.md`; conventions section 11c).
- **Catalog entry.** Add the skill to a section of `scripts/skill-groups.json`, then run `npm run catalog` and `npm test`; the pull request body carries their results.
- **ADAPT into the catalog.** License gate as in the method. Keep the upstream method text byte-for-byte; rewrite only intake, output and related to read and write Quiver. Add `artemis-source` (`<owner>/<repo> <path> @<short sha>`) and `artemis-license` to metadata, the attribution line under the title ("Vendored from <repo> (<path>, <license>, <author>). Intake and output rewritten for Quiver; method kept as published."), and the upstream LICENSE at the repo root as `LICENSE.<upstream>`. Upstream eval assertions that conflict with Quiver go in `evals/quiver-overrides.json` (`replace`, `add`, `new`), never in `evals.json`.

## Method

One skill, three modes. Routes automatically to the right one based on input signal.

Consolidates and replaces the prior `create-skill`, `adapt-skill`, and `update-skill` (all merged as of v0.2.0 for vocabulary-moat consistency with the `-ify` trifecta).

## Step 0 — Detect mode

Route by signal:

| Signal | Mode |
|---|---|
| Invoked mid-conversation with substantive recent workflow discussion | **CREATE / from-chat** (default) |
| `/skillify from-video <url>` OR `/skillify` + a video URL | **CREATE / from-video** |
| `/skillify from-dump` + pasted brief/transcript/notes | **CREATE / from-dump** |
| `/skillify from-scratch <name>` OR "make a new skill called X" with no context | **CREATE / from-scratch** |
| `/skillify <github-url>` OR "adapt this skill" / "port this skill" / "fork this skill" + external source | **ADAPT** |
| `/skillify <existing-skill> <change>` OR "update X skill" / "propagate this learning" | **UPDATE / targeted** |
| `/skillify update` (mid-conversation) | **UPDATE / from-chat** — scan recent chat for learnings |
| `/skillify usage <skill>` | **UPDATE / usage** — review recent runs, suggest improvements |

If ambiguous, ask before proceeding. Never guess between CREATE and ADAPT if there's an external URL involved.

---

## Mode: CREATE

Build a new skill from chat / video / dump / scratch.

### Step 1 — Confirm the input source

| Sub-mode | What |
|---|---|
| **from-chat** (default) | Extract the skill from the workflow discussed in this conversation. Most common case. |
| **from-video** | User recorded a Loom / Zoom / screen-share. Calls `watch-video` in visual mode → transcript + key visual moments → SKILL.md. Best for visual/UI-heavy workflows. |
| **from-dump** | User pastes a brief, prior conversation transcript, exported chat, or notes. |
| **from-scratch** | Fresh idea with no source material — interactive Q&A. |

### Step 2 — Defer to Anthropic guidance for the schema

Don't reinvent SKILL.md format rules. For frontmatter, description-writing, references/ structure, and skill best practices:

- **`compound-engineering:create-agent-skill`** (agent) — expert guidance for creating + editing Claude Code skills
- **`compound-engineering:skill-creator`** (skill) — deeper guide for effective skills
- **`compound-engineering:heal-skill`** (skill) — for fixing existing skills
- **[anthropics/skills](https://github.com/anthropics/skills)** — official Anthropic examples
- **[agentskills.io](https://agentskills.io)** — open Agent Skills spec

Call those directly when in doubt about format. `skillify` orchestrates *your* workflow — which repo, which conventions, which cross-references. Format expertise lives upstream.

### Step 3 — Pick target repo

Load the user's sibling repo list from `${MAKERSKILLS_CONFIG:-$HOME/.config/makerskills}/skillify/repos.yaml` if present. Otherwise default to `makerskills` (this repo). Example format:

```yaml
# ~/.config/makerskills/skillify/repos.yaml
repos:
  - name: makerskills
    domain: Personal cross-cutting operator work
    path: ~/code/makerskills
  - name: marketingskills
    domain: Generic marketing tactics
    path: ~/code/marketingskills
```

Infer target if obvious from the skill's domain; ask if ambiguous.

### Step 4 — Synthesize per sub-mode

**from-chat:**
1. Read backward through this conversation. Look for a workflow repeated multiple times, a process re-explained, opinions restated, tooling/voice/output decisions.
2. Identify the load-bearing pieces: trigger, steps, references, success shape, voice.
3. Surface gaps that need clarification before scaffolding — ask 2–4 tight questions.
4. Draft SKILL.md, citing chat moments inline ("Per your message about X…") so the user can verify.

**from-dump:**
1. Parse the dump (Notion page, Slack thread, Loom transcript, teammate brief, exported ChatGPT conversation).
2. Same synthesis logic as from-chat.
3. Cite where in the dump each rule came from.

**from-video:**
1. Take the URL or local path.
2. Call `watch-video <url> visual` — get transcript + key visual moments + summary.
3. Read outputs: `<workdir>/transcript.txt`, `<workdir>/moments.md`, `<workdir>/summary.md`.
4. Synthesize: trigger (first 30s), steps (visual moments + matching transcript), tools used, decision points ("if X do Y" moments), success shape (last few seconds), voice cadence.
5. Surface gaps — ambiguous moments needing clarification.
6. Draft SKILL.md citing video moments by timestamp.
7. Optionally save the source to Quiver with `save_research_entry` when it is a customer or market source.

Heuristic: recording >10 minutes = process probably too big for one skill. Suggest splitting before drafting.

**from-scratch:**
Interactive Q&A:
1. Name (kebab-case, verb-noun preferred — matches `watch-video`, `deep-research`)
2. One-line purpose
3. Trigger phrases (4–8)
4. Initial reference files?
5. Composes with which other skills?

### Step 5 — Generate frontmatter

```yaml
---
name: <kebab-case>
description: <rich, trigger-rich, ~2–4 sentences. Lead with "When you want to..." Include 4–8 trigger phrases in quotes. Differentiate from adjacent skills.>
metadata:
  version: 0.1.0
---
```

Description rules (load-bearing — Claude routes by description match):
- Lead with the use case ("When you want to X…")
- Include explicit trigger phrases
- Differentiate from sibling skills
- Mention key references the skill loads
- Keep under ~500 characters

For deeper description-writing guidance, consult `compound-engineering:skill-creator`.

### Step 6 — Scaffold the directory

```
<target-repo>/skills/<name>/
├── SKILL.md
└── references/
    └── ...
```

Body follows existing skills' pattern (`decide`, `deep-research`, `watch-video`):
- `# /<name> — <one-line purpose>`
- Numbered `## Step N — <phase>` sections
- Composes-with cross-references
- Quality notes at the end

### Step 7 — Update README, commit, push

Append to target repo's README skill table:

```markdown
| [`<name>`](./skills/<name>/SKILL.md) | <one-line purpose> |
```

Commit + push. Report new skill path, commit hash, and reminder that `/plugin install` or symlink may need a refresh.

### Step 8 — Offer follow-ups

- *"Flesh out a specific Step now, or come back to it?"*
- *"Run through `compound-engineering:heal-skill` for a quality pass?"*
- *"Should this compose with [adjacent skill]?"*

---

## Mode: ADAPT

Port an external skill (GitHub URL, agentskills.io, local disk, or pasted SKILL.md) into your namespace.

### Step 1 — Fetch the source

Accept:
- **GitHub URL** to a SKILL.md or repo (`https://github.com/<owner>/<repo>` or full path to SKILL.md)
- **agentskills.io URL** or **skills.sh URL**
- **Local path** to an existing skill on disk (other plugins in `~/.claude/plugins/`)
- **Pasted SKILL.md content**

```bash
# GitHub repo: clone shallow
git clone --depth 1 <url> /tmp/skillify-adapt-<short-id>/
# OR fetch a single file
gh api -H "Accept: application/vnd.github.raw" repos/<owner>/<repo>/contents/SKILL.md > /tmp/adapt-source.md
```

Capture the commit SHA so attribution can point at a stable revision.

### Step 2 — Analyze + classify

Read source SKILL.md + any `references/` it ships. Classify into three buckets per `references/adapt-buckets.md`:

| Bucket | What | Example |
|---|---|---|
| **Keep verbatim** | Format, schema, mechanic, scripts, frameworks | Question banks, ffmpeg flags, regex patterns, JSON schemas |
| **Adapt** | Tool defaults, paths, voice, naming, opinions | Their video tool → your `watch-video`, their kanban → Quiver tasks, their voice → your voice |
| **Add** | Cross-references to your existing skills, composition notes, your conventions | "Composes with `decide`," "Saves to Quiver as a research entry," "Uses MLX-Whisper local" |

Output classification as a table for approval before writing anything. Don't silently rewrite — surface the changes.

### Step 3 — License check

Read the source's LICENSE. Per `references/adapt-license-check.md`:

| License | Action |
|---|---|
| MIT / Apache-2.0 / BSD / ISC / CC0 | ✅ Green — proceed |
| MPL-2.0 / LGPL | 🟡 Yellow — adapt OK; warn about file-level reciprocity |
| GPL-2.0 / GPL-3.0 / AGPL | ❌ Red — contagion risk. Surface before proceeding. |
| Proprietary / no license | ❌ Red — stop. No legal basis to copy. |
| Unclear | 🟡 Yellow — ask, default to skip if uncertain |

For permissive licenses, attribution is the only requirement — handled in Step 6.

### Step 4 — Pick target repo

Same table as CREATE Step 3.

### Step 5 — Rewrite

**Keep verbatim**: copy as-is; add `<!-- from <source> -->` marker if helpful.

**Adapt:**
- Naming: rename to verb-noun if not (matches `watch-video`, `deep-research`)
- Tool swaps: their generic kanban → Quiver tasks, their video tool → `watch-video`, their note system → Quiver research and artifacts, their decision framework → `decide`
- Voice: apply your voice rules — direct, conviction-coded. For social-adjacent skills, apply link-placement rule.
- Paths: their `~/outputs/` → your `~/Documents/<skill>-<...>/` convention; their config → your `references/` pattern
- Names + context: generic examples → your portfolio context where the skill needs it

**Add:**
- Cross-references to existing sibling skills
- Composition notes (which other skills this calls or feeds)
- Your conventions (frontmatter version, references/ subdir structure, BACKLOG entry if it spawns sub-ideas)

### Step 6 — Attribution file

Write `references/attribution.md`:

```markdown
# Attribution

- **Source**: <original SKILL.md URL>
- **Repository**: <repo URL>
- **Author**: <name + handle>
- **Commit SHA**: <SHA at time of adapt>
- **License**: <license name + URL>
- **Adapted**: <YYYY-MM-DD>

## What was kept verbatim
- ...

## What was adapted
- <old> → <new>

## What was added
- ...

## License compliance
<upstream LICENSE text if MIT/BSD/Apache requires it, OR reference where in this repo it lives>

## Upgrade path
Run `git ls-remote <repo-url> HEAD`. If SHA differs from above, re-run `/skillify <same-url>` for a 3-way merge.
```

For MIT / Apache / BSD, LICENSE text either gets copied into this file or the source LICENSE file gets copied to the skill dir.

### Step 7 — Scaffold + commit

Same as CREATE Steps 6–7. Commit message: `"Adapt <name> skill from <source-name>"`.

### Step 8 — Report + offer follow-ups

- Commit hash + new skill path
- Show three-bucket classification one more time so the diff is clear
- Offer:
  - *"Flesh out the adaptations? Some defaults may still need your touch."*
  - *"Run `compound-engineering:heal-skill` for a QA pass?"*
  - *"Set up an upstream-check reminder as a Claude scheduled task?"*

---

## Mode: UPDATE

Improve existing skill(s) from learnings.

### Step 1 — Confirm sub-mode

| Sub-mode | When |
|---|---|
| **from-chat** (default) | Scan recent conversation for learnings, identify affected skill(s) |
| **from-dump** | User provides a brief, feedback, transcript, postmortem |
| **targeted** | User names the skill + change directly. Skip discovery. |
| **usage** | Review recent runs of the named skill, identify gaps |

Default when invoked mid-conversation with substantive recent activity: **from-chat**.

### Step 2 — Extract learning(s)

For from-chat / from-dump / usage: look for change-worthy signals (full taxonomy in `references/update-change-types.md`):

- **Corrections** — "no, don't do that anymore"
- **Validations** — "yes that worked — bake it in"
- **New patterns** — user just did an undocumented workflow; encode it
- **Voice / tone updates** — like the spoken-aloud rule for slide-deck
- **Tool changes** — switched defaults
- **Architectural decisions** — naming conventions, file layout, frontmatter
- **Gaps** — something the skill should have handled but didn't

Output: a clear list of *N learnings*, each phrased as a single change.

For **targeted**: skip extraction — user already named the change.

### Step 3 — Identify affected skills

For each learning, search across all SKILL.md + references/ in the current repo (and optionally all sibling repos from your `repos.yaml` with `--cross-repo`):

```bash
grep -rln "<key terms>" ~/code/makerskills/skills/ --include="*.md"

# Across all sibling repos (list yours in $MAKERSKILLS_CONFIG/skillify/repos.yaml):
config="${MAKERSKILLS_CONFIG:-$HOME/.config/makerskills}/skillify/repos.yaml"
for raw in $(yq -r '.repos[].path' "$config"); do
  repo="${raw/#\~/$HOME}"  # expand leading ~ to $HOME so grep resolves the real path
  grep -rln "<terms>" "$repo/skills/" --include="*.md" 2>/dev/null
done
```

Classify by confidence:

| Confidence | What | Action |
|---|---|---|
| **High** | Direct keyword match + clearly same topic | Propose change |
| **Medium** | Adjacent topic — rule *might* apply | Surface for explicit approval |
| **Low** | Tangential — rule could be stretched | Mention but don't propose |

See `references/update-propagation.md` for the cross-skill propagation playbook.

### Step 4 — Memory-vs-skill check

For each learning: **is this skill-specific or a broader principle?**

| Type | Where it goes |
|---|---|
| Skill-specific rule | Edit the SKILL.md / references file directly |
| Cross-cutting principle | `~/.claude/memory/feedback_<topic>.md` |
| Both | Write the memory file AND update the skill(s) that immediately apply |

Example: *"links go in first comments, not body"* → applies to `jab-hook` AND is a broader social principle → both update jab-hook AND save `feedback_social_link_placement.md`.

Offer the memory write explicitly: *"This looks like a principle, not just a skill rule. Save to memory as `feedback_<slug>.md`?"*

### Step 5 — Propose diffs per file

For each affected file, show change as before/after or unified diff:

```markdown
### `skills/<skill>/SKILL.md` — proposed change

**Before** (lines NN–NN):
> <existing text>

**After**:
> <new text>

**Why**: <one-line rationale>

**Version bump**: 0.2.0 → 0.2.1 (PATCH — clarification)

**Approve / edit / skip?**
```

Per-file approval. Don't batch — small changes are easy to OK; bundling forces all-or-nothing.

See `references/update-versioning.md` for semver rules.

### Step 6 — Apply approved changes

1. Use `Edit` to apply the exact change
2. Bump `metadata.version` per the suggested level
3. If the change involves a rename, follow the cross-reference update pattern (grep all files, update all references)

Batch multiple file changes within one skill into a single commit.

### Step 7 — Commit + push

Group by skill. Examples:

- One-skill update: `"slide-deck: emphasize spoken-aloud voice (write for the ear, not the page)"`
- Multi-skill propagation: `"jab-hook, marketingskills:social: link placement (no inline URLs)"`
- Cross-repo: one commit per repo. Don't atomic-commit across repos.

### Step 8 — Report

Show:
- Learnings extracted
- Skill(s) updated (with version bumps)
- Memory files written
- Whether `compound-engineering:heal-skill` would be a useful QA pass
- Anything flagged but skipped

### When NOT to use UPDATE mode

Don't add ceremony to surgical edits. If the user says "add this one bullet to X.md," just Edit. UPDATE mode earns its keep when:

1. **Multiple skills are affected** by one learning (cross-skill propagation)
2. **Bulk extraction** from a long session
3. **Memory-vs-skill decision** is unclear (need explicit triage)
4. **Version discipline matters** (about to commit and want sane semver)

For one-line updates with no cross-skill implications: just Edit.

---

## Output

- **Deliverable.** A skill package following `references/skill-package-template.md`: mode and source, the files with their contents, the three-bucket table and license verdict for ADAPT, the per-file diffs and version bumps for UPDATE, the check results, and the memory or context proposals raised. Match the specificity of `references/example-lanternfish.md`, not its skill, mode or files.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Skill: <name> (<mode>) <YYYY-MM-DD>", skill_used: "artemis:skillify", tags: ["artemis", "skillify", "<skill name>"])`. A same-day rerun on the same skill is `update_artifact`.
- **Score.** Against the `skill-package` rubric, routed by conventions section 6. A skill missing its template, example or three evals, a scored skill without a rubric, or an adapted skill without attribution and license, is an automatic low.
- **Ends with.** One `yes_no` decision: "Open a pull request in <repo> adding <skill> as drafted?" (or "updating <skills>"), with the score, the biggest reason and the evidence link (the source URL, or the chat or recording it came from). `action: { "skill": "decisions", "params": { "mode": "adapter", "adapter": "repo", "operation": "pr", "payload": { ...branch, files, title, body } } }`, the payload shown in full in the summary; a package too large for one decision is split per skill. In UPDATE mode, each file's change is approved in the session first (Step 5); the decision covers the pull request for the approved set. Nothing is pushed or merged before the yes, and the skill never merges.

## Notes on quality

- **Cite the source.** Whether chat, video, dump, external URL, or user-named learning — the SKILL.md body should reference where each decision came from. Makes revising easier.
- **Don't over-engineer v0.1.** Ship a minimal SKILL.md + 1–2 references files. Iterate after first use. Most generated skills are over-scoped.
- **Verb-noun naming** where possible (matches `watch-video`, `deep-research`). Single-word noun names are fine for distinctive concepts (`decide`, `skillify`).
- **Always reference Anthropic's official guidance** for the schema — don't invent format conventions.
- **Attribution is non-negotiable** for ADAPT mode. Every adapted skill ships with `references/attribution.md`.
- **License is a hard gate.** Don't proceed on GPL/proprietary without explicit approval.
- **Per-file approval in UPDATE mode.** Small changes are easy to OK; bundling forces all-or-nothing.

## Related

- `adapters/_template/`: when the goal is wiring a marketing tool in for Artemis skills to call, not a skill.
- `artemis:watch-video`: the source for CREATE from-video.
- `artemis:rubric`: when the person wants a workspace rubric for an output type, not a shipped one inside a skill.
- `skills/_template/` and `adapters/_template/`: the starting points for a new skill or adapter.
