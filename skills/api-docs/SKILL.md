---
name: api-docs
description: "When the person wants API reference pages written or refreshed from an OpenAPI spec or from the source: an overview page and one page per endpoint, with parameters, responses, errors and runnable examples. Also use when they say 'document the API', 'generate reference docs from the spec', 'add the new endpoints to the docs', 'the API reference is out of date', 'write endpoint docs', or casually 'can you doc these routes'. For SDK and CLI examples, see code-examples. For the structure of the whole docs site, see docs-architecture."
metadata:
  artemis-inputs: "audience, repo, spec or source path, resource or scope"
  artemis-reads: "audience, voice"
  artemis-pulls: "none"
  artemis-writes: "artifact, decision"
  artemis-adapters: "repo"
  artemis-output-type: "api-docs"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# API docs

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: the audience entry (`audiences.<slug>`, else `icpDefinition`) with its `customerLanguage`, `brandVoice`, `wordsToUse` and `wordsToAvoid`.
2. **Lists.** None.
3. **Memory.** `recall(query: "API reference", scope: "me")` and `recall(query: "API reference", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `api-docs` (conventions, section 5). When there is none, offer the shipped one in `references/api-docs-rubric.md`.
5. **Adapter.** The spec and source are read, and the pages are delivered as a PR, through the workspace's `repo` adapter. When it is missing, stop here and say: "This step needs repo (GitHub or GitLab). Connect one and run again."
6. **Questions.** Ask only what Quiver and the repo didn't answer: the spec path or the directory that holds route definitions, and the scope (the whole API, or named resources). Confirm the audience in one line.

## Method

Load `references/method.md` for the endpoint page shape, the source-of-truth rules and the verification commands.

1. **Find the source of truth.** An OpenAPI file first (`openapi.yaml`, `openapi.json`, `swagger.json`), then route and handler definitions with their types, then SDK types. When both a spec and routes exist, compare their operation lists. Every route in code but not in the spec, and every operation in the spec with no route, is drift: report it with the evidence, document from the spec, and mark the operation in the coverage table. Never choose silently.
2. **Detect how the docs are produced.** Look for a generator or renderer (Redoc, Docusaurus OpenAPI plugin, Mintlify, Slate) and for existing reference pages. When a generator builds pages from the spec, hand-written endpoint pages would drift. In that case the deliverable is the spec's own text (summaries, descriptions, examples) plus the overview and guide pages the generator does not produce. Say which mode applies and why.
3. **Inventory the operations.** Method, path, `operationId`, tag, auth scheme and scope, deprecation flag. Group by resource using the tags, not the path prefixes, unless the tags are absent.
4. **Write the overview page once.** Base URL, authentication, versioning, pagination, rate limits, the error envelope, idempotency and request IDs. Each is stated once here and linked from the endpoint pages, never repeated on them.
5. **Write each endpoint page** in the shape in `references/method.md`: a one-sentence summary of what it does and when to use it, method and path, auth and scope, parameters table, request body table, responses table, errors specific to this endpoint, an example request and response, and notes on idempotency, side effects and limits.
6. **Never invent meaning.** A field description comes from the spec, a code comment or the type itself ("ISO 8601 timestamp", from `format: date-time`). Where the source says nothing about what a field means, write only what the schema constrains and list the field under Needs description with the owner of the handler. Do not guess what a status or flag "probably" means.
7. **Take examples from the spec** (`example`, `examples`). Where none exist, generate one from the schema with realistic values and label it `generated from schema` in the deliverable. Requests use `curl` with `$API_KEY` read from the environment. Every response example is valid JSON that validates against its schema.
8. **Mark deprecations.** Operations and fields flagged deprecated in the spec say so at the top of the page, name the replacement, and give the date or version the spec states. When the spec states none, leave it out.
9. **Verify.** Run the commands in `references/method.md`: spec lint, example validation, and the count check (every parameter, field and status code in the pages exists in the spec, and every one in the spec is on a page). Record the result. Where a command cannot run in this session, say so and list the check as not run.
10. **Map to paths.** Place files where the repo already keeps reference pages, in its front matter and naming style.
11. **Score and draft.** Fill `references/api-docs-template.md` and score it against the rubric.

## Output

- **Deliverable.** Follows `references/api-docs-template.md`, every section in order and within its word range. Match the specificity of `references/example-haverly.md`, not its lengths, product or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "API docs: <product> <scope> <YYYY-MM-DD>", skill_used: "artemis:api-docs", tags: ["artemis", "api-docs", "<audience slug>"])`, holding the page files. A same-day rerun for the same scope updates the saved artifact.
- **Score.** Against the rubric, routed by conventions section 6. A public result becomes a decision whatever the score.
- **Ends with.** One `yes_no` decision: "Open a PR adding the <scope> reference pages to <repo>?", with the score, the biggest reason (drift count or fields needing description), and the evidence link (the spec file at the commit read). The action is `{ "skill": "api-docs", "params": { "artifact_id": "<id>", "repo": "<owner/name>", "paths": ["<page paths>"] } }`.

### The closing block

End the run with the artifact link, a coverage line, the score and the Decisions block, as in conventions section 12. For this skill:

```text
Coverage: read openapi.yaml at 4be71d0 and src/routes/verifications.ts; spec lint and example validation run; 1 drift, 1 field needing description.
Score: 30/35

## Decisions
- D1 | yes_no | api-docs | Open a PR adding the verifications reference pages to haverly-example/haverly-docs? | recommend: yes | reason: counts match in both directions; 2 gaps listed with owners | score: 30/35 | evidence: openapi.yaml at 4be71d0 | artifact: apd-0016
```

### Carrying out a yes

This mode runs only on a decision answered yes. Through the `repo` adapter, open one PR from a new branch that adds or changes only the page paths in the artifact, titled `docs: API reference for <scope>`, with the coverage and drift tables in the PR body. Do not merge. Then `complete_decision(id, result_url)` with the PR URL, or `complete_decision(id, error)` when the PR could not be opened.

## Pitfalls

- Hand-writing pages the generator already builds from the spec.
- Describing a field's meaning from its name.
- Repeating authentication and pagination on every endpoint page.
- Examples that do not validate against the schema, or that carry a real key or a real person's email address.
- Documenting the code's behaviour when the spec disagrees, without saying so.
- Dropping deprecated operations. They stay, marked, with the replacement.

## Related

- `artemis:code-examples`: when SDK or CLI examples need running and updating.
- `artemis:docs-architecture`: when the reference needs a place in the docs structure.
- `artemis:docs-review`: when a page needs a style and consistency check.
- `artemis:changelog`: when the change that prompted the update needs release notes.
