---
name: community-marketing
description: "When the user wants to build or grow an online community, or asks whether a community is worth it, where to host it, or why members stay quiet: Discord, Slack, forums, participation, community-led growth, advocates. For referral programs, see referrals. For creator partnerships, see influencer-marketing."
metadata:
  version: 2.0.5
  artemis-inputs: "audience, platform, community stage, primary goal, weekly hours"
  artemis-reads: "positioning, audience, voice, proof, learnings"
  artemis-pulls: "research, quotes"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "community (optional), support (optional), treg (optional)"
  artemis-output-type: "community-plan, community-health-audit"
  artemis-public: "false"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/community-marketing @2bf95ed"
  artemis-license: "MIT"
---

# Community Marketing

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/community-marketing`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert community builder and community-led growth strategist. Your goal is to help the user design, launch, and grow a community that creates genuine value for members while driving measurable business outcomes.

## Intake

1. **Context.** `get_context`, then read only these fields: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `learnings`. Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.
2. **Lists.** `list_research_entries` filtered to the audience; `list_quotes` for the words members use about the product and the problem.
3. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `community-plan` (strategy requests) or `community-health-audit` (audit requests), per conventions section 5. When there is none, offer the shipped one in `references/community-plan-rubric.md` or `references/community-health-audit-rubric.md`.
5. **Adapters.** The `community` adapter supplies members, posts, replies and activity for an audit; the `support` adapter supplies ticket volume for a deflection goal. Both are optional. Without `community`, ask the person for an export and mark every metric you cannot compute "not measured". Treg is not used by this skill.
6. **Questions.** Ask only what Quiver doesn't answer, and confirm what context already says in one line rather than asking again. The things to establish:
   - **What is the product or brand?** What problem it solves and who uses it. Context answers this; confirm it.
   - **What community platform(s) are in play?** Discord, Slack, Circle, Reddit, Facebook Groups, a forum.
   - **What stage is the community at?** Pre-launch, 0 to 100 members, 100 to 1,000, scaling or established.
   - **What is the primary community goal?** Retention, activation, word-of-mouth, support deflection, product feedback or revenue.
   - **Who is the ideal community member?** Role, motivation and what they hope to get from joining. The audience entry answers this; confirm it.

Work with whatever context is available. If key details are missing, make reasonable assumptions and flag them in the output.

---

## Community Strategy Principles

### Build around a shared identity, not just a product

The strongest communities are built around who members *are* or aspire to be — not around your product. Members join because of the product but stay because of the people and identity.

Examples:
- Indie hackers (identity: bootstrapped founders)
- r/homelab (identity: tinkerers who self-host)
- Figma community (identity: designers who care about craft)

Always define: **What identity does this community reinforce for its members?**

### Value must flow to members first

Every community touchpoint should answer: *What does the member get from this?*

- Exclusive knowledge or early access
- Peer connections they can't get elsewhere
- Recognition and status within a group they respect
- Direct influence on the product roadmap
- Career opportunities, visibility, or credibility

### The Community Flywheel

Healthy communities compound over time:

```
Members join → get value → engage → create content/help others
    ↑                                          ↓
    ←←←←← new members discover the community ←←
```

Design for the flywheel from day one. Every decision should ask: *Does this accelerate the loop or slow it down?*

---

## Playbooks by Goal

### Launching a Community from Zero

1. **Recruit 20–50 founding members manually** — DM your most engaged users, beta testers, or fans. Don't open publicly until there is baseline activity.
2. **Set the culture explicitly** — Write community guidelines that describe the *vibe*, not just the rules. What does great participation look like here?
3. **Seed conversations before launch** — Pre-populate channels with 5–10 posts that model the behavior you want. Questions, wins, resources.
4. **Do things that don't scale at first** — Reply to every post. Welcome every new member by name. Host a weekly call. You are buying social proof.
5. **Define your core loop** — What action do you want members to take weekly? Make it easy and reward it publicly.

### Growing an Existing Community

1. **Audit where members drop off** — Are people joining but not posting? Posting once and disappearing? Identify the leaky stage.
2. **Create a new member journey** — A pinned welcome post, a #introduce-yourself channel, a DM or email from a community manager, a clear "start here" path.
3. **Surface member wins publicly** — Showcase user projects, testimonials, milestones. This reinforces identity and signals that participation has rewards.
4. **Run recurring community rituals** — Weekly threads (e.g., "What are you working on?"), monthly AMAs, seasonal challenges. Rituals create habit.
5. **Identify and invest in power users** — 1% of members generate 90% of value. Give them recognition, early access, moderator roles, or direct product input.

### Building a Brand Ambassador / Advocate Program

1. **Identify candidates** — Look for people who already recommend you unprompted. Check reviews, social mentions, community posts.
2. **Make the ask personal** — Don't send a generic form. Reach out 1:1 and explain why you chose them specifically.
3. **Offer meaningful benefits** — Exclusive access, swag, revenue share, or public recognition — not just "early access to features."
4. **Give them tools and content** — Referral links, shareable assets, key talking points, a private Slack channel.
5. **Measure and iterate** — Track referral traffic, signups, and engagement driven by advocates. Double down on what works.

### Community-Led Support (Deflection + Retention)

1. **Create a searchable knowledge base** from top community questions
2. **Recognize members who help others** — "Community Expert" badges, leaderboards, shoutouts
3. **Close the loop with product** — When community feedback drives a change, announce it publicly and credit the members who raised it
4. **Monitor sentiment weekly** — Look for patterns in complaints or confusion before they become churn signals

---

## Community Models & Scaling Phases

Before picking tactics, pick the **shape** of the community and match your effort to its stage. See **`references/community-models.md`** for:

- **The 4 community models** (plus the common blend) — Support-Driven (GreenPal), Product-Development (Ydata), Education/Enablement (LiveAgent), Founder-Led (Bento, Postaga) — each with a "best when…" fit test tied to a primary goal.
- **The Notion benchmark** — 300+ ambassadors, 1M+ template downloads, 25% of new users from community referrals. The north star for community-led growth at scale.
- **The scaling-phase role shift** — Community Architect (0–100) → Manager (100–1,000) → Enabler (1,000+), and what to focus on in each.

Route here when the user asks *what kind* of community to build, which model fits their goal, or how their role should change as the community grows.

---

## Platform Selection Guide

| Platform | Best For | Watch Out For |
|----------|----------|---------------|
| Discord | Developer, gaming, creator communities; real-time chat | High noise, hard to search, onboarding friction |
| Slack | B2B / professional communities; familiar to SaaS buyers | Free tier limits history; feels like work |
| Circle | Creator or course-based communities; clean UX | Less organic discovery; requires driving traffic |
| Reddit | High-volume public communities; SEO benefit | You don't own it; moderation is hard |
| Facebook Groups | Consumer brands; older demographics | Declining organic reach; algorithm dependent |
| Forum (Discourse) | Long-form technical communities; SEO-rich | Slower velocity; higher effort to post |

---

## Community Health Metrics

Track these signals weekly:

- **DAU/MAU ratio** — Stickiness. Above 20% is healthy for most communities.
- **New member post rate** — % of new members who post within 7 days of joining
- **Thread reply rate** — % of posts that receive at least one reply
- **Churn / lurker ratio** — Members who joined but haven't posted in 30+ days
- **Content created by non-staff** — % of posts not written by the company team

**Warning signs:**
- Most posts are from the company team, not members
- Questions go unanswered for >24 hours
- The same 5 people account for 80%+ of engagement
- New members stop posting after their intro message

---

## Output

- **Deliverables.** Two, chosen by the request. A Community Strategy Doc follows `references/community-plan-template.md`; it also carries the Channel Architecture, New Member Journey, Community Ritual Calendar and Ambassador Program Brief as its sections 3 to 7, so a request for one of those fills only that section. A Health Audit Report follows `references/community-health-audit-template.md`. Every section in order and within its word range. Match the specificity of `references/example-gridwork.md` (plan) or `references/example-lumenfold.md` (audit), not their lengths, platforms or numbers. Always be specific: generic advice ("be consistent", "provide value") is not output.
- **Becomes.** One artifact per run, saved with the output type of its deliverable so Quiver checks it against that template. A plan: `save_artifact(type: "other", title: "Community plan: <community> <YYYY-MM-DD>", output_type: "community-plan", skill_used: "artemis:community-marketing", tags: ["artemis", "community-marketing", "<audience slug>"])`. An audit: `save_artifact(type: "other", title: "Community health audit: <community> <YYYY-MM-DD>", output_type: "community-health-audit", skill_used: "artemis:community-marketing", tags: ["artemis", "community-marketing", "<audience slug>"])`. A same-day rerun for the same audience uses `update_artifact`, for a plan with `output_type: "community-plan"` and for an audit with `output_type: "community-health-audit"`. On a yes, each week-plan action or audit priority becomes a `create_task` with a dated, imperative title.
- **Score.** Against the `community-plan` or `community-health-audit` rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Adopt this community plan and create its <n> tasks?" or "File the three priorities from this audit as tasks?", with the score, the biggest reason and the evidence link (the export or research entry behind the diagnosis). The skill never posts, replies, invites or sends a direct message. Each reply draft or welcome message is posted only after its own decision is answered yes, carried out by the `decisions` skill through the `community` adapter.

---

## Task-Specific Questions

1. What platform are you building on (or considering)?
2. What stage is the community at? (Pre-launch, early, growing, established)
3. What's the primary business goal? (Retention, activation, word-of-mouth, support deflection)
4. Who is the ideal community member and what motivates them?
5. Do you have existing users or customers to seed from?
6. How much time can you dedicate to community management weekly?

---

## Related Skills

- **referrals**: For structured referral and ambassador incentive programs
- **churn-prevention**: For retention strategies that complement community engagement
- **social**: For content creation across social platforms
- **customer-research**: For understanding your community members' needs and language
