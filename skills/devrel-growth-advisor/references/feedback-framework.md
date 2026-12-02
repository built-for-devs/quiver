# Feedback Loop Framework

*From DevRel as a Growth Function: full framework reference*

---

## The Feedback Loop Structure

A feedback loop without routing is a dead end. A feedback loop without closure is a trust killer. Structure:

**Collect → Categorize → Route → Track → Close the loop**

Every step matters. The one most teams skip: closing the loop.

---

## Feedback Categories

| Category | Definition | Owner | SLA |
|----------|-----------|-------|-----|
| **Bug** | Product broken or behaving unexpectedly | Engineering | Same-day escalation |
| **Docs/Content** | Missing or incorrect documentation | DevRel | P1: 48 hrs / P2: next sprint |
| **Feature Request** | Something developers want that doesn't exist | Product | Route weekly |
| **Onboarding Friction** | Anything slowing the path to First Value | DevRel + Product | Highest priority routing |
| **Integration** | Missing or broken integrations | Product + Partnerships | Route within 48 hrs |
| **Pricing** | Confusion or frustration about pricing | Product + GTM | Route weekly |
| **General / Praise** | Positive feedback, off-topic | Log and close | N/A |

---

## Routing Principles

**Prioritize themes over individual items.** 47 developers reporting the same friction is a product crisis. One developer reporting it is a data point.

**Priority levels:**
- **P1**: Developer cannot make progress. Same-day escalation. Don't wait for the weekly routing meeting.
- **P2**: Notable friction, slows but doesn't block. Route to next sprint planning.
- **P3**: Polish, minor rough edge. Batch with quarterly improvements.

**How to route effectively:**
- Don't forward raw feedback. Translate it: "15 developers reported [specific friction] in the [specific stage]. Developers said [specific language]. Impact: estimated X% of developers hit this during onboarding. Recommended fix: [specific ask]."
- Frame as a developer problem, not a feature request. "Developers can't figure out what went wrong when auth fails" not "Add better error messages."
- Include volume. Product prioritizes what moves the needle. Volume data moves things up the queue.

---

## Feedback Sources to Instrument

Set these up from day one. If you don't have channels, you don't have a loop.

| Source | What it captures | Best for |
|--------|----------------|---------|
| Community forums / Discord | Real-time friction, questions, patterns | Onboarding + Adoption friction |
| Support tickets | Critical blockers, bugs, edge cases | P1 + P2 bugs |
| GitHub issues | Technical friction, API pain points | Product + Docs |
| Social media | Sentiment, feature requests, shoutouts | Awareness + NPS |
| In-product widget | Friction at specific moments | Journey stage-specific |
| Developer surveys | Structured input, NPS, satisfaction | Quarterly pulse |
| Customer interviews | Deep qualitative insight | ICP validation |
| Office hours / community calls | High-signal conversations | Roadmap input |

**Don't try to instrument all of these at once.** Start with community + support tickets. Add sources as you have capacity to act on them. A feedback source you can't act on creates frustrated developers.

---

## Loop Closure: The Most Important Step

**Why it matters:** "You asked, we built" communications earn more developer trust than any amount of marketing. Every unclosed loop is a missed advocacy opportunity.

**Target:** 75%+ closure rate on shipped items.

**How to close the loop:**

1. When a product change ships that originated from developer feedback, identify who submitted the original feedback
2. Send a personal response to the developers who reported it: by name, referencing their specific report
3. Post a public "you asked, we built" announcement in the community channel
4. Add to changelog

**The loop closure message structure:**
- Reference their specific feedback (shows you actually read it)
- Describe what shipped (specific, not vague)
- Explain the impact (what they'll be able to do now that they couldn't before)
- Thank them for helping make the product better (genuine, not marketing-speak)

**Declined feedback closure:** Developers respect a clear "no with a reason" far more than being ignored. When a feature request won't be built, close the loop with: what you decided, why you decided it, and (if possible) an alternative approach.

---

## Feedback → Product → Revenue: The Chain

This is the chain that justifies the feedback program to leadership:

1. Developer submits feedback about friction
2. DevRel categorizes, adds volume context, routes to product
3. Product builds the fix
4. DevRel closes the loop with the submitters
5. DevRel measures the impact: conversion rate at the affected stage, TTV at the relevant milestone
6. DevRel reports the revenue impact: "X% improvement in [stage] conversion = $Y in additional revenue influenced"

**The table that earns budget:**

| Developer Feedback | Product Change | Metric Impacted | Before | After | Revenue Impact |
|-------------------|----------------|-----------------|--------|-------|----------------|
| Auth setup too complex | Simplified auth flow | Signup → First integration | 4.8 days avg | 2.1 days avg | $178,000 |
| Rate limits unclear | Real-time usage dashboard | Plan upgrade conversion | 18% | 28% | $267,000 |

This table is what "DevRel influences revenue" looks like as evidence, not assertion.

---

## Community Health Metrics

Healthy community is a leading indicator for developer adoption. Track these monthly:

| Metric | Healthy | Warning |
|--------|---------|---------|
| Active members (monthly) | Growing month-over-month | Declining or plateau |
| Questions answered within 24h | 80%+ | Below 70% |
| Community-answered % | 50%+ | Below 40%: team is a crutch |
| Support tickets deflected | Growing | Declining: docs/community gap |
| Member retention rate | 80%+ | Below 75% |
| Community member AND active product user | 50%+ | Below 40%: engagement mirage risk |

**Engagement mirage warning:** If 30%+ of community members are not active product users, the community is drifting from the product. Community health metrics will look fine while product adoption suffers. Watch this ratio.

---

## Setting Up a Feedback Program From Scratch

**Week 1:**
- Identify existing feedback sources (even informal ones: Slack DMs, email replies, support tickets)
- Set up a single intake point (a Canny board, a GitHub Discussions tag, a community channel)
- Define the 7 categories and assign owners

**Week 2-3:**
- Start routing weekly to product: even if it's just a shared doc with the top 3 themes
- Establish a P1 escalation path (who to ping when a developer is completely blocked)

**Month 2:**
- Close your first loop: pick the item that shipped and send the "you asked, we built" message
- Document the process so it survives you leaving

**Month 3:**
- Instrument the business impact: tie at least one feedback item to a conversion improvement
- Present the feedback → product → revenue chain to leadership
