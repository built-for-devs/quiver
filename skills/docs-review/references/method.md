# Method detail

## Doc types and what each is judged on

| Type | The reader's job | Judge on | Not a fault |
|---|---|---|---|
| Tutorial | Learn by doing a guided build | One path, every step works, ends with a visible result | Skipping alternatives |
| How-to | Finish a known task | Starts at the task, prerequisites stated, steps in order | Missing background |
| Reference | Look something up | Complete, accurate, same shape on every entry | No narrative |
| Explanation | Understand why | Accurate, scoped, links to the how-to | No steps |
| Quickstart | First working result, fast | Fewest steps to a visible result, copy-paste, output shown | Little detail |

## Structure checklist

- Title names the task or the thing, not the team's term.
- Prerequisites, with versions, come before step 1.
- One action per step; a step with two verbs is split.
- No heading deeper than H3; no heading with a single child.
- A how-to or quickstart of more than about 900 words is checked for a second task hiding inside.
- The last section says what the reader now has and where to go next, with a link.

## Style checklist

- Second person, imperative for steps, present tense.
- Average sentence length under 25 words; any sentence over 40 words is a finding.
- Each acronym spelled out at first use unless the audience's `customerLanguage` uses it bare.
- Dismissive words: "just", "simply", "easily", "obviously", "of course".
- Hype words and anything in `wordsToAvoid`.
- Passive voice where the actor matters ("the key is created" with no actor in a step).
- Link text that says "here" or "this page".

## Consistency method

For each product noun the doc uses, record every variant and where it appears:

| Term variants | Where | Source of truth | Recommended |
|---|---|---|---|
| "API key", "token", "secret" | steps 2, 4, 7 | `--api-key` flag in `src/cli/auth.ts` | API key |

The source of truth is the code, the UI string file or the OpenAPI spec, in that order of authority for what the product calls the thing.

## Code block checklist

1. Fence has a language tag.
2. No leading `$` or `>` prompt characters that break copy-paste, unless output is shown in the same block and separated.
3. Complete: imports, setup and the call, or a stated "continues from step 3".
4. Expected output shown, or the visible result described.
5. Versions pinned where behaviour depends on them (`npm install tidewire@2.4.0`).
6. No real secrets; placeholders in one style across the doc.
7. Every symbol, flag, endpoint and default exists in the source at the stated version. Record the file and line that confirmed it.
8. Error path: when the usual failure is known, a line says what the reader will see.

## Severity

| Severity | Meaning |
|---|---|
| Must fix | A reader following the doc fails or is misled: wrong command, wrong default, broken link, wrong claim |
| Should fix | A reader succeeds but loses time or doubts the doc: missing output, two names for one thing, a step with two actions |
| Nit | A matter of polish with a ready replacement |

## Worked finding

Location `docs/guides/forward-webhooks.md:41`. Category Code. Severity Must fix. Found: `tidewire listen --forward 3000`. Replace with: `tidewire listen --port 3000 --forward http://localhost:3000/hooks`. Why: `--forward` takes a URL; `src/cli/listen.ts:58` rejects a bare port.
