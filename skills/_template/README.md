# Skill template

Copy this folder to write a new Artemis skill, in this plugin or in your own plugin layer.

```
cp -R skills/_template skills/<your-skill>
mv skills/<your-skill>/SKILL.template.md skills/<your-skill>/SKILL.md
```

The template's working file is `SKILL.template.md`, not `SKILL.md`, because every `SKILL.md` under `skills/` loads as a command. Renaming it is what turns the copy into a skill.

Then:

1. Set `name` to the folder name. The command is `/artemis:<folder>`; the folder name decides it.
2. Fill the `metadata` contract. The keys are defined in `skills/conventions/SKILL.md`, section 0.
3. Rename `references/deliverable-*.md` and `references/example-deliverable.md` after your deliverable (`launch-kit-template.md`, `launch-kit-rubric.md`, `example-<company>.md`) and update the links in `SKILL.md`.
4. Write three or more evals in `evals/evals.json`, one phrased casually.
5. Run `npm test` and `claude plugin validate .` from the repo root, and `node dist/src/cli.js eval <your-skill>` after `npm run build` (see docs/RELEASING.md).

A skill doesn't ship without its template, its rubric (when it scores or ranks), its example and its evals.
