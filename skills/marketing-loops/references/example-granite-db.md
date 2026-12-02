# Example: Loop spec for Granite DB

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished spec, filled to `loop-spec-template.md`, adapted from the striking-distance push loop in `loop-catalog.md`, for an invented company: Granite DB, a hosted Postgres service with database branching for teams of 5 to 60 engineers.

## Title block

# Loop spec: The striking-distance push loop

Audience: platform-engineers · 2026-11-12 · Owner: Shira Cohen, content · Adapted from: striking-distance push loop · Quiver: artifact "Loop spec: striking-distance push 2026-11-12"

## 1. Purpose and fit

The loop moves pages that already rank in positions 8 to 20 onto the first page.

| Check | Answer | Source |
|---|---|---|
| Outcome protected or grown | Organic signups from docs and guide pages | Context, `businessModel` |
| Signal and its volume per period | 61 query and page pairs with at least 200 impressions in 28 days | Search Console, last 28 days |
| Strategy or creative direction needed each run? | No, edits answer a named gap | Method |
| Does anyone act on the output? Who? | Shira Cohen approves and publishes each edit | Supplied by the person |

## 2. Cadence and trigger

| Part | Value | Why |
|---|---|---|
| Check cadence | Weekly, Monday | Rankings move slowly; daily checks are noise |
| Acts when | A page ranks 8 to 20 for a query with 200 or more impressions in 28 days, or ranks 1 to 5 with a click-through rate under half its neighbors | Impression floor keeps a position meaningful |

Expected share of runs that act: about 3 in 4, because 61 pairs qualify. After a push, a page is left alone for four weeks.

## 3. Loop body

| Step | Action | Skill or adapter used | Reads | Produces |
|---|---|---|---|---|
| 1 | Pull query and page pairs for 28 days | `search-console` | Positions, impressions, clicks | Candidate list |
| 2 | Read the top three results and name why each outranks the page | `seo-audit`, `treg` (SERP) | Live results | Gap reason per candidate |
| 3 | Draft the smallest change that closes the gap | `copywriting`, `site-architecture` | Page, brand voice | Staged edit |
| 4 | Record starting position and click-through rate | `analytics` | Baseline | Baseline row |

Without `treg`, step 2 is blocked: connect Treg for live SERPs, or paste the three result URLs per query.

## 4. Self-check

| Risk of a false signal | Check run before acting | Result if it fails |
|---|---|---|
| Two Granite pages compete for the query | Search Console shows both pages for the query | Fix the conflict first, skip the push |
| Fewer impressions than the floor | Count against 200 | Skip the pair |
| Search Console data is more than 3 days old | Compare the last data date to the run date | Report "stale", take no action |

## 5. State and idempotency

| Item | Kept as | Written when | Expires |
|---|---|---|---|
| Last run | `last_seen("striking-distance")` | After the report is saved | Never |
| Pages edited | `mark_seen("striking-distance", [page url])` | After the edit is approved | 28 days |
| Pushes per page | Counter in the run record | After each push | After a page moves |

## 6. Stop and bail-out

| Condition | Loop does | Who is told |
|---|---|---|
| No candidates above the floor | Output `striking-distance: nothing new (threshold 200 impressions).` | No one |
| Two pushes on one page with no movement | Stop pushing that page, raise an `answer` decision | Shira Cohen |
| Search Console call fails twice | Record the failure in the coverage line, end the run | Shira Cohen |
| Kill switch | The person disables the job in the agent config | Shira Cohen |

## 7. Actions and guardrails

| Action | Tier (1 autonomous-safe, 2 gated) | Gate | Cap | Suppression or allowlist |
|---|---|---|---|---|
| Read Search Console and SERPs | 1 | None | 50 queries per run | None |
| Draft the page edit | 1 | None | 5 pages per run | None |
| Publish the edit | 2 | `yes_no` decision per page | 5 per week | Docs and guide pages only |

## 8. Output and schedule

Staged edits with the query, the reason, the change and the baseline.

| Output | Destination | Format | When nothing crossed the threshold |
|---|---|---|---|
| Staged edits | Quiver artifact | One section per page | Single line, no artifact |
| Baselines | Quiver metrics (`record_metrics`) | Position and click-through rate | None written |

Schedule: Monday 09:00 in the agent's job config, set by Shira Cohen.

## Open decisions

1. Run the striking-distance push loop every Monday with the guardrails above? Recommend: yes.
2. Connect Treg for live SERPs in step 2? Recommend: yes; without it the step is blocked.
