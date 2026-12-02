---
name: docs-review
description: "When the person wants a doc, or a few related docs, reviewed for style, structure, consistency and code quality, with every finding located and a replacement written. Also use when they say 'review this doc', 'is this page any good', 'check the docs for consistency', 'proofread the quickstart', 'does this tutorial hold together', or casually 'can you look over this docs page'. For scoring the whole docs set by journey stage, see docs-audit. For editing marketing copy, see copy-editing."
metadata:
  artemis-inputs: "doc path or URL, audience, doc type"
  artemis-reads: "audience, voice"
  artemis-pulls: "none"
  artemis-writes: "artifact"
  artemis-adapters: "repo"
  artemis-output-type: "docs-review"
  artemis-public: "false"
  artemis-decision: "none"
---

# Docs review

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: the audience entry (`audiences.<slug>`, else `icpDefinition`) with its `customerLanguage`, `brandVoice`, `wordsToUse` and `wordsToAvoid`.
2. **Lists.** None.
3. **Memory.** `recall(query: "docs review", scope: "me")` and `recall(query: "docs review", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `docs-review` (conventions, section 5). When there is none, offer the shipped one in `references/docs-review-rubric.md`.
5. **Adapter.** The doc and the source it describes are read through the workspace's `repo` adapter. When it is missing, stop here and say: "This step needs repo (GitHub or GitLab). Connect one and run again."
6. **Questions.** Ask only what Quiver didn't answer: which doc or docs (a path, a directory or a URL that maps to a path), and which repo holds the code the doc describes. Infer the doc type and confirm it in one line: "This reads as a how-to for backend engineers. Review it as that?"

## Method

Load `references/method.md` for the checklists and thresholds.

1. **Read the doc and the house rules.** Fetch the doc, then look in the repo for a style guide or linter config (`STYLE.md`, `CONTRIBUTING.md`, `.vale.ini`, a docs README). Where the repo's rule and the generic checklist disagree, the repo's rule wins, and the finding cites it. `wordsToAvoid` always applies.
2. **Name the type and the reader's task.** Tutorial, how-to, reference, explanation or quickstart, and the one thing the reader came to do. Judge the doc against its type: a reference page with no narrative is not at fault, and a tutorial that skips the reasoning is not at fault. A doc that mixes types is itself a finding.
3. **Check structure.** Does the title promise the task. Are prerequisites before the first step. Is each step one action. Do headings form an outline a reader can scan. Does the page end where the task ends.
4. **Check style.** Voice against `brandVoice`; second person and imperative steps; present tense; undefined jargon and acronyms; dismissive words ("just", "simply", "easily"); hype; sentences that need two readings; the audience's own words from `customerLanguage` where the doc uses an internal name.
5. **Check consistency.** Build a term table: every name the doc uses for the same thing (the product, a feature, a flag, a UI label) with where each appears. More than one name for one thing is a finding. Check the UI labels and flag names against the source, not against other docs.
6. **Check code.** Every code block: has a language tag, is complete enough to paste, shows its expected output, pins versions where the behaviour depends on them, contains no real secrets, and refers only to symbols, flags, endpoints and defaults that exist in the source at the stated version. Verify by reading the source through the `repo` adapter. This skill does not run code; blocks it cannot confirm statically are listed as "not run", and `artemis:code-examples` runs them.
7. **Write the findings.** Each has a location (file and line), a category, a severity, the quoted text, replacement text, and one line on why. Replacement text is the sentence or block the author can paste, not advice. Group repeats into one finding with a count and the first location. Report at most 40 findings; when there are more, report the 40 with the highest severity and say how many were left out.
8. **Give the verdict by rule.** Not ready: one or more Must fix. Ready with fixes: no Must fix, one or more Should fix. Ready: only Nits.
9. **Score the review** against the rubric and save it.

## Output

- **Deliverable.** Follows `references/docs-review-template.md`, every section in order and within its word range. Match the specificity of `references/example-tidewire.md`, not its lengths, product or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Docs review: <doc> <YYYY-MM-DD>", skill_used: "artemis:docs-review", tags: ["artemis", "docs-review", "<audience slug>"])`. A same-day rerun for the same doc updates the saved artifact.
- **Score.** Against the rubric, routed by conventions section 6. The review makes no edits and opens no PR.
- **Ends with.** No decision. The one exception is a score below the rubric's `low` line after the single redraft: one `answer` decision asking what the person wants changed about the review's scope or depth, with the score and the biggest reason.

### The closing block

End the run with the artifact link, a coverage line and the score, as in conventions section 12. This skill raises no decision, so there is no Decisions block. For this skill:

```text
Coverage: read docs/guides/forward-webhooks.md and docs/STYLE.md; checked 6 code blocks against tidewire/cli at 2.4.0, 0 run.
Score: 31/35
```

## Pitfalls

- Judging every page as a tutorial. Reference and explanation pages have different jobs.
- Flagging style choices the repo's own guide permits.
- Advice instead of replacement text ("make this clearer").
- Declaring a command correct because it looks right. Check it against the source, or list it as not run.
- Reviewing the doc in isolation when a sibling page uses a different name for the same feature.
- Counting nits to inflate the report. A nit goes in only when it has replacement text.

## Related

- `artemis:docs-audit`: when the question is how the whole docs set serves each journey stage.
- `artemis:code-examples`: when code blocks need to be run and kept current.
- `artemis:readme-writer`: when the doc is a README that needs writing, not reviewing.
- `artemis:copy-editing`: when the text is marketing copy.
