# Prompt set template

The skeleton for `write-set` mode. The approved set becomes `aiVisibility.sets.<slug>` in context through a proposal; this artifact is the draft a person approves with a `yes_with_changes` decision.

## Title block

- **Purpose:** tells the approver which category and audience the set covers.
- **Length:** 20 to 50 words.
- **Structure:** `# AI visibility prompt set: <slug>`, then one line: category, audience, prompt count by group, cadence and weekday, Quiver artifact link.
- **Voice notes:** no adjectives.

## 1. Match lists

- **Purpose:** the approver checks the names the scorer will match.
- **Length:** 40 to 120 words.
- **Structure:** a table:

  | List | Terms | Source |
  |---|---|---|

  Rows: `brand_terms`, `competitor_terms`, `domains`. Source names the context field or `list_competitors`.
- **Voice notes:** every competitor term traces to `list_competitors`; never an invented name.

## 2. Problem-aware prompts

- **Purpose:** the discovery prompts, the ones that count most.
- **Length:** 80 to 600 words.
- **Structure:** a table:

  | Id | Prompt | Written from |
  |---|---|---|

  Written from names the `coreProblem` phrase, `customerLanguage` entry or research quote it came from.
- **Voice notes:** the audience's words; no brand term or competitor term in any prompt.

## 3. Comparison prompts

- **Purpose:** prompts where a buyer weighs alternatives.
- **Length:** 40 to 300 words.
- **Structure:** a table:

  | Id | Prompt | Competitor |
  |---|---|---|

- **Voice notes:** one competitor per prompt; phrased the way a buyer asks.

## 4. Branded prompts

- **Purpose:** prompts that show how assistants describe the brand once asked.
- **Length:** 30 to 200 words.
- **Structure:** a table:

  | Id | Prompt | What it checks |
  |---|---|---|

- **Voice notes:** neutral questions; never leading.

## 5. Run plan

- **Purpose:** the approver sees what a run costs and which engines it reaches.
- **Length:** 30 to 100 words.
- **Structure:** a table:

  | Engine path | Engines | Calls per run | Skipped and why |
  |---|---|---|---|

- **Voice notes:** call counts are prompts times engines plus one scoring call per answer.

## Open decisions

- **Purpose:** the approval.
- **Length:** 20 to 80 words.
- **Structure:** one line in the conventions Decisions format: `- D1 | yes_with_changes | ai-visibility | Approve the prompt set '<slug>' (<n> prompts) as drafted? | recommend: yes | reason: <one line> | score: <n>/10 | evidence: <context version or research link> | artifact: <artifact link>`.
- **Voice notes:** one decision only.
