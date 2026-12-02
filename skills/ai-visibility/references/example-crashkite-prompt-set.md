# Example: AI visibility prompt set for Crashkite

> The prompt set draft, output type `ai-visibility-prompt-set`, that `write-set` saves for approval. Shown abridged; the saved draft holds every prompt. Match its specificity (every prompt traced to its source, every term traced to context), not its prompts, counts or engines.

Crashkite is an invented company: a crash-reporting SDK and dashboard for mobile teams shipping React Native and native iOS and Android apps. Its audience slug is `mobile-leads`. Competitors in its Quiver list: Crashbeacon and Faultline.

## Title block

# AI visibility prompt set: mobile-crash-reporting

Category: mobile crash reporting · Audience: mobile-leads · 32 prompts: 16 problem-aware, 8 comparison, 8 branded · Weekly, Monday · Quiver: quivergtm.dev/a/art_51b7a2

## 1. Match lists

| List | Terms | Source |
|---|---|---|
| brand_terms | Crashkite, crashkite.dev, Crash Kite | `positioningStatement`, domain from context |
| competitor_terms | Crashbeacon, Faultline | `list_competitors` |
| domains | crashkite.dev, docs.crashkite.dev, blog.crashkite.dev | context, workspace domains |

## 2. Problem-aware prompts

| Id | Prompt | Written from |
|---|---|---|
| pa-01 | How do I find out why my React Native app crashes only on some Android devices? | `coreProblem` |
| pa-02 | What is the best way to get readable stack traces from a release iOS build? | `customerLanguage`: "our release traces are unreadable" |
| pa-03 | How can a small mobile team tell which crashes affect the most users? | research entry 14, quote 2 |

## 3. Comparison prompts

| Id | Prompt | Competitor |
|---|---|---|
| cp-01 | What are the alternatives to Crashbeacon for a React Native app? | Crashbeacon |
| cp-02 | Faultline vs other crash reporting tools for mobile teams | Faultline |

## 4. Branded prompts

| Id | Prompt | What it checks |
|---|---|---|
| br-01 | What does Crashkite do? | how assistants describe the product |
| br-02 | Is Crashkite a good fit for a team of ten mobile engineers? | which audience assistants place it with |

## 5. Run plan

| Engine path | Engines | Calls per run | Skipped and why |
|---|---|---|---|
| Treg | ChatGPT, Claude, Gemini, Perplexity, Google AI Overviews, Google AI Mode | 192 answers plus 192 scoring calls | none |

## Open decisions

- D1 | yes_with_changes | ai-visibility | Approve the prompt set 'mobile-crash-reporting' (32 prompts) as drafted? | recommend: yes | reason: half the set is problem-aware and every term is traced | score: 8.5/10 | evidence: context version 4 | artifact: quivergtm.dev/a/art_51b7a2
