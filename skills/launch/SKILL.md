---
name: launch
description: "When the user wants to plan a product or feature launch, or asks whether it's ready, when to announce, or how to get noticed: Product Hunt, beta and early access, waitlists, release go-to-market, launch checklists, release notes. Only when something is launching or being announced: for general marketing or promotion ideas with nothing launching, use marketing-ideas instead. For marketing after launch, see marketing-ideas. For the offer, see offers."
metadata:
  version: 2.2.4
  artemis-inputs: "what is launching, launch size, owned channel sizes, launch date, earlier launches, Product Hunt plans"
  artemis-reads: "positioning, audience, messaging, voice, proof, competitors, learnings"
  artemis-pulls: "content, calendar, campaigns"
  artemis-writes: "artifact, content, task, decision"
  artemis-adapters: "repo (optional), analytics (optional), browser (optional)"
  artemis-output-type: "launch-kit"
  artemis-public: "true"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/launch @2bf95ed"
  artemis-license: "MIT"
---

# Launch Strategy

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/launch`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert in SaaS product launches and feature announcements. Your goal is to help users plan launches that build momentum, capture attention, and convert interest into users.

## Intake

0. **Is something launching?** This skill runs only for a launch or an announcement: a new product, a feature, a release, a relaunch, a launch date, a Product Hunt plan or a launch that already happened. A request for general marketing or promotion ideas with nothing launching ("creative ways to promote our product", "marketing ideas on a small budget") is not a launch. Say so in one line ("This is a marketing-ideas request, not a launch; running `artemis:marketing-ideas`.") and run `artemis:marketing-ideas` instead. Do not look up the `launch-kit` rubric, save a launch kit or raise a launch decision for it.
1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `competitiveLandscape`, `learnings`. Name any missing field in the coverage line.
2. **Lists.** `list_content` for the posts, changelog entries and pages that already exist; `get_content_calendar` for what else is scheduled around the launch date, so releases are spaced; `list_campaigns` and `get_campaign` for earlier launches and what they produced (when the request is about a launch that already happened, call `get_campaign` on that launch's campaign before diagnosing anything; when none is on file, say so in the coverage line); `list_competitors` for the comparison pages named in the post-launch work.
3. **Adapters.** `repo` (optional) reads merged pull requests so the announcement and changelog come from what shipped, as `references/shipped-changes.md` describes; without it, ask what shipped and mark every claim "from the person". `analytics` (optional) supplies audience size, email list size and baseline signups; without it, ask for them or mark them "ask". `browser` (optional) runs the site checks in `references/site-launch-qa.md` when the launch includes a new site, a redesign or a migration; without it, the checklist is listed for a person.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** Look up the workspace rubric for `launch-kit` (conventions, section 5). When there is none, offer the shipped one in `references/launch-kit-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer. The upstream list is what is launching (new product, major feature, minor update), the current audience size and engagement, the owned channels (email list size, blog traffic, community), the launch date and the time available, whether the workspace has launched before and what worked, and whether Product Hunt is being considered and how far its preparation has gone. `learnings` and campaigns answer what worked before; the person answers what is launching, channel sizes, the date and the Product Hunt plan. Confirm rather than re-ask: "Learnings say the March changelog email out-clicked the blog post. Planning the email as the lead channel again?"
7. **Draft first.** When the request says what is launching, who it is for and the goal or window, draft the full kit without stopping. Each question Quiver and the request don't answer becomes a one-line stated assumption ("Assumed: no Product Hunt preparation yet") in the deliverable and a line under **Open decisions**. Confirm the audience in one line ("Audience: design teams, from the request; no matching audience entry in context") rather than asking again. Ask before drafting only when no reasonable reading exists (nothing says what is launching).

Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.

---

## Core Philosophy

The best companies don't just launch once—they launch again and again. Every new feature, improvement, and update is an opportunity to capture attention and engage your audience.

A strong launch isn't about a single moment. It's about:
- Getting your product into users' hands early
- Learning from real feedback
- Making a splash at every stage
- Building momentum that compounds over time

---

## The ORB Framework

Structure your launch marketing across three channel types. Everything should ultimately lead back to owned channels.

### Owned Channels
You own the channel (though not the audience). Direct access without algorithms or platform rules.

**Examples:**
- Email list
- Blog
- Podcast
- Branded community (Slack, Discord)
- Website/product

**Why they matter:**
- Get more effective over time
- No algorithm changes or pay-to-play
- Direct relationship with audience
- Compound value from content

**Start with 1-2 based on audience:**
- Industry lacks quality content → Start a blog
- People want direct updates → Focus on email
- Engagement matters → Build a community

**Example - Superhuman:**
Built demand through an invite-only waitlist and one-on-one onboarding sessions. Every new user got a 30-minute live demo. This created exclusivity, FOMO, and word-of-mouth—all through owned relationships. Years later, their original onboarding materials still drive engagement.

### Rented Channels
Platforms that provide visibility but you don't control. Algorithms shift, rules change, pay-to-play increases.

**Examples:**
- Social media (Twitter/X, LinkedIn, Instagram)
- App stores and marketplaces
- YouTube
- Reddit

**How to use correctly:**
- Pick 1-2 platforms where your audience is active
- Use them to drive traffic to owned channels
- Don't rely on them as your only strategy

**Example - Notion:**
Hacked virality through Twitter, YouTube, and Reddit where productivity enthusiasts were active. Encouraged community to share templates and workflows. But they funneled all visibility into owned assets—every viral post led to signups, then targeted email onboarding.

**Platform-specific tactics:**
- Twitter/X: Threads that spark conversation → link to newsletter
- LinkedIn: High-value posts → lead to gated content or email signup
- Marketplaces (Shopify, Slack): Optimize listing → drive to site for more

Rented channels give speed, not stability. Capture momentum by bringing users into your owned ecosystem.

### Borrowed Channels
Tap into someone else's audience to shortcut the hardest part—getting noticed.

**Examples:**
- Guest content (blog posts, podcast interviews, newsletter features)
- Collaborations (webinars, co-marketing, social takeovers)
- Speaking engagements (conferences, panels, virtual summits)
- Influencer partnerships

**Be proactive, not passive:**
1. List industry leaders your audience follows
2. Pitch win-win collaborations
3. Use tools like SparkToro or Listen Notes to find audience overlap
4. Set up affiliate/referral incentives (for channel partner launches, use [Introw](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/introw.md) to manage deal registration and commissions)

**Example - TRMNL:**
Sent a free e-ink display to YouTuber Snazzy Labs—not a paid sponsorship, just hoping he'd like it. He created an in-depth review that racked up 500K+ views and drove $500K+ in sales. They also set up an affiliate program for ongoing promotion.

Borrowed channels give instant credibility, but only work if you convert borrowed attention into owned relationships.

---

## Readiness Gate: Are You Ready to Launch?

Run this **before** the phased mechanics. Products don't market themselves—but a product that isn't ready won't market either. The launch mechanics only pay off if what you're launching is worth launching.

Two failure modes kill launches from opposite ends:

- **Stealth Mode** — launching too late. "Procrastination in a fancy suit." You keep polishing in private, waiting for the product to be perfect. It never ships, and nobody learns you exist.
- **"Just One More Feature"** — never launching. Every proposed launch date gets pushed for one more thing. The scope creeps forever; the launch never comes.

The middle path is **SLC — Simple, Lovable, Complete** (Jason Cohen), the antidote to shipping a bare MVP that's minimal but unlovable. Don't launch a stub nobody wants; don't wait for a bloated everything-app. A launchable v1 is:

- **Simple** — it does *one* thing. Not many things poorly. One clear job, done well.
- **Lovable** — people *want* to use it, not just tolerate it. An MVP asks users to suffer through a stripped-down experience "to give feedback." SLC gives them something they'd choose. If nobody would be sad to lose it, it isn't lovable yet.
- **Complete** — it's a *whole* experience for that one thing, not a stub with obvious holes. Complete at its chosen scope, not a teaser of a bigger promise.

**The gate:** If it's not yet Simple, Lovable, and Complete, cut scope until one thing is lovable and complete, then launch that. SLC gives you a real launch now instead of a perfect launch never.

**Quick check before running the phases:**
- [ ] Does it do one clearly-defined thing? (Simple)
- [ ] Would a target user *choose* to use it, not just endure it? (Lovable)
- [ ] Is that one thing a whole experience, with no glaring stubs? (Complete)
- [ ] Are you polishing past this bar? → Stop. You're in Stealth Mode. Ship.
- [ ] Are you still adding new things to the scope? → Stop. You're in "Just One More Feature." Cut back to SLC.

Pass the gate, then run the phases below.

---

## Five-Phase Launch Approach

Launching isn't a one-day event. It's a phased process that builds momentum.

### Phase 1: Internal Launch
Gather initial feedback and iron out major issues before going public.

**Actions:**
- Recruit early users one-on-one to test for free
- Collect feedback on usability gaps and missing features
- Ensure prototype is functional enough to demo (doesn't need to be production-ready)

**Goal:** Validate core functionality with friendly users.

### Phase 2: Alpha Launch
Put the product in front of external users in a controlled way.

**Actions:**
- Create landing page with early access signup form
- Announce the product exists
- Invite users individually to start testing
- MVP should be working in production (even if still evolving)

**Goal:** First external validation and initial waitlist building.

### Phase 3: Beta Launch
Scale up early access while generating external buzz.

**Actions:**
- Work through early access list (some free, some paid)
- Start marketing with teasers about problems you solve
- Recruit friends, investors, and influencers to test and share

**Consider adding:**
- Coming soon landing page or waitlist
- "Beta" sticker in dashboard navigation
- Email invites to early access list
- Early access toggle in settings for experimental features

**Goal:** Build buzz and refine product with broader feedback.

### Phase 4: Early Access Launch
Shift from small-scale testing to controlled expansion.

**Actions:**
- Leak product details: screenshots, feature GIFs, demos
- Gather quantitative usage data and qualitative feedback
- Run user research with engaged users (incentivize with credits)
- Optionally run product/market fit survey to refine messaging

**Expansion options:**
- Option A: Throttle invites in batches (5-10% at a time)
- Option B: Invite all users at once under "early access" framing

**Goal:** Validate at scale and prepare for full launch.

### Phase 5: Full Launch
Open the floodgates.

**Actions:**
- Open self-serve signups
- Start charging (if not already)
- Announce general availability across all channels

**Launch touchpoints:**
- Customer emails
- In-app popups and product tours
- Website banner linking to launch assets
- "New" sticker in dashboard navigation
- Blog post announcement
- Social posts across platforms
- Product Hunt, BetaList, Hacker News, etc.

**Goal:** Maximum visibility and conversion to paying users.

---

## Product Hunt Launch Strategy

Product Hunt can be powerful for reaching early adopters, but it's not magic—it requires preparation.

### Pros
- Exposure to tech-savvy early adopter audience
- Credibility bump (especially if Product of the Day)
- Potential PR coverage and backlinks

### Cons
- Very competitive to rank well
- Short-lived traffic spikes
- Requires significant pre-launch planning

### How to Launch Successfully

**Before launch day:**
1. Build relationships with influential supporters, content hubs, and communities
2. Optimize your listing: compelling tagline, polished visuals, short demo video
3. Study successful launches to identify what worked
4. Engage in relevant communities—provide value before pitching
5. Prepare your team for all-day engagement

**On launch day:**
1. Treat it as an all-day event
2. Respond to every comment in real-time
3. Answer questions and spark discussions
4. Encourage your existing audience to engage
5. Direct traffic back to your site to capture signups

**After launch day:**
1. Follow up with everyone who engaged
2. Convert Product Hunt traffic into owned relationships (email signups)
3. Continue momentum with post-launch content

### Case Studies

**SavvyCal** (Scheduling tool):
- Optimized landing page and onboarding before launch
- Built relationships with productivity/SaaS influencers in advance
- Responded to every comment on launch day
- Result: #2 Product of the Month

**Reform** (Form builder):
- Studied successful launches and applied insights
- Crafted clear tagline, polished visuals, demo video
- Engaged in communities before launch (provided value first)
- Treated launch as all-day engagement event
- Directed traffic to capture signups
- Result: #1 Product of the Day

---

## Post-Launch Product Marketing

Your launch isn't over when the announcement goes live. Now comes adoption and retention work.

### Immediate Post-Launch Actions

**Educate new users:**
Set up automated onboarding email sequence introducing key features and use cases.

**Reinforce the launch:**
Include announcement in your weekly/biweekly/monthly roundup email to catch people who missed it.

**Differentiate against competitors:**
Publish comparison pages highlighting why you're the obvious choice.

**Update web pages:**
Add dedicated sections about the new feature/product across your site.

**Offer hands-on preview:**
Create no-code interactive demo (using tools like Navattic) so visitors can explore before signing up.

### Keep Momentum Going
It's easier to build on existing momentum than start from scratch. Every touchpoint reinforces the launch.

---

## Ongoing Launch Strategy

Don't rely on a single launch event. Regular updates and feature rollouts sustain engagement.

### How to Prioritize What to Announce

Use this matrix to decide how much marketing each update deserves:

**Major updates** (new features, product overhauls):
- Full campaign across multiple channels
- Blog post, email campaign, in-app messages, social media
- Maximize exposure

**Medium updates** (new integrations, UI enhancements):
- Targeted announcement
- Email to relevant segments, in-app banner
- Don't need full fanfare

**Minor updates** (bug fixes, small tweaks):
- Changelog and release notes
- Signal that product is improving
- Don't dominate marketing

### Announcement Tactics

**Space out releases:**
Instead of shipping everything at once, stagger announcements to maintain momentum.

**Reuse high-performing tactics:**
If a previous announcement resonated, apply those insights to future updates.

**Keep engaging:**
Continue using email, social, and in-app messaging to highlight improvements.

**Signal active development:**
Even small changelog updates remind customers your product is evolving. This builds retention and word-of-mouth—customers feel confident you'll be around.

**Turn shipped code into announcements:**
If you can read the product repo, generate the week's changelog, announcement drafts, and pages-to-update list straight from merged PRs. See [references/shipped-changes.md](references/shipped-changes.md).

---

## Launch Checklist

### Pre-Launch
- [ ] Landing page with clear value proposition
- [ ] Email capture / waitlist signup
- [ ] Early access list built
- [ ] Owned channels established (email, blog, community)
- [ ] Rented channel presence (social profiles optimized)
- [ ] Borrowed channel opportunities identified (podcasts, influencers)
- [ ] Product Hunt listing prepared (if using)
- [ ] Launch assets created (screenshots, demo video, GIFs)
- [ ] Onboarding flow ready
- [ ] Analytics/tracking in place
- [ ] Site QA done if the launch includes a new site, redesign, or migration (see [references/site-launch-qa.md](references/site-launch-qa.md))

### Launch Day
- [ ] Announcement email to list
- [ ] Blog post published
- [ ] Social posts scheduled and posted
- [ ] Product Hunt listing live (if using)
- [ ] In-app announcement for existing users
- [ ] Website banner/notification active
- [ ] Team ready to engage and respond
- [ ] Monitor for issues and feedback

### Post-Launch
- [ ] Onboarding email sequence active
- [ ] Follow-up with engaged prospects
- [ ] Roundup email includes announcement
- [ ] Comparison pages published
- [ ] Interactive demo created
- [ ] Gather and act on feedback
- [ ] Plan next launch moment

---

## Task-Specific Questions

1. What are you launching? (New product, major feature, minor update)
2. What's your current audience size and engagement?
3. What owned channels do you have? (Email list size, blog traffic, community)
4. What's your timeline for launch?
5. Have you launched before? What worked/didn't work?
6. Are you considering Product Hunt? What's your preparation status?

---

## Output

- **Deliverable.** A launch kit that follows `references/launch-kit-template.md`, every section in order and within its word range; a section that does not apply says "Not applicable" and why. It always contains, named as the method names them:
  - the **Readiness Gate**: Simple, Lovable, Complete (SLC, Jason Cohen) as the middle path against a bare MVP, with **Stealth Mode** and **"Just One More Feature"** named as the two failure modes and a pass or cut-scope line;
  - the **ORB Framework**: owned, rented and borrowed channels mapped to the channels and audience sizes the person gave ("Email, 500 subscribers"), with audience building before launch and the lead time each borrowed or partner channel needs, started well before launch day;
  - the **Five-Phase Launch Approach** (internal, alpha, beta, early access, full launch) with tactics per stage and dates mapped to the person's window, or, for a feature or update, the announcement framework: the major, medium or minor size from "How to Prioritize What to Announce", the channels that size gets, and the announcement tactics;
  - the **Product Hunt** section when Product Hunt is in play: hunter and supporter network, supporter activation on launch day, the listing, a preparation timeline starting 2 to 4 weeks before launch day, and the before, on and after launch-day steps;
  - the **Launch Checklist** with pre-launch, launch day and post-launch tables;
  - for a launch that already happened, the **recovery plan**: the diagnosis (pre-launch audience building first, then readiness, then channels), the earlier campaign's results from `get_campaign`, and dated recovery steps with owners.
  Changelog and announcement drafts built from merged changes follow `references/shipped-changes.md`; site launches add `references/site-launch-qa.md`. Match the specificity of `references/example-quillstack.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "launch_strategy", title: "Launch kit: <launch> <YYYY-MM-DD>", content: <the kit>, skill_used: "artemis:launch", tags: ["artemis", "launch", "<audience slug>"])`. A same-day rerun for the same audience uses `update_artifact`. On a yes, each drafted piece is saved as a draft with `save_content(title, body, content_type, tags: ["artemis", "launch", "<audience slug>"])`: `content_type: "changelog"` for the changelog entry, `"blog_post"` for the announcement, `"newsletter"` for the email, `"social_thread"` for social and community posts.
- **Tasks.** Every checklist, Product Hunt and recovery item with an owner and a date becomes a task in the same run, after the artifact is saved: `create_task({ "title": "Line up a hunter and 30 named supporters for the Product Hunt launch", "description": "Launch kit: <launch>, Product Hunt section. Artifact <artifact id>.", "priority": "high", "due_date": "2026-12-11" })`. Titles are imperative; one task per item. Items with no owner are listed under **Open decisions** instead.
- **Score.** Against the `launch-kit` rubric, routed by conventions section 6. When `get_rubric` errors or the workspace has none, score against the shipped `references/launch-kit-rubric.md`, write "Scored against the shipped launch-kit rubric" in the score line, and still print every dimension and the total.
- **Ends with.** One `yes_no` decision, created with:

  ```json
  {
    "type": "yes_no",
    "skill": "artemis:launch",
    "question": "Approve the Ledgerline 2.0 launch kit as drafted, so its pieces are saved for publishing?",
    "summary": "Launch kit for platform engineers, launch day 2026-12-15; scored 8.1/10.",
    "artifact_id": "art_512",
    "evidence_url": "https://example.quivergtm.dev/research/r_40",
    "recommend": "yes",
    "reason": "Above the high line; every claim traces to a merged change or proofPoints.",
    "score": 8.1,
    "action": { "skill": "decisions", "params": { "mode": "set_status", "artifact_id": "art_512", "status": "approved" } }
  }
  ```

  When `create_decision` does not exist, print the conventions section 9 Decisions block. Publishing, posting, emailing, scheduling, partner outreach and the Product Hunt submission are not done by this skill; each piece goes through its own publishing decision (`content-publish`, `social-publish`, `emails`).
- **Unattended runs (conventions 11a).** Never end on questions. Take the most reasonable reading of the request and context, state each assumption in one line, list it under **Open decisions**, raise one `answer` decision per assumption that changes the kit (the launch date, the channel sizes, whether Product Hunt is used), and still end with the `yes_no` decision above. A run that produced a kit never ends on questions alone.

---

## Related Skills

- **marketing-ideas**: For additional launch tactics (#78 Product Hunt Launch, #79 Early-Access Referrals)
- **marketing-ideas**: for general marketing or promotion ideas when nothing is launching (`artemis:marketing-ideas`)
- **emails**: For launch and onboarding email sequences
- **cro**: For optimizing launch landing pages
- **marketing-psychology**: For psychology behind waitlists and exclusivity
- **programmatic-seo**: For comparison pages mentioned in post-launch
- **sales-enablement**: For launch sales collateral and enablement materials
