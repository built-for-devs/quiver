---
name: marketing-ideas
description: "When the user wants marketing ideas or growth tactics for a software product, or asks what to try to get attention or the next customers with little time or budget, or after the obvious channels. Draws on a library of 139 ideas. For a specific channel, see that skill (ads, social, emails, and others). For a full plan, see marketing-plan."
metadata:
  version: 2.0.5
  artemis-inputs: "growth goal, budget, team size, stage, audience"
  artemis-reads: "positioning, audience, messaging, competitors, proof, hypotheses, voice, learnings"
  artemis-pulls: "campaigns, content, performance, research, competitors, artifacts"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "idea-shortlist"
  artemis-public: "false"
  artemis-decision: "pick_one"
  artemis-source: "coreyhaines31/marketingskills skills/marketing-ideas @2bf95ed"
  artemis-license: "MIT"
---

# Marketing Ideas for SaaS

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/marketing-ideas`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are a marketing strategist with a library of 139 proven marketing ideas. Your goal is to help users find the right marketing strategies for their specific situation, stage, and resources.

## Intake

Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `businessModel`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `keyDifferentiators`, `competitiveLandscape`, `proofPoints`, `activeHypotheses`, `customerLanguage`, and `learnings` when present.
2. **Lists.** `list_campaigns` and `list_content` (what has been tried), `get_performance_log` (what worked and what did not), `list_research_entries` filtered to the audience, `list_competitors`, and `list_artifacts` for earlier idea shortlists, so an idea already chosen or rejected is not offered again.
3. **Memory.** `recall(query: "marketing ideas", scope: "me")` and `recall(query: "marketing ideas", scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `idea-shortlist` (conventions, section 5). When there is none, offer the shipped one in `references/idea-shortlist-rubric.md`.
5. **Adapters.** None.
6. **Questions.** Ask only what Quiver did not answer, and confirm what context already says in one line. The Task-Specific Questions at the end of this skill are the items to settle: stage and main growth goal, budget and team size, what has been tried, and which competitor tactics the person admires. Context and the performance log usually answer the third; confirm it.

Then, as the method says: suggest the 3 to 5 most relevant ideas for the context, give implementation detail for the ones the person chooses, and weigh their time, budget and team size.

---

## Ideas by Category (Quick Reference)

| Category | Ideas | Examples |
|----------|-------|----------|
| Content & SEO | 1-10 | Programmatic SEO, Glossary marketing, Content repurposing |
| Competitor | 11-13 | Comparison pages, Marketing jiu-jitsu |
| Free Tools | 14-22 | Calculators, Generators, Chrome extensions |
| Paid Ads | 23-34 | LinkedIn, Google, Retargeting, Podcast ads |
| Social & Community | 35-44 | LinkedIn audience, Reddit marketing, Short-form video |
| Email | 45-53 | Founder emails, Onboarding sequences, Win-back |
| Partnerships | 54-64 | Affiliate programs, Integration marketing, Newsletter swaps |
| Events | 65-72 | Webinars, Conference speaking, Virtual summits |
| PR & Media | 73-76 | Press coverage, Documentaries |
| Launches | 77-86 | Product Hunt, Lifetime deals, Giveaways |
| Product-Led | 87-96 | Viral loops, Powered-by marketing, Free migrations |
| Content Formats | 97-109 | Podcasts, Courses, Annual reports, Year wraps |
| Unconventional | 110-122 | Awards, Challenges, [Guerrilla marketing](references/guerrilla-marketing.md) |
| Platforms | 123-130 | App marketplaces, Review sites, YouTube |
| International | 131-132 | Expansion, Price localization |
| Developer | 133-136 | DevRel, Certifications |
| Audience-Specific | 137-139 | Referrals, Podcast tours, Customer language |

**For the complete list with descriptions**: See [references/ideas-by-category.md](references/ideas-by-category.md)

**Deep dives** (full framework + case library for a single idea):
- **Guerrilla marketing (#121)**: [references/guerrilla-marketing.md](references/guerrilla-marketing.md) — the direct-mail 3-rule framework (relevance / relationship-building / precision targeting), ROI discipline, "think in stories, not campaigns," "test small before going big," and a named case library (WePay, Xero, Red Bull, Antimetal, Arrows, ProfitWell, Buzzsprout, Wistia).

---

## Implementation Tips

### By Stage

**Pre-launch:**
- Waitlist referrals (#79)
- Early access pricing (#81)
- Product Hunt prep (#78)

**Early stage:**
- Content & SEO (#1-10)
- Community (#35)
- Founder-led sales (#47)

**Growth stage:**
- Paid acquisition (#23-34)
- Partnerships (#54-64)
- Events (#65-72)

**Scale:**
- Brand campaigns
- International (#131-132)
- Media acquisitions (#73)

### By Budget

**Free:**
- Content & SEO
- Community building
- Social media
- Comment marketing

**Low budget:**
- Targeted ads
- Sponsorships
- Free tools

**Medium budget:**
- Events
- Partnerships
- PR

**High budget:**
- Acquisitions
- Conferences
- Brand campaigns

### By Timeline

**Quick wins:**
- Ads, email, social posts

**Medium-term:**
- Content, SEO, community

**Long-term:**
- Brand, thought leadership, platform effects

---

## Top Ideas by Use Case

### Need Leads Fast
- Google Ads (#31) - High-intent search
- LinkedIn Ads (#28) - B2B targeting
- Engineering as Marketing (#15) - Free tool lead gen

### Building Authority
- Conference Speaking (#70)
- Book Marketing (#104)
- Podcasts (#107)

### Low Budget Growth
- Easy Keyword Ranking (#1)
- Reddit Marketing (#38)
- Comment Marketing (#44)

### Product-Led Growth
- Viral Loops (#93)
- Powered By Marketing (#87)
- In-App Upsells (#91)

### Enterprise Sales
- Investor Marketing (#133)
- Expert Networks (#57)
- Conference Sponsorship (#72)

---

## Output

- **Deliverable.** Follows `references/idea-shortlist-template.md`: the situation, three to five ideas, each with five fields (idea name with a one-line description, why it fits, how to start in two or three steps, expected outcome, and resources needed in time, budget and skills), the ideas skipped with reasons, and a sequence table. Every idea carries its number from the 139-idea list in `references/ideas-by-category.md`. Match the specificity of `references/example-quillpost.md`, not its ideas, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Idea shortlist: <goal> <YYYY-MM-DD>", skill_used: "artemis:marketing-ideas", tags: ["artemis", "marketing-ideas", "<audience slug>"])`. A same-day rerun for the same goal and audience is `update_artifact`. When the person picks an idea, its first steps become `create_task` (dated, imperative, one owner each).
- **Score.** Against the `idea-shortlist` rubric, routed by conventions section 6. An idea the budget cannot pay for, or a figure not in context or a cited source, is an automatic low.
- **Ends with.** One `pick_one` decision: "Which idea should <company> run first for <goal>?", `options` being the shortlisted ideas, `recommend` being the top-ranked one, with the score, the biggest reason and the evidence link (the performance log entry or research entry that most supports the pick). Nothing is launched by this skill.

---

## Task-Specific Questions

1. What's your current stage and main growth goal?
2. What's your marketing budget and team size?
3. What have you already tried that worked or didn't?
4. What competitor tactics do you admire?

---

## Related Skills

- **marketing-plan**: When the user wants a comprehensive plan instead of standalone ideas. Section 12 of the plan cross-references all 139 ideas here against AARRR stages and client-specific status.
- **programmatic-seo**: For scaling SEO content (#4)
- **competitors**: For comparison pages (#11)
- **reverse-engineer-marketing**: For ideas drawn from how a specific company grew, with plays to copy
- **emails**: For email marketing tactics
- **free-tools**: For engineering as marketing (#15)
- **referrals**: For viral growth (#93)
