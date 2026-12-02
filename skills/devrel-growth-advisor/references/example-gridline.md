# Example: DevRel advice for Gridline

> Match its specificity (every fact sourced, one recommendation with its framework file cited, a revenue sentence with a current number, a failure mode with its signal, a plan of dated and owned tasks), not its framework area, numbers or recommendation.

One finished piece of advice, filled to `devrel-advice-template.md`, for an invented company: Gridline, a time-series database for IoT platform teams, Series A, two DevRel people (Ruth Okoye, lead; Sam Patel, developer advocate). Gridline and everything about it are invented.

## Title block

# DevRel advice: what should DevRel report to the board?

Audience: iot-platform-engineers · 2026-11-03 · Area: Reporting to leadership · Stage: Series A (from context) · Quiver: artifact "DevRel advice: what should DevRel report to the board? 2026-11-03"

## 1. The question

The CEO asked DevRel for one slide in the Q4 board deck. The team's current monthly report lists talks given, blog posts published and Discord members, and the CFO asked in the last budget review what DevRel returns.

| Fact | Value | Source |
|---|---|---|
| Monthly signups | 1,840 | Weekly report artifact, 2026-10-27 |
| Signups reaching First Value (first query on ingested data) | 22 percent | Journey audit artifact, 2026-09-15 |
| Median TTV | 3 days | Journey audit artifact, 2026-09-15 |
| Worst stage | Onboarding Setup: 41 percent drop at "connect a device" | Journey audit artifact, 2026-09-15 |
| Devs running in production | 118 accounts | Analytics adapter (PostHog), `ingest_volume_daily > 0` for 14 days |
| Revenue influenced | Not measured | No artifact or analytics event; accounts are not tagged by source |
| Discord members | 4,100 | Supplied by Ruth |

## 2. The answer

**Put the three North Stars on the slide, with median TTV as the headline, and move talks, posts and Discord members to the appendix.**

From `metrics-framework.md`, The Three North Stars and Reporting to leadership: a board reads outcomes, and activity reads as cost. Gridline already has two of the three North Stars. Developer Active Users is 22 percent of 1,840 signups, about 405 a month. Median TTV is three days, and the journey audit shows why: 41 percent of developers stall at "connect a device" in Onboarding Setup. That is the story the slide tells: where growth leaks, what DevRel is doing about it, and the number that will show it worked.

Use the executive summary formula from the same file. Headline: "405 developers reached First Value in October; median time to get there is 3 days." Evidence: "41 percent drop at device connection; the simulated-device quickstart ships this quarter to remove it." Watch item: "Revenue influenced is not measured yet; accounts are tagged by source from November, and the Q1 slide will carry it."

Discord members stays, but in the appendix as top-of-funnel health, one of the Five Key Numbers. I considered leading with devs in production (118) instead of TTV; it is the stronger revenue proxy, but the board can't see DevRel's hand in it until revenue influenced is measured, while TTV is a number DevRel moves directly.

## 3. Why it matters for revenue

This matters because it will reduce TTV by making it the number the board asks about every quarter, and TTV gates Developer Active Users: today 22 percent of signups, about 405 a month (journey audit and weekly report). Every point of First Value conversion is about 18 more active developers a month.

## 4. The failure mode

Reporting talks and posts because they are easy to count. The board reads activity as cost without return, and DevRel budgets are cut on exactly that slide. The signal: the CFO's question, "what does DevRel return?", has already been asked once.

## 5. One thing to do today

Ask engineering to tag new accounts created from a DevRel-sourced UTM so revenue influenced can be computed from November. Owner: Ruth. Quiver task "Tag DevRel-sourced accounts for revenue influence".

## 6. The plan

| # | Task (imperative) | Owner | Due | Moves |
|---|---|---|---|---|
| 1 | Tag accounts created from DevRel-sourced UTMs in the CRM sync | Ruth Okoye | 2026-11-07 | Revenue Influenced |
| 2 | Build the North Stars board in PostHog: active developers, median TTV, devs in production | Sam Patel | 2026-11-14 | Developer Active Users, TTV |
| 3 | Draft the Q4 board slide with the executive summary formula | Ruth Okoye | 2026-11-21 | TTV |
| 4 | Ship the simulated-device quickstart and measure the Onboarding Setup drop again | Sam Patel | 2026-12-12 | TTV |
| 5 | Report first revenue-influenced number to the CFO | Ruth Okoye | 2027-01-09 | Revenue Influenced |

Raised as one decision: create these 5 tasks?

## 7. The full work

`dashboards` builds the North Stars board in step 2; `leadership-report` writes the quarterly board section from it.

---

Score against the shipped `devrel-advice` rubric: framework fit 5, one specific recommendation 5, revenue connection 5, sourced facts 5, failure mode 5, next action and plan 5. Total 30 of 30, 10 out of 10. Sure yes: one recommendation with `metrics-framework.md` cited, a revenue sentence naming Developer Active Users with its current value and source, a next action saved as a task. Shape: strongest on sourced facts and the revenue line, because the journey audit already held the numbers; the one thing to watch is step 4, which depends on engineering time the plan does not show.

Decision raised: "Create the 5 tasks for the board reporting plan?" recommend yes, score 10/10, reason "every step moves a North Star the slide reports", evidence: the journey audit artifact, summary listing the five tasks as above.
