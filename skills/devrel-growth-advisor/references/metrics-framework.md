# Metrics Framework

*From DevRel as a Growth Function: full framework reference*

---

## The Three North Stars

Everything rolls up to these three metrics. If you can only bring three numbers to a leadership meeting, these are the three.

| North Star | What it measures | Why it matters |
|-----------|----------------|---------------|
| **Developer Active Users** | Activated users: not signups | Signups are vanity. Activated users are the real audience. Measures whether DevRel is bringing in developers who actually use the product. |
| **Time-to-Value (TTV)** | Discovery to First Value moment (median) | The conversion rate of developer attention into activated users. The most actionable leading indicator. |
| **Revenue Influenced** | Revenue from accounts where a developer engagement preceded conversion | The direct business case for DevRel's existence. Requires multi-touch attribution across DevRel touchpoints. |

**Definition: Developer Active User**
Not a signup. Not someone who called the API once. An activated developer is one who has reached the First Value moment and has used the product in the last 30 days. Define this precisely for your product before tracking it.

---

## The Five Key Numbers

The complete DevRel story in five data points. Bring these to every board meeting.

| # | Metric | What it tells you |
|---|--------|------------------|
| **1** | New developers from new accounts | Pure acquisition: how many net-new developers came in from net-new accounts this period |
| **2** | Avg product usage per developer | Adoption depth: are developers going deeper or staying shallow? |
| **3** | Developers running in production | Success rate: this is the moment DevRel work becomes real revenue |
| **4** | Developers from mid-market+ accounts | Revenue quality: big accounts have bigger expansion potential |
| **5** | Total community members | Top-of-funnel health: leading indicator for future acquisition |

---

## Revenue Influence Attribution

Revenue influence is the most important metric to build and the hardest to set up. Here's how to do it:

**What counts as a DevRel touchpoint:**
- Documentation visit before or during sales cycle
- Community participation (question asked/answered, Discord/Slack active)
- Content engagement (blog, tutorial, video view)
- Event attendance (conference, webinar, meetup)
- Direct developer advocacy interaction

**How to attribute:**
1. Tag all DevRel touchpoints in your CRM/analytics
2. For each closed-won deal, identify whether any DevRel touchpoint appeared in the buyer journey
3. "Revenue influenced" = the sum of ARR from deals with at least one DevRel touchpoint
4. This is multi-touch attribution: DevRel doesn't have to be the first or only touchpoint

**What to report:**
- Total revenue influenced (period)
- By touchpoint type (docs vs. community vs. content vs. events)
- Average deal size by first DevRel touchpoint (reveals highest-intent channels)

**The sentence that earns budget:** "$X in revenue this period is directly traceable to DevRel touchpoints."

---

## Vanity metrics to replace

| Instead of reporting this (activity) | Report this (outcome) |
|---------------------------------------|----------------------|
| Blog posts published | Signups attributed to blog content |
| Conference talks given | Accounts influenced by conference presence |
| Community members | Active community members (monthly engagement) |
| Social followers | Traffic driven by social content |
| Events hosted | Developer activations from event attendees |
| Support questions answered | Support deflection rate via community |
| GitHub stars | GitHub contributors + issue close rate |
| Newsletter subscribers | Newsletter click-to-activation rate |

---

## OKR Framework for DevRel

**Rule**: Every Key Result must be an outcome metric, not an activity metric. If a KR could be achieved without actually helping any developer, it's the wrong KR.

**Test for a good KR**: Could you hit this number in a way that actively hurts the developer experience? If yes, it's still an activity metric dressed up as an outcome.

### OKR template

```
Objective: [Aspirational outcome, connects to company goal]

Key Result 1: Reduce median TTV from [X] to [Y] by [date]
Key Result 2: Grow developer active users from [X] to [Y] by [date]
Key Result 3: Increase revenue influenced to $[X] by [date]
Key Result 4 (optional): Improve [stage] → [stage] funnel conversion from X% to Y%
```

### Mapping OKRs to company stage

| Company goal | DevRel OKR angle |
|-------------|----------------|
| Grow MRR | Revenue influenced + dev active users |
| Achieve Series A metrics | TTV + activation rate + community health |
| Enter enterprise market | Mid-market+ dev count + enterprise adoption |
| Reduce churn | Production deployment rate + expansion metrics |
| Improve NPS | Feedback loop closure rate + community satisfaction |

---

## Metrics Dashboard: What to build

**Minimum viable metrics setup** (can be built in a spreadsheet):
- North Stars tracked monthly (3 numbers)
- Five Key Numbers tracked monthly
- Journey funnel conversion by stage
- TTV milestones tracked

**Full dashboard** (the DevRel Metrics Dashboard app from builtfor.dev delivers this):
- All North Stars + Five Key Numbers with period-over-period comparison
- Journey funnel visualization with conversion rates
- TTV milestone tracking with trend lines
- Content performance by channel (traffic, signups attributed)
- Feedback pipeline (submitted → categorized → routed → shipped → loop closed)
- Revenue influence by touchpoint
- Community health metrics
- Three views: Executive, DevRel Team, Product Partnership

---

## Reporting to leadership

### The executive summary formula

Lead with the most important story. Three sentences:
1. The headline number (North Star that moved most significantly)
2. The supporting evidence (what drove it)
3. The risk or watch item (what needs attention)

**Example:** "Revenue influenced hit $1.82M this month: up 18% and the highest month on record. $757K of that is directly traceable to developer feedback we shipped this period, including the SDK simplification that doubled onboarding completion rates. The one watch item: TTV increased from 19 to 20 minutes, the first reversal in six months, and we're investigating the root cause before it compounds."

### The budget defense formula

When budget is at risk, lead with ROI:
- Developer acquisition cost vs. developer lifetime value
- Revenue influenced vs. DevRel program cost
- "Without DevRel, this revenue doesn't happen" (be specific about which touchpoints are DevRel-owned vs. shared)

### The "we got cut" prevention formula

Build this data before you need it:
- Track revenue influenced month-over-month from day one
- Document every "you asked, we built" win with revenue impact
- Maintain a slide showing DevRel attribution across the funnel

A DevRel team that can show $1.82M in monthly revenue influence doesn't get cut. A DevRel team that shows "we published 8 blog posts and hosted 3 events" does.
