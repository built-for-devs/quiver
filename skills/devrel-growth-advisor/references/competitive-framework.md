# Competitive Intelligence Framework

*From DevRel as a Growth Function: full framework reference*

---

## The Core Principle

**Real competitive analysis means using their product, not just reading their website.**

Reading a competitor's homepage tells you how they want to be perceived. Using their product tells you where the friction is, what they've actually built, and where developers get stuck. The gap between the two is where your positioning lives.

---

## The 35-Point Competitive Analysis Framework

### 1. Company Profile
- Funding stage and total raised
- Headcount (and growth trend)
- Key leadership (CEO, Head of Product, Head of DevRel/Developer Experience)
- Mission and stated audience
- Time in market

### 2. Digital Presence
- Organic traffic estimate (SimilarWeb, Ahrefs)
- Top traffic-driving keywords
- Content volume and publishing cadence
- SEO domain authority
- Documentation site quality

### 3. Social Presence
- Twitter/X followers and engagement rate
- LinkedIn following and activity
- YouTube channel subscribers and upload frequency
- Community platform (Discord, Slack, Forum): size and activity level

### 4. Product Metrics
- G2 rating and review volume
- Capterra / Product Hunt rating
- Review themes: what do developers praise? what do they complain about?
- Notable case studies or customer logos

### 5. Pricing
- Free tier: what's included, what's limited
- Paid tiers: entry price, feature gates
- Per-unit pricing: API calls, seats, data volume, etc.
- Cost at scale: what does a production-scale deployment cost?
- Pricing clarity: can a developer figure out what they'll pay without talking to sales?

### 6. Growth Signals (leading indicators)
- Engineering headcount growth → product investment
- Sales headcount growth → revenue push (may precede price increase)
- Marketing headcount growth → awareness push
- Recent fundraising → acquisition or product expansion likely
- Conference sponsorships → who they're targeting
- Recent partnership announcements

### 7. Community Health
- Discord/Slack member count and monthly active members
- GitHub repository stars, forks, contributors
- GitHub commit cadence (maintenance mode signal if slow)
- Stack Overflow question volume and unanswered question %
- Community-answered vs. company-answered question ratio

### 8. Product Stack
- Programming languages supported
- Integrations and ecosystems
- API design patterns (REST, GraphQL, SDKs, CLI)
- Open source vs. proprietary components
- Infrastructure dependencies

### 9. Recent Updates
- Last major product launch
- Changelog update cadence
- Public roadmap (what they're signaling they'll build)
- Known issues or debt

---

## Interpreting the Signals

### Maintenance mode indicators
- GitHub commits slowing significantly
- Changelog not updated in 60+ days
- No new integrations in 6+ months
- Community questions going unanswered
- Slow roadmap movement despite funding

**Maintenance mode = positioning opportunity.** Developers evaluating this competitor may be ripe for migration. Write the migration guide before they start asking for it.

### Growth threat indicators
- Engineering headcount growing fast
- New product category launches
- Major integration announcements
- Enterprise sales team expansion
- Conference keynote slots secured

### Developer satisfaction signals (from reviews)
- "Best thing they praise" → what you need to match or exceed
- "Most common complaint" → your differentiation opportunity
- "Reason they switched to us" → replicate this in your positioning and content
- "Why they almost chose them" → the objection you'll need to handle

---

## Turning Analysis Into Strategy

### Positioning opportunities
Their weakness = your clarity. Don't trash-talk, articulate why your approach is different and better for specific use cases.

**Formula:** "[Competitor] is great if [X]. If you need [Y], [Your product] is designed specifically for that."

Avoid:
- "Unlike Competitor, we don't [their weakness]": this invites comparison on their terms
- Claiming to be better at something they're genuinely strong at: developers will notice

Use:
- "We built [your product] because we kept running into [specific problem] when using tools like [Competitor]"
- Specific use cases where you outperform, honestly framed

### Content opportunities from competitive analysis

| Finding | Content to create |
|---------|----------------|
| Competitor in maintenance mode | Migration guide |
| Major competitor outage or failure | "How [Your Product] handles [what failed]": helpful, not predatory |
| Competitor weakness in reviews | Tutorial solving the problem they fail at |
| Competitor price increase | Comparison page updated with new pricing math |
| Competitor launches new feature | "Our approach to [same problem]": differentiation piece |

### Product feedback from competitive analysis

When a competitor has a feature developers love that you don't have, that's product input, route it to the product team with:
- The specific capability
- The developer language from reviews (what they call it, how they describe the need)
- Volume signal (how many reviews mention it)
- Revenue opportunity (are these reviews from enterprise accounts?)

---

## Competitor Monitoring: Ongoing System

Don't let competitive intelligence be a one-time project. Set up a lightweight system to catch signals early.

**Weekly (15 minutes):**
- New G2/Capterra reviews (set up Google Alert or use G2 comparisons)
- Social mentions and community activity
- New HN submissions by or about competitors

**Monthly (2 hours):**
- Traffic trends
- Pricing page changes
- New integrations or partnerships announced
- Changelog review

**Quarterly (half day):**
- Full 35-point review of top 2-3 competitors
- Update battlecards
- Update comparison pages
- Brief product team on changes to competitive landscape

---

## The Competitive Battlecard

For sales team use, 3 bullets maximum:

**[Competitor Name]: Quick Reference**

- **Their strength**: [honest 1-sentence description of what they do best]
- **Their weakness**: [the friction developers most commonly report, from reviews]
- **When to recommend us**: [specific use case / developer profile where you clearly win]

Anything longer than this won't get used. Three bullets gets read.

---

## Honesty Rule

Never recommend positioning against a competitor strength as if it's their weakness. Developers will notice. They've used the product, they've read the same reviews you have, and they'll catch the gap between your positioning and reality.

When a competitor is genuinely stronger at something: acknowledge it, specify who that matters for, and redirect to where you're stronger.

"If you're building [use case where they win], [Competitor] is probably a better fit. If you're building [use case where you win], [Your Product] was designed for exactly that."

This is the sentence that earns developer trust. It's also the sentence that converts the right developers.
