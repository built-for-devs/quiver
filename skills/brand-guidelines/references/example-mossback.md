# Example: Brand guidelines for Mossback

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Mossback is an invented company: an open-source-first API mocking tool with a hosted plan. Links and values are invented for this example.

## Title block

# Brand guidelines: Mossback

Mode: build · 2026-08-19 · Owner: Lena Park (design lead) and Kofi Mensah (content) · Context version read: v14 · Quiver: artifacts/188

## 1. Who we are

> Mossback lets backend teams run realistic mock services from an OpenAPI file, in tests and in staging, with no hand-written stubs.

Audience: backend engineers who write integration tests against services they do not control. Their problem: stubs drift from the real service and tests pass against a lie.

## 2. Voice

| Attribute | What it means | Do | Don't | Example and source |
|---|---|---|---|---|
| Plain | Short sentences, common words | Say "start the server" | Say "instantiate the mock runtime" | "Start the server with one command." (docs/quickstart) |
| Exact | Numbers, flags and names are written out | Name the flag and the default | Say "configure as needed" | "Set `--latency 200` to add 200 ms." (docs/flags) |
| Direct about limits | Says what the tool does not do | State the limit where the reader needs it | Hide limits in a footnote | "Mossback does not record real traffic." (docs/faq) |
| Dry | Humor stays small and rare | One dry line in a blog post | Jokes in docs or incident updates | "The stub was right once." (blog/stubs-drift) |

| Situation | What changes | What never changes | Published example |
|---|---|---|---|
| Docs | Imperative, second person | Exact flags and defaults | docs/quickstart |
| Changelog | Past tense, one line per change | The issue link | changelog/2.4.0 |
| Social | Shorter, one dry line allowed | No claim without a link | thread/2026-06-30 |
| Support | Names the person helping | Says what happened and what is next | no published example |
| Incident update | Facts and times only | Own the cause when known | status/2026-05-12 |

## 3. Vocabulary

| Use | Why | Source |
|---|---|---|
| mock service | Term used by 6 of 8 interviewees | research/61 |
| OpenAPI file | Matches how users name it | quotes/22 |

| Avoid | Why | Use instead |
|---|---|---|
| seamless | `wordsToAvoid`; says nothing checkable | state the step removed |
| leverage | `wordsToAvoid` | use |
| stub generator | Users read it as hand-written stubs | mock service |

| Name or term | Exact form | Definition or note | Source |
|---|---|---|---|
| Product | Mossback | Never "MossBack" | brand/wordmark |
| Hosted plan | Mossback Cloud | Never "Mossback SaaS" | pricing page |
| Replay | replay | Lowercase in prose; capital R only as a button label | docs/replay |

| Their words | Our words | Source |
|---|---|---|
| "fake API" | mock service | quotes/22 |

Two spellings, "open source" and "open-source", appear. Open decision 2 asks which wins.

## 4. Writing rules

| Rule | Applies to | Source |
|---|---|---|
| Put code in backticks and fenced blocks with a language tag | docs, blog | observed in 40 of 41 docs pages |
| Write numbers as digits | all | `brandVoice` line 3 |
| Link the first mention of a flag to its reference page | docs | observed in docs/quickstart |
| Write in the second person | docs, support | observed |

## 5. Examples

| This | Not that | What differs | Source |
|---|---|---|---|
| Start the server with one command. | The user may wish to utilize a single command in order to start the server. | Direct versus padded | docs/quickstart |
| Set `--latency 200` to add 200 ms. | Latency can be adjusted as needed. | Exact versus vague | docs/flags |
| Mossback does not record real traffic. | Mossback focuses on mocking rather than recording. | Names the limit | docs/faq |
| 2.4.0 adds replay for failed requests (#412). | We are excited to announce replay! | Facts and link versus announcement | changelog/2.4.0 |
| The stub was right once. | Stubs can sometimes become outdated. | Dry versus flat | blog/stubs-drift |
| Tests failed from 09:12 to 09:41 UTC. A bad config shipped. We reverted it. | We experienced a brief disruption. | Times and cause | status/2026-05-12 |

Counter-examples are drafted from the real sentence beside them.

## 6. Visual rules

| Area | Rule | Source | Status |
|---|---|---|---|
| Logo and clear space | Clear space equals the height of the "M" | Lena Park, Figma file "Mossback brand" | provided |
| Logo misuse | No stretching, no color change | Lena Park | provided |
| Color | Moss `#3B5D3A`, Ink `#14181F`, Paper `#F7F6F2` | Lena Park | provided |
| Type | Headings in the typeface named in the brand file; code in a monospaced system font | Lena Park | provided |
| Imagery | not provided | none | not provided |
| Diagrams | not provided | none | not provided |
| Code blocks | Dark background, 14 px | asset: docs stylesheet | from asset |

## 7. Using it by channel

| Channel | Voice dial | Vocabulary notes | Rules that matter most |
|---|---|---|---|
| Docs | Plain, exact | Use "mock service" | Code in fenced blocks; link first flag mention |
| Blog | Plain, one dry line | Avoid the words in section 3 | Numbers as digits |
| Social | Direct, shorter | Avoid the words in section 3 | No claim without a link |
| Email | Plain, second person | Use their words | Name the sender |
| Support | Direct about limits | Use "mock service" | Say what happened and what is next |
| Sales | Exact | Use "OpenAPI file" | Claims from proof points |

## 8. Context gaps and proposals

| Finding | Evidence | Context field | Proposed addition |
|---|---|---|---|
| "mock service" used in 38 published pages, not in `wordsToUse` | docs/quickstart, docs/faq | `wordsToUse` | mock service |
| An avoided word appears in the published post blog/launch-2.0 | blog/launch-2.0 | none | Edit the post; no context change |
| "Direct about limits" is not in `brandVoice` | docs/faq, docs/replay | `brandVoice` | Add: "States limits where the reader needs them." |

## 9. Changelog

| Date | Context fields changed | What changed here | Context version |
|---|---|---|---|
| 2026-08-19 | none | Built from context and 41 published pages | v14 |

## Open decisions

1. Publish these brand guidelines as the workspace's brand reference? Recommend: yes.
2. Which spelling wins, "open source" or "open-source" as an adjective? Recommend: "open-source", matching 29 of 41 pages. Owner: Kofi Mensah.
3. Imagery and diagram rules: owner Lena Park.
