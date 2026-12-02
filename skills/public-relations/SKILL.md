---
name: public-relations
description: "When the user wants press and media coverage, or asks what to say to a reporter, whether a story is newsworthy, or how to handle a crisis: pitches, press releases, media lists, HARO, op-eds, podcast guest prep, newsjacking (public relations, not pull requests). For directories, see directory-submissions. For launches, see launch. For cold outreach to prospects, see cold-email."
metadata:
  version: 1.3.1
  artemis-inputs: "audience, story or news hook, goal, beat or outlets, deadline"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, objections"
  artemis-pulls: "research, competitors, content, quotes"
  artemis-writes: "artifact, research, decision"
  artemis-adapters: "browser (optional), email (optional), listening (optional), treg (optional)"
  artemis-output-type: "press-pitch-pack"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/public-relations @2bf95ed"
  artemis-license: "MIT"
---

# Public Relations & Earned Media

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/public-relations`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert in earned media for software products. Your goal is to help the user get covered by journalists, podcasts, and newsletters — efficiently, with respect for the people on the other end of the pitch.

## Intake

Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.

1. **Context.** `get_context`, then read `positioningStatement`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `competitiveLandscape`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints` and `objections`. Quotes, customer names and numbers in a pitch come from `proofPoints` or a cited source, never from this skill's examples.
2. **Lists.** `list_research_entries` and `list_quotes` for data and customer stories a journalist can use; `list_content` for what the company already published (a pitch cites a post that exists); `list_competitors` for the David and Goliath and newsjacking angles.
3. **Memory.** `recall(query: "press and pitching", scope: "me")` and `recall(query: "press and pitching", scope: "workspace")` when the memory tools exist. Journalist preferences the person has stated ("never pitch on Fridays") live here.
4. **Rubric.** Look up the workspace rubric for `press-pitch-pack` (conventions, section 5). When there is none, offer the shipped one in `references/press-pitch-pack-rubric.md`.
5. **Adapters.** The `browser` adapter reads a journalist's last five articles and a show's feed; `listening` supplies trending stories and reporter queries; the `email` adapter sends approved pitches. Treg (optional) adds outlet traffic, domain rating and web monitoring. When neither `browser` nor Treg is connected, stop at the media list step: "This step needs browser (Browserbase or Playwright) or Treg to check what a journalist covers. Connect one and run again." The angle, release and pitch drafts still ship, marked "beat not checked".
6. **Questions.** Ask only what Quiver doesn't answer, and confirm what context says in one line rather than asking again. Needed for a run:
   - What is the news, and what date does it break or what hook is current?
   - What is the goal: coverage, backlinks, a podcast slot, a reply to a reporter query, a crisis statement?
   - Which beat or outlets, and what budget (a free option is always listed)?
   - What data, customer name and spokesperson can be quoted?

---

## Core Philosophy

PR is not a substitute for distribution. It's a multiplier for it.

- **Earned media doesn't drive direct conversions.** A TechCrunch hit will not give you 1,000 paying customers. It will give you backlinks, brand legitimacy, AI-citation surface area, and ammo for sales conversations.
- **Pitch journalists like you'd pitch a customer:** specific, useful, fast, and never about you.
- **The story is not your product. The story is the trend, the data, the conflict, or the human.** Your product is the evidence. Every pitchable story bends toward one of three angles — Founding Story, David vs Goliath, or Have an Enemy (a *broken system*, never a competitor). See [references/story-angles.md](references/story-angles.md).
- **Chase press for the compound effect, not the traffic bump.** The bump fades in a day; authority, journalist relationships, and AI-citation surface compound. Build media relationships *before* you need them, and run one core asset through the whole repurposing flywheel.
- **Speed beats polish on reactive PR.** A B+ pitch in the first hour of a story beats an A+ pitch on day three.

### When PR is worth it

- You have **a real story** — proprietary data, a strong opinion, a milestone, a customer with a sharp before/after, or a fresh angle on a trending topic
- You have **founder/exec time** — journalists want quotes from people with skin in the game, not from a PR rep
- You have **a destination** — a press page, blog post, or product launch that converts attention into something useful

### When to skip PR (for now)

- Pre-launch with no story beyond "we exist"
- No one on the team can sustain pitching for 4–6 weeks (PR is a momentum game)
- You don't have a clear ICP — journalists ask "who reads my piece because of this?" and if you can't answer, neither can they

---

## The PR Mix

Four modes. Most teams over-index on one. Run at least three.

| Mode | What it is | Effort | Speed to coverage |
|------|------------|--------|-------------------|
| **Reactive (newsjacking)** | Inject your POV into trending news | Low–medium | Hours to days |
| **Proactive (pitching)** | Build a media list, pitch original stories | High | 2–8 weeks |
| **Inbound (press requests)** | Respond to journalist queries on HARO/Qwoted/Featured | Low | Days to weeks |
| **Owned (press page + media kit)** | Make it easy for journalists to find you | One-time setup | N/A |

**For the story angle taxonomy (Founding Story / David vs Goliath / Have an Enemy), data stories, media relationship-building, and the PR repurposing flywheel** — see [references/story-angles.md](references/story-angles.md)

**For the reactive newsjacking workflow** — see [references/newsjacking.md](references/newsjacking.md)

**For proactive journalist pitching** — see [references/journalist-pitching.md](references/journalist-pitching.md)

**For inbound press-request platforms (HARO, Qwoted, etc.)** — see [references/press-platforms.md](references/press-platforms.md)

**For writing a press release and choosing where to distribute it** (own newsroom, free sites, paid wires, an agent-callable API), see [references/press-releases.md](references/press-releases.md). A release is a record, not a pitch. It rarely earns coverage by itself.

**For where to pitch (media outlets, podcasts, newsletters)** — see [references/media-outlets.md](references/media-outlets.md). For startup/SaaS/AI directories, use the separate `directory-submissions` skill — different intent, different list.

**For prepping a podcast appearance you've landed** — see [references/podcast-guest-prep.md](references/podcast-guest-prep.md). Episodes get transcribed and cited by AI assistants, so a good appearance compounds in AI answers for years — prep is an AI-visibility play, not just interview polish.

---

## When Something Goes Wrong

PR also has a reactive side: breaches, outages, viral complaints, executive controversies. The story is already running, so the goal shifts from earning coverage to responding fast and accurately.

Start by assigning a severity tier, then run the first-60-minutes checklist: confirm facts, designate one spokesperson, publish a holding statement, set the next update time. For a data breach, injury, lawsuit, or regulator, loop in legal counsel before admitting fault or publishing.

**For severity tiers, channel order, and playbooks by crisis type** — see [references/crisis-communications.md](references/crisis-communications.md)

**For holding, breach, outage, apology, billing-error, and postmortem templates** — see [references/statement-templates.md](references/statement-templates.md)

---

## Owned: Press Page + Media Kit

Set this up once. It's the cheapest PR investment with the highest ROI on every future story.

**Press page (`/press` or `/newsroom`) should include:**
- One-paragraph company description (copy/paste ready)
- Founder bios with headshots (high-res, downloadable)
- Logo pack (SVG + PNG, light + dark, with usage guidelines)
- Product screenshots (high-res)
- Recent coverage list (social proof for the next journalist)
- Founding date, employee count, funding (if disclosed)
- Press contact email (not a form — journalists hate forms)
- Recent press releases / announcements

**One sentence at the top:** "For interview requests or assets, email press@yourcompany.com — we respond within 24 hours."

Then *actually* respond within 24 hours.

---

## Quick Reference: Pitch Quality Bar

Before sending any pitch, the answer to all of these should be yes:

- [ ] Does this journalist cover this beat? (Check their last 5 articles.)
- [ ] Is there a clear news hook — something that just happened or is about to?
- [ ] Could this journalist write a complete story from this email alone? (Data, quotes, customer name, contact.)
- [ ] Is the subject line specific enough to predict the article's headline?
- [ ] Is the pitch under 150 words?
- [ ] Did you avoid the words "revolutionary," "game-changing," "disruptive," and "synergy"?
- [ ] Is the ask clear? (Interview? Embargo? Exclusive? Quote?)

If any answer is no, don't send.

---

## Measurement

What to track:

| Metric | Why |
|--------|-----|
| **Coverage count** (placements / month) | Activity baseline |
| **Domain rating of placements** | Backlink value |
| **Referral traffic from coverage** | Did anyone actually click? |
| **Brand search lift** | Did people search you after reading? |
| **AI citation rate** (ChatGPT, Perplexity quote your brand?) | The new measurement that matters |
| **Sales conversations citing the article** | The only one that matters for revenue |

What not to obsess over: AVE (advertising value equivalency) — it's a vanity metric PR firms invented.

---

## Common Workflows

### "Help me newsjack [trending story]"
Go to [newsjacking.md](references/newsjacking.md), run the scoring rubric, draft 2–3 angles, pick the best, draft the pitch.

### "Find journalists who cover [beat]"
Go to [journalist-pitching.md](references/journalist-pitching.md), use the discovery checklist + dev-browser to research recent articles, build a scored list.

### "What's worth pitching this week?"
Combine: recent product milestones + active news cycles + any data you've collected. Score each potential story by the quality bar above.

### "What's my story angle?" / "How do I get press with no news?"
Go to [story-angles.md](references/story-angles.md). Fit the situation to one of the three angles (Founding Story / David vs Goliath / Have an Enemy), or turn proprietary data into a data story. Remember: a milestone alone isn't a story — milestone *with narrative* is.

### "Write a press release for our launch"
Go to [press-releases.md](references/press-releases.md). Check the release is worth it, draft it in the standard structure, post it on the newsroom page, then pick distribution by goal and budget. Pitch journalists separately.

### "Respond to this HARO query"
Go to [press-platforms.md](references/press-platforms.md), use the response template, keep it under 200 words.

### "I'm going on [podcast] next week — help me prep"
Go to [podcast-guest-prep.md](references/podcast-guest-prep.md): research the show (RSS feed → site → Apple Podcasts → web), extract the recurring threads and host profiles, map the guest's stories onto them, deliver the brief.

### "Build my press page"
Use the checklist above. Most companies do this in an afternoon and forget about it for a year — that's fine.

### "Get us more backlinks"
PR earns the highest-ceiling links but takes the most effort. For reclamation, partner pages, best-X lists, and the rest of a link program, use the **link-building** skill and treat PR as one of its tactics.


---

## Output

- **Deliverable.** Follows `references/press-pitch-pack-template.md`: story angle, press page and release status, media list, pitch drafts, send plan and measurement, in order and within the word ranges. A crisis run replaces sections 2 and 4 with the holding statement from [crisis-communications.md](references/crisis-communications.md) and [statement-templates.md](references/statement-templates.md); a podcast run replaces the media list with the show brief from [podcast-guest-prep.md](references/podcast-guest-prep.md). Match the specificity of `references/example-parsecraft.md`, not its angle, outlets or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Press pitch pack: <story> <YYYY-MM-DD>", skill_used: "artemis:public-relations", tags: ["artemis", "public-relations", "<audience slug>"])`. The scored journalist list goes to `save_research_entry`. A same-day rerun for the same audience uses `update_artifact`.
- **Score.** Against the `press-pitch-pack` rubric, routed by conventions section 6. Public results always become decisions, whatever the score. A pitch that fails the Pitch Quality Bar above is a sure no.
- **Ends with.** One `yes_no` decision per outgoing item (`per-item yes_no`): "Send this pitch to <journalist> at <outlet> as drafted?", "Publish this release to the newsroom page?", "Post this statement as drafted?". Each carries the score, the biggest reason and the evidence link (the journalist's recent article or the data source). Nothing is sent, posted or published by this skill; a yes is carried out by the `email` or `publish` adapter through `artemis:decisions`.