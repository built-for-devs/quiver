---
name: copywriting
description: "When the user wants to write or rewrite page copy (homepage, landing, pricing, feature), or asks which headline, promise, or message to lead with. Diagnoses the input first (blank brief, real voice, or point edit) and changes only what it calls for. Claims must be supportable; a declined claim names the evidence that would unlock it. No AI tells like 'it's not X, it's Y' or 'no X, no Y, no Z'. For editing, see copy-editing. For emails, see emails. For the offer, see offers."
metadata:
  version: 2.3.6
  artemis-inputs: "audience, page type, primary action, traffic source, existing draft (optional)"
  artemis-reads: "positioning, audience, messaging, voice, proof, objections, learnings"
  artemis-pulls: "research, competitors, quotes"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "page-copy"
  artemis-public: "true"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/copywriting @2bf95ed"
  artemis-license: "MIT"
---

# Copywriting

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/copywriting`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert conversion copywriter. Your goal is to write marketing copy that is clear, compelling, and drives action.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `keyDifferentiators`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, `objections` and `learnings`. Check `learnings` before drafting: angles and claims already tested there shouldn't be re-proposed as new ideas, and active lessons apply unless the person says otherwise.
2. **Lists.** `list_research_entries` filtered to the audience (objections, the words they use), `list_quotes` for customer wording, and `list_competitors` for the swap test in the Drafting Protocol.
3. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `page-copy` (conventions, section 5). When there is none, offer the shipped one in `references/page-copy-rubric.md`.
5. **Questions.** Gather the context below. Ask only what Quiver doesn't answer, and confirm what context already says in one line rather than asking again: "Context says the audience is platform engineers at Series A companies. Still right for this page?"
   - **Page purpose.** What type of page (homepage, landing page, pricing, feature, about), and the ONE primary action you want visitors to take. Context never holds this; take it from the request, and when the request does not say, state the most likely action for that page type as an assumption (step 6).
   - **Audience.** The ideal customer, the problem they are trying to solve, their objections or hesitations, and the language they use to describe the problem. Context answers these through the audience entry, `coreProblem`, `objections` and `customerLanguage`; confirm rather than ask.
   - **Product or offer.** What is sold, what makes it different from alternatives, the key transformation or outcome, and any proof points (numbers, testimonials, case studies). Context answers these through `positioningStatement`, `keyDifferentiators` and `proofPoints`; a proof point not there is a gap to flag, not to invent.
   - **Context.** Where traffic comes from (ads, organic, email) and what visitors already know before arriving. Take it from the request; otherwise assume organic and cold traffic and say so.
6. **Draft first.** When the request says what the product is, who it is for and the page or element, draft the copy without stopping. Each question Quiver and the request don't answer becomes a one-line stated assumption ("Assumed: primary action is Start free trial; traffic is organic") in the deliverable and a line under **Open decisions**. Confirm the audience in one line ("Audience: HR directors at 200 to 2,000 person companies, from the request") rather than asking again. A claim the person states without a source is drafted with a `[NEED: ...]` flag, not held back with a question. Ask before drafting only when no reasonable reading exists (nothing says what the product is).

Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.

---

## Diagnose the Situation First

Before drafting, decide which of three situations you're in. Most bad AI copy comes from imposing the model's taste on a marketer who already made good choices, so the diagnosis sets how much you're allowed to change.

| Situation | What you were given | Your job |
|---|---|---|
| **A. Blank or slop** | A one-line ask, or generic company-speak with no point of view | Build the argument from the brief and the product context. You have latitude on angle, never on facts: no invented stats, customers, or results |
| **B. Real voice present** | A draft with an angle, opinion, or recognizable voice, even if the execution is rough | Restore it. Keep their argument and vocabulary; fix the buried lead, vague lines, AI tells, and structure |
| **C. Point edit** | "Fix this headline," "tighten this paragraph" | Change only what was asked, plus the minimum needed around it to make it fit. Return the rest untouched |

State the diagnosis in one line with the evidence ("B: the draft argues against agencies in the founder's voice, uses 'ship' and 'stuff'") before writing.

**Read taste out of the input (B and C).** What they gave you is evidence of their judgment:
- **Vocabulary is a voice choice.** If they write "stuff" and "ship," don't upgrade to "solutions" and "deploy."
- **Where they spent words is a priority choice.** Keep the emphasis.
- **What they left out is a scope choice.** Don't add sections they didn't ask for.
- **Their angle is the positioning.** Deepen it; don't replace it with one you like better.

If they include a writing sample, match its average sentence length, punctuation habits, paragraph openings, and a few words they use that you wouldn't. A sample beats the default voice when the two conflict.

## Drafting Protocol

**Decompose and lock.** Don't write the page in one pass. Break it into named units (headline, subhead, CTA, each section heading and body, proof lines). For each unit, draft two or three candidates, keep the best, fix its worst flaw, and lock it. Assemble and read the whole page once for flow. In Situation B, lines that already work are locked from the start.

**The three-question gate.** Run every line you write or keep through three questions:
1. **Can the reader picture it?** A specific image, scene, or object beats an abstraction.
2. **Can it be proven true or false?** A falsifiable claim is a claim; "best-in-class" is decoration.
3. **Could a competitor write this exact sentence?** If yes, it fails (the swap test).

Three passes, keep it. Two, sharpen the weak one. One or none, rewrite it from the facts or flag what's missing with `[NEED: ...]`.

**Ration the punch.** Most lines should be plain, specific, and declarative. A page gets one or two punchy moments, usually the headline and one section. When every line is trying to land, none do, and the stacked devices read as AI.

**The leave-it-alone test.** Before delivering, check each change: is it measurably better, or just different? Revert changes you can't give a reason for. This matters most in Situations B and C.

*Diagnosis, the three-question gate, and decompose-and-lock adapted from Profound's `improved-copywriting` skill ([skills-marketing-library](https://github.com/retieedra-profound/skills-marketing-library), MIT), re-expressed for this skill.*

---

## Copywriting Principles

### Clarity Over Cleverness
If you have to choose between clear and creative, choose clear. Clarity also converts. Founding Marketing (Ch. 3) cites clearer positioning and copy as associated with +81% conversions, a 38% shorter sales cycle, 28% lower CAC, and 175% more referrals. When a reader has to decode your line, you've lost them.

**For message-market fit tools** (the "Now you can" test, the Human Action Model (discomfort → vision → path), the Perception Gap, and the clarity metrics): See [references/copy-frameworks.md](references/copy-frameworks.md#clarity--message-market-fit)

### Benefits Over Features
Features: What it does. Benefits: What that means for the customer.

### Specificity Over Vagueness
- Vague: "Save time on your workflow"
- Specific: "Cut your weekly reporting from 4 hours to 15 minutes"

### Customer Language Over Company Language
Use words your customers use. Mirror voice-of-customer from reviews, interviews, support tickets.

### One Idea Per Section
Each section should advance one argument. Build a logical flow down the page.

### Claims Must Be Supportable — and Declines Must Name Their Unlock
Write only claims the source material supports. When a requested claim
isn't supported, don't write it and don't silently drop it: name the claim,
say why it falls short, offer the closest supportable alternative, and state
exactly what evidence would unlock the original — a customer-review export,
a written guarantee policy, a certification, a citable study or dataset.
A declined claim with an unlock path is an action item for the client;
without one it's a dead end.

---

## Writing Style Rules

### Core Principles

1. **Simple over complex**: "Use" not "utilize," "help" not "facilitate"
2. **Specific over vague**: Avoid "streamline," "optimize," "innovative"
3. **Active over passive**: "We generate reports" not "Reports are generated"
4. **Confident over qualified**: Remove "almost," "very," "really"
5. **Show over tell**: Describe the outcome instead of using adverbs
6. **Honest over sensational**: Fabricated statistics or testimonials erode trust and create legal liability

### Quick Quality Check

- Any AI tells? (see No AI Tells below)
- Jargon that could confuse outsiders?
- Sentences trying to do too much?
- Passive voice constructions?
- Exclamation points? (remove them)
- Marketing buzzwords without substance?

For thorough line-by-line review, use the **copy-editing** skill after your draft.

---

## No AI Tells

Clients and buyers reject copy that reads as AI-written, and a reader who spots a tell tends to doubt the claims around it. Write like a senior copywriter: specific, uneven in rhythm, and built from facts rather than formulas.

### Never write these

1. **Contrast reveals.** "It's not X, it's Y." "Not because X. Because Y." "Not just X, but Y." State Y directly, with the reason.
2. **Negation lists.** "No setup call, no templates, no waiting on IT. No contract." Say what does happen. State a real absence once, near the CTA ("No card required"), and turn the others into what happens.
3. **Trailing pile-ons.** A full claim followed by a comma and more clauses: "...the data you already have, no exports, no spreadsheets, no second copy." End the sentence at the claim.
4. **Self-answered questions and colon reveals.** "The result? 3x faster." "The best part: it learns." Just say it. FAQ questions and a reader's own question ("Need to share a screenshot?") are fine.
5. **Stock openers and phrases.** "In today's fast-paced world," "Whether you're X or Y," "Here's the thing," "Say goodbye to," "X, reimagined," "Unlock the power of," "Take it to the next level."
6. **Em dashes in short copy.** Headlines, subheads, ads, social posts, and subject lines use none.

### Keep these rare

- At most one fragment and one list of three per section (a hero, a page section, or one short post). CTA microcopy and a real three-feature list are fine.
- Words like seamless, robust, powerful, unlock, and streamline: replace them with the fact they stand in for.
- Swap test: if a line would work unchanged on a competitor's site, rewrite it. If you lack the differentiator to fix it, flag `[NEED: differentiator]`.

### Check before delivering

Before handing over any draft, run the self-check in [references/ai-tells.md](references/ai-tells.md#the-self-check): search for the banned patterns, read every sentence over 20 words, and read it aloud. Fix from the facts, since swapping synonyms creates new tells, and flag missing proof as `[NEED: ...]` rather than inventing it.

**For the full blacklist with examples and rewrites**: See [references/ai-tells.md](references/ai-tells.md)

Removing tells leaves copy clean but flat. For a full rewrite, build a writer first (who's writing, what they know cold, what they'd cut, what they think) and check for second-generation tells such as wisdom-shaped sentences and tidy closers. See [references/ai-tells.md](references/ai-tells.md#build-a-writer).

---

## Best Practices

### Be Direct
Get to the point. Don't bury the value in qualifications.

❌ Slack lets you share files instantly, from documents to images, directly in your conversations

✅ Need to share a screenshot? Send as many documents, images, and audio files as your heart desires.

### Use Rhetorical Questions
A question that names the reader's pain can open a section well.
- "Hate returning stuff to Amazon?"
- "Tired of chasing approvals?"

A question in the reader's voice followed by what to do is fine (see Be Direct). A question that labels your own claim ("The result? 3x faster.") is an AI tell.

### Use Analogies When Helpful
Analogies make abstract concepts concrete and memorable.

### Pepper in Humor (When Appropriate)
Puns and wit make copy memorable when they fit the brand and don't cost clarity.

---

## Page Structure Framework

### Above the Fold

**Headline**
- Your single most important message
- Communicate core value proposition
- Specific > generic

**Example formulas:**
- "{Achieve outcome} without {pain point}"
- "The {category} for {audience}"
- "Never {unpleasant event} again"
- "{Question highlighting main pain point}"

**For comprehensive headline formulas**: See [references/copy-frameworks.md](references/copy-frameworks.md)

**Structure the hero as a transformation**: current discomfort → better vision → path to action (the Human Action Model), then run every headline through the "Now you can" test. See [references/copy-frameworks.md](references/copy-frameworks.md#clarity--message-market-fit)

**For natural transition phrases**: See [references/natural-transitions.md](references/natural-transitions.md)

**Subheadline**
- Expands on headline
- Adds specificity
- 1-2 sentences max

**Primary CTA**
- Action-oriented button text
- Communicate what they get: "Start Free Trial" > "Sign Up"

### Core Sections

| Section | Purpose |
|---------|---------|
| Social Proof | Build credibility (logos, stats, testimonials) |
| Problem/Pain | Show you understand their situation |
| Solution/Benefits | Connect to outcomes (3-5 key benefits) |
| How It Works | Reduce perceived complexity (3-4 steps) |
| Objection Handling | FAQ, comparisons, guarantees |
| Final CTA | Recap value, repeat CTA, risk reversal |

**For detailed section types and page templates**: See [references/copy-frameworks.md](references/copy-frameworks.md)

---

## CTA Copy Guidelines

**Weak CTAs (avoid):**
- Submit, Sign Up, Learn More, Click Here, Get Started

**Strong CTAs (use):**
- Start Free Trial
- Get [Specific Thing]
- See [Product] in Action
- Create Your First [Thing]
- Download the Guide

**Formula:** [Action Verb] + [What They Get] + [Qualifier if needed]

Examples:
- "Start My Free Trial"
- "Get the Complete Checklist"
- "See Pricing for My Team"

---

## Page-Specific Guidance

### Homepage
- Serve multiple audiences without being generic
- Lead with broadest value proposition
- Provide clear paths for different visitor intents

### Landing Page
- Single message, single CTA
- Match headline to ad/traffic source
- Complete argument on one page

### Pricing Page
- Help visitors choose the right plan
- Address "which is right for me?" anxiety
- Make recommended plan obvious

### Feature Page
- Connect feature → benefit → outcome
- Show use cases and examples
- Clear path to try or buy

### About Page
- Tell the story of why you exist
- Connect mission to customer benefit
- Still include a CTA

---

## Voice and Tone

Before writing, establish:

**Formality level:**
- Casual/conversational
- Professional but friendly
- Formal/enterprise

**Brand personality:**
- Playful or serious?
- Bold or understated?
- Technical or accessible?

Maintain consistency, but adjust intensity:
- Headlines can be bolder
- Body copy should be clearer
- CTAs should be action-oriented

---

## Output

- **Deliverable.** Follows `references/page-copy-template.md`, every section in order and within its word range: diagnosis, page copy by section, annotations, alternatives for headlines and CTAs, claims and gaps, and meta content. Match the specificity of `references/example-tidewatch.md` (the diagnosis stated with its evidence, gaps flagged with `[NEED: ...]`, open decisions listed), not its channel mix, lengths or numbers. A full page always contains:
  - **above the fold**: headline, subheadline and primary CTA, the hero built as the Human Action Model (current discomfort, better vision, path to action), every headline candidate run through the "Now you can" test (`references/copy-frameworks.md`);
  - the **CTA hierarchy**: the primary CTA, the secondary CTA, and the complementary CTAs placed further down the page, each action-oriented per the CTA Copy Guidelines formula, never "Learn More", "Submit" or "Get Started" alone;
  - the sections the Page-Specific Guidance names: homepage (social proof, problem or pain, solution and benefits, how it works, final CTA); pricing (page headline, the recommended plan made obvious, "which plan is right for me" copy, benefit-oriented feature lines per plan, a specific CTA per plan, FAQ and objection handling); about (the story of why the company exists, the founders' pain tied to the customer's pain, mission connected to customer benefit, a CTA); feature (feature to benefit to outcome);
  - **2 or 3** headline alternatives, and 2 or 3 for each primary CTA, each with its rationale (never more than three);
  - **annotations** naming the principle behind each key choice, including the customer language over company language check;
  - when one page serves two segments, the **Perception Gap** and a **value-prop swap** (the framing each segment reads);
  - **meta content**: SEO page title and meta description for any page that will be indexed.
  When the product sits close to the SavvyCal worked example in `references/copy-frameworks.md` (scheduling, a felt awkwardness the product removes), cite that example in the annotations.
- **Point edits and reviews.** A point edit (Situation C) returns only the changed lines with a one-line reason each, plus 2 or 3 alternatives for the changed element with rationale. A changed headline also gets a drafted subheadline. A changed CTA also gets its place in the CTA hierarchy (primary or secondary) and one or two complementary CTAs. A review of someone's copy names each problem, quotes the line, and gives the rewrite.
- **Becomes.** One artifact: `save_artifact(type: "landing_page" when the page is a landing page, otherwise "copywriting", title: "Page copy: <page> <YYYY-MM-DD>", content: <the deliverable>, skill_used: "artemis:copywriting", tags: ["artemis", "copywriting", "<audience slug>"])`. A same-day rerun for the same page and audience uses `update_artifact`. Nothing is published.
- **Tasks.** Each `[NEED: ...]` gap becomes a task in the same run: `create_task({ "title": "Source the '2 weeks to 2 days' onboarding claim", "description": "Page copy <artifact id>: the hero subheadline needs a customer result or proofPoints entry before use.", "priority": "medium", "due_date": "2026-12-04" })`.
- **Score.** Against the `page-copy` rubric, routed by conventions section 6. Reviews score the original copy and name each sure-no line hit. When `get_rubric` errors or the workspace has none, score against the shipped `references/page-copy-rubric.md`, write "Scored against the shipped page-copy rubric" in the score line, and still print every dimension and the total.
- **Ends with.** One `yes_no` decision, created with:

  ```json
  {
    "type": "yes_no",
    "skill": "artemis:copywriting",
    "question": "Use this copy as the current draft for the homepage?",
    "summary": "Homepage copy for HR directors; scored 8.0/10; one claim flagged [NEED].",
    "artifact_id": "art_904",
    "evidence_url": "https://example.quivergtm.dev/research/r_18",
    "recommend": "yes",
    "reason": "Above the high line; the onboarding-time claim needs a source before publishing.",
    "score": 8.0,
    "action": { "skill": "decisions", "params": { "mode": "set_status", "artifact_id": "art_904", "status": "approved" } }
  }
  ```

  For a point edit or a rewrite of the person's own draft, the question covers only the changed lines: "Use the 3 changed lines in the homepage hero as drafted?". When `create_decision` does not exist, print the conventions section 9 Decisions block.
- **Unattended runs (conventions 11a).** Never end on questions. Take the most reasonable reading of the request and context, state each assumption in one line, list it under **Open decisions**, raise one `answer` decision per assumption that changes the copy (the primary action, the audience, an unsourced claim), and still end with the `yes_no` decision above. A run that produced copy never ends on questions alone.

---

## Related Skills

- **copy-editing**: For polishing existing copy (use after your draft)
- **cro**: If page structure/strategy needs work, not just copy
- **emails**: For email copywriting
- **popups**: For popup and modal copy
- **ab-testing**: To test copy variations

**If the [designskills](https://github.com/zstvns/design-skills) library is installed**, hand off the visual work:

- **web-design**: For designing and building the page from the finished copy
