> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Research synthesis for Pipelinekit

Pipelinekit is an invented company: a build-cache and pipeline-analysis tool for CI systems. Every figure below belongs to the invented workspace.

## Title block

# Research synthesis: why teams stop trusting CI caches

Audience: platform-engineers · 2026-11-27 · Owner: Mara Ellison, product marketing · Mode: analyze existing assets, mine online signal · Quiver: research entry "Research synthesis: why teams stop trusting CI caches 2026-11-27"

## 1. Question and evidence base

Question: what makes a platform engineer disable a build cache that was working?

| Source | Type | Count | Date range | Segment | Independent? |
|---|---|---|---|---|---|
| Customer interviews (meetings adapter) | Transcript | 9 | 2026-03 to 2026-10 | Series B to D, 40 to 300 engineers | Yes |
| Support tickets tagged `cache` | Ticket | 62 | 2026-05 to 2026-11 | All tiers | Partly (11 from two accounts) |
| Competitor reviews, G2 | Review | 31 | 2025-12 to 2026-11 | 50 to 1,000 employees | Yes |
| r/devops and Hacker News threads | Post | 18 | 2026-01 to 2026-11 | Mixed | Yes |

Bias: tickets skew toward failures; Reddit skews skeptical and hands-on; G2 reviewers skew toward strong opinions. Enterprise buyers (1,000+ engineers) have two interviews, below the five needed, so no enterprise conclusions are drawn.

## 2. Themes

### Theme 1: A stale hit costs more than a miss
Engineers disable caching after one wrong artifact reaches a release. Frequency: 7 of 9 interviews, 14 of 18 threads. Intensity: High ("I stopped trusting green builds"). Confidence: High (four independent source types, unprompted in 5 interviews). Implication: lead messaging with correctness proof, not speed.

- "We turned the cache off the week a stale protobuf shipped. Nobody asked to turn it back on." (interview 4, 2026-06-12)
- "Fast and wrong is the worst combination." (r/devops, 2026-09-03)

### Theme 2: Nobody can see why a key missed
Frequency: 6 of 9 interviews, 22 of 62 tickets. Intensity: Medium. Confidence: High. Implication: the cache-key diff view is a first-impression feature.

### Theme 3: Price of cold CI minutes is felt by finance, not engineers
Frequency: 3 of 9 interviews, no threads. Intensity: Medium. Confidence: Low (one segment, prompted). Not proposed to context.

Contradiction: eight interviewees said speed is the reason they adopted caching; every one of the seven who disabled it named correctness.

## 3. Quote bank

| Theme | Verbatim quote | Source and URL | Date | Role or segment signal | Tag |
|---|---|---|---|---|---|
| 1 | "I stopped trusting green builds." | interview 7 (transcript in Quiver) | 2026-08-20 | Staff platform engineer, 120 engineers | pain |
| 2 | "Tell me which input changed and I'll forgive the miss." | G2 review of a competitor, 2026-07-14 | 2026-07-14 | DevOps lead, 300 employees | outcome |

## 4. Jobs and personas

| Segment | Functional job | Emotional job | Social job | Trigger event | Alternatives considered |
|---|---|---|---|---|---|
| Series B to D platform teams | Cut CI time without changing release safety | Stop worrying a green build is wrong | Look reliable to product engineers | A slow-build complaint in the engineering channel | Self-hosted remote cache, larger runners, doing nothing |

Personas: not requested.

## 5. Competitive intelligence

| Competitor | What customers praise | What frustrates them | Unmet need | Switching trigger | Source and date |
|---|---|---|---|---|---|
| Hosted cache A | Setup in one config line | Misses with no explanation | Key diff | Second stale-artifact incident | G2, 2026-07 |

Skipped: competitor B. Only two reviews exist in the window, below the minimum for a conclusion.

## 6. Research gaps

| What is still unknown | Why it matters | Cheapest way to find out | Mode | Owner |
|---|---|---|---|---|
| Enterprise reasons for disabling caches | Two interviews only | Five interviews with 1,000+ engineer teams, recruited through customer success | Go ask | Dev Okafor |
| Whether a key diff view changes re-enable rates | Theme 2 implication is untested | Survey disabled-cache accounts in the product | Go ask | Mara Ellison |

## 7. Context proposals

| Field | Proposed value | Evidence | Confidence |
|---|---|---|---|
| `customerLanguage` | adds "stopped trusting green builds", "fast and wrong", "which input changed" | Interviews 4 and 7, r/devops 2026-09-03 | High |
| `objections` | adds "a stale hit ships a bad release" | 7 of 9 interviews | High |

## Open decisions

1. Add the three phrases to `customerLanguage`? Recommend: yes, High confidence from four source types.
2. Add the stale-hit objection to `objections`? Recommend: yes.
