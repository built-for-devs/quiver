# Prompt Library

*Ready-to-use prompts from DevRel as a Growth Function: copy-paste into any AI assistant*

---

## Developer Journey Prompts

### Journey Audit Debrief
Use after completing a Developer Journey Audit. Paste your findings and get a prioritized action plan.

```
I just completed a Developer Journey Audit for [product name]. Here are my findings by stage:

DISCOVERY: [paste findings / failed checklist items]
FIRST IMPRESSION: [paste findings]
ONBOARDING SETUP: [paste findings]
FIRST VALUE: [paste findings, include TTV number if you have it]
ADOPTION: [paste findings]
EXPANSION: [paste findings]
ADVOCACY: [paste findings]

Using the DevRel as a Growth Function framework:
1. Identify the 3 highest-severity findings most likely causing developer drop-off and revenue loss
2. Identify the 3 quickest wins I can ship in the next 2 weeks with minimal engineering involvement
3. For each top-3 severity finding, write a one-paragraph brief I can use to get product team buy-in
4. Tell me which stage has the most systemic friction and why
```

### TTV Diagnosis
Use when you have TTV data and want to identify where time is being lost.

```
My product's current time-to-value data is:

- Homepage to signup: [X minutes]
- Signup to first API call / first action: [X minutes]
- Signup to quickstart completion: [X minutes]
- Signup to first real integration: [X days]
- Signup to production deployment: [X days]
- My target TTV: [X minutes]
- The First Value moment for my product is: [describe]

My product: [brief description]
My ICP developer: [describe]

1. Identify where the biggest time gap is and what's likely causing it
2. Suggest 3 specific interventions to reduce TTV by at least 30%
3. Write a one-sentence framing of the TTV problem I can use with leadership
```

### Quick Win Identifier
Use after completing an audit to prioritize the highest-impact near-term fixes.

```
I've completed my Developer Journey Audit. Here are my findings:

Top friction points identified:
[list 5-10 findings with stage and severity]

Constraints:
- Engineering bandwidth available in next 2 weeks: [minimal / moderate / good]
- Content/docs I can change myself without engineering: [yes/no]
- Community channels active: [list]

1. The 3 quick wins I should ship in the next 2 weeks: ranked by developer impact, not engineering effort
2. For each: what exactly to change, how to measure before/after, how to communicate the change
3. The one thing that looks like a quick win but actually isn't: and why I should avoid it
4. The "worth doing even though it takes 60 days" fix I should start planning now
```

---

## Metrics Prompts

### Build Your Metrics Story
Use to translate raw data into a leadership narrative.

```
I need to build a DevRel metrics narrative for [audience, e.g., board meeting / quarterly review / budget conversation].

Three North Stars:
- Developer active users: [current] vs [prior] (target: [target])
- Time-to-value (median): [current] vs [prior] (target: [target])
- Revenue influenced: [current] vs [prior] (target: [target])

Five Key Numbers:
- New developers from new accounts: [current] vs [prior]
- Avg product usage per developer: [current] vs [prior]
- Developers running in production: [current] vs [prior]
- Developers from mid-market+ accounts: [current] vs [prior]
- Total community members: [current] vs [prior]

Journey funnel (conversion rates):
- Discovery → First Impression: [X%] vs [prior X%]
- First Impression → Onboarding Setup: [X%] vs [prior X%]
- Onboarding Setup → First Value: [X%] vs [prior X%]
- First Value → Adoption: [X%] vs [prior X%]
- Adoption → Expansion: [X%] vs [prior X%]

Key programs run this period: [list 2-3]
Key changes shipped: [list 2-3]

1. Write the 3-sentence executive summary that leads the report
2. Identify the single most compelling trend
3. Identify the single biggest risk or concern
4. Write the revenue influence paragraph: language a CFO would understand
5. Suggest 2 things to double down on and 1 thing to stop based on this data
```

### OKR Builder
Use at the start of each quarter to set outcome-based OKRs.

```
I'm setting DevRel OKRs for [Q? / timeframe].

Company context:
- Stage: [Seed / Series A / Series B / etc.]
- Primary company goal this quarter: [describe]
- Our biggest developer adoption challenge: [describe]

Current baseline metrics:
- TTV: [X minutes/days]
- Developer active users: [X]
- Funnel stage with worst conversion: [stage name] at [X%]
- Revenue influenced this quarter: [$X]

Write 3-5 DevRel OKRs using this format:
Objective: [aspirational outcome]
Key Result 1: [specific, measurable, time-bound]
Key Result 2: [specific, measurable, time-bound]
Key Result 3: [specific, measurable, time-bound]

Rules: Key Results must be outcome metrics, NOT activity metrics. Every KR must have a clear line to revenue or developer adoption.
```

---

## Feedback Loop Prompts

### Feedback Pattern Analysis
Use weekly or monthly to identify themes from your feedback channels.

```
Here is developer feedback I've collected this [week/month] from [channels]:

[Paste or describe 10-20 feedback items. Summaries are fine.]

My product: [brief description]
My ICP developer: [describe]

1. Identify the top 3 themes (patterns across multiple pieces of feedback)
2. For each theme, assess severity: High (developer drops off) / Medium (friction) / Low (polish)
3. Classify each by category: Bug / Docs / Feature Request / Onboarding Friction / Integration / Pricing
4. Identify which developer journey stage each theme affects
5. Write a one-paragraph brief for the product team for the #1 theme: framed as a developer problem, not a feature request
6. Suggest the "you asked, we built" communication I should send once the top issue is fixed
```

### Loop Closure Message Generator
Use after a product change ships that originated from developer feedback.

```
A product change just shipped that was directly driven by developer feedback.

What developers asked for: [describe the original feedback]
What shipped: [describe the change]
Who submitted the original feedback: [names/usernames if known, or "several community members"]
Where to communicate this: [email / community forum / changelog / LinkedIn]

Write:
1. A direct response to the developers who submitted the feedback (personal, specific, warm)
2. A public "you asked, we built" post for [the platform specified above]
3. A one-line changelog entry

Tone: direct, no corporate language, sounds like a human wrote it
```

---

## Content Prompts

### Content Angle Generator
Use when you have a topic but need the right hook for each platform.

```
I want to create content about: [topic]

My product: [brief description]
My ICP developer: [describe]
Developer journey stage this serves: [Discovery / First Impression / Onboarding Setup / First Value / Adoption / Expansion / Advocacy]

Generate platform-native angles for:
1. Blog post: Title + first paragraph (education-first, no pitch energy)
2. LinkedIn post: Opening hook + structure (story-driven)
3. Twitter/X thread: First tweet (must stand alone) + thread outline (5-7 tweets)
4. Dev.to post: Title + intro paragraph (technical depth, teaching tone)
5. Reddit: Which subreddit(s) + title + first paragraph (genuine contributor energy, zero pitch)
6. HN submission: Title + author comment (factual, no marketing language)

For each: flag if the angle crosses into pitch territory and suggest how to pull it back.
```

### Competitive Content Brief
Use to plan migration guides and comparison content.

```
I want to write a [migration guide / honest comparison] targeting developers who use [Competitor].

About the competitor:
- What they're good at: [honest]
- Where they fall short: [honest]
- Pricing vs. ours: [brief]
- Developers who should stay with them vs. switch: [honest segmentation]

About our product:
- What we're genuinely better at: [specific]
- What's harder after switching: [honest tradeoffs]
- Migration complexity: [Low / Medium / High]

1. Title and meta description for maximum SEO intent capture
2. Complete outline (section by section)
3. Intro paragraph: honest, helpful, zero pitch energy
4. The 3 most common migration gotchas I need to document thoroughly
5. The "who should choose each" section: the trust-building section
6. The CTA that earns the click rather than demanding it
```

---

## Team & Leadership Prompts

### DevRel Hire Brief
Use when drafting a job description or evaluating candidates.

```
I'm [hiring for / evaluating] a DevRel role at [company name].

Company context:
- Stage: [Seed / Series A / Series B / etc.]
- Team size: [current DevRel team size]
- Product: [brief description]
- Primary challenge: [what is DevRel most needed to solve right now?]

Role type: [Developer Advocate / DevRel Lead / Head of DevRel / Technical Writer / Community Manager]
Must-haves: [list 2-3]
Nice-to-haves: [list 1-2]

1. The 3 non-negotiable criteria for this role
2. 5 interview questions that reveal whether a candidate thinks in outcomes vs. activities
3. The "about the role" paragraph that attracts the right candidates and repels the wrong ones
4. The one red flag that should be disqualifying for this stage
5. The 30-day success criteria for this hire
```

### First 30 Days Audit Plan
Use in your first week to structure your audit approach.

```
I just joined [company name] as [role title]. I need to plan my first 30-day audit.

Context:
- Product: [brief description]
- Company stage: [Seed / Series A / Series B / etc.]
- Existing DevRel: [none / small team / established program]
- What leadership says the biggest challenge is: [describe]
- My initial instinct about the real challenge: [describe]

1. A prioritized week-by-week audit plan for Days 1-30
2. The 10 most important people to talk to (by role) and the key question for each
3. The 3 metrics I should establish as baselines in Week 1: before I change anything
4. How I should walk the developer journey myself: what to do, in what order, what to document
5. The outline for the "State of DevRel" report I'll deliver at Day 30
6. The most common trap new DevRel leaders fall into in their first 30 days: and how to avoid it
```

---

## The Meta-Prompt

When you're working on something that doesn't fit a specific template, use this.

```
I'm working on [describe what you're trying to accomplish].

My context:
- Product: [brief description]
- Company stage: [stage]
- Team size / resources: [context]
- What I already know / have done: [context]
- What I'm stuck on or uncertain about: [the actual question]

Please approach this using the DevRel as a Growth Function framework:
- Connect my situation to the relevant chapter/framework
- Give me the opinionated recommendation, not a list of options
- Tell me what to do first and why
- Flag the failure mode I'm most at risk of given my context
- Give me one specific thing I can do today to make progress
```
