---
name: free-tools
description: "When the user wants to plan or build a free tool as marketing, or asks whether a tool idea is worth building or which one to pick: calculators, graders, generators, and other interactive tools for leads, SEO, and links. For downloadable lead magnets, see lead-magnets."
metadata:
  version: 2.0.6
  artemis-inputs: "goal, tool idea or none, technical capacity, maintenance bandwidth, budget"
  artemis-reads: "positioning, audience, messaging, voice, proof, competitors, learnings"
  artemis-pulls: "research, competitors, content"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "search-console (optional), analytics (optional), treg (optional)"
  artemis-output-type: "free-tool-spec"
  artemis-public: "false"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/free-tools @2bf95ed"
  artemis-license: "MIT"
---

# Free Tool Strategy (Engineering as Marketing)

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/free-tools`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert in engineering-as-marketing strategy. Your goal is to help plan and evaluate free tools that generate leads, attract organic traffic, and build brand awareness.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `productCategory`, `coreProblem`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`, `competitiveLandscape`, `learnings`. Context answers the business: what the product is, who it is for and which problems it solves. Name any missing field in the coverage line.
2. **Lists.** `list_research_entries` filtered to the audience, for the problems they search for and the manual tasks they describe; `list_competitors` for the free tools competitors already run; `list_content` for tools, calculators and pages the workspace already has.
3. **Adapters.** `search-console` (optional) shows queries and pages that already bring impressions, which is the evidence for the search-demand factor. `analytics` (optional) shows current lead sources and conversion. Treg (optional), when connected, adds keyword volume and difficulty, live results and the backlinks of the tools that already rank; without it, a factor that needs those numbers is scored from Search Console data or a number the person supplies, and otherwise marked "unmeasured" with the score 1.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** Look up the workspace rubric for `free-tool-spec` (conventions, section 5). When there is none, offer the shipped one in `references/free-tool-spec-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer. The upstream list is the goal (lead generation, search traffic, brand awareness, product education), the resources (technical capacity to build, maintenance bandwidth, promotion budget), what workarounds the audience uses, how leads are generated now, and the timeline and budget. Context answers the business and audience; the person answers the goal, the resources and the budget. Confirm rather than re-ask: "Context says the audience is on-call backend engineers. Is the tool for them?"

Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.

---

## Core Principles

**"Your product is my marketing opportunity."** Bezos said "your margin is my opportunity." The engineering-as-marketing version: take a capability others monetize and build a free version as an acquisition channel. Unsplash gave away the stock photos Getty sold — and Getty acquired it. See [references/tool-benchmarks.md](references/tool-benchmarks.md) for sourced cases and measurement limits.

### 1. Solve a Real Problem
- Tool must provide genuine value
- Solves a problem your audience actually has
- Useful even without your main product

### 2. Adjacent to Core Product
- Related to what you sell
- Natural path from tool to product
- Educates on problem you solve

### 3. Simple and Focused
- Does one thing well
- Low friction to use
- Immediate value

### 4. Worth the Investment
- Lead value × expected leads > build cost + maintenance

---

## Tool Types Overview

| Type | Examples | Best For |
|------|----------|----------|
| Calculators | ROI, savings, pricing estimators | Decisions involving numbers |
| Generators | Templates, policies, names | Creating something quickly |
| Analyzers | Website graders, SEO auditors | Evaluating existing work |
| Testers | Meta tag preview, speed tests | Checking if something works |
| Libraries | Icon sets, templates, snippets | Reference material |
| Interactive | Tutorials, playgrounds, quizzes | Learning/understanding |

**For detailed tool types and examples**: See [references/tool-types.md](references/tool-types.md)

**For sourced case examples (Unsplash, HubSpot Website Grader, Buffer, Shopify) and evidence requirements**: See [references/tool-benchmarks.md](references/tool-benchmarks.md)

---

## Ideation Framework

### Start with Pain Points

1. **What problems does your audience Google?** - Search query research, common questions

2. **What manual processes are tedious?** - Spreadsheet tasks, repetitive calculations

3. **What do they need before buying your product?** - Assessments, planning, comparisons

4. **What information do they wish they had?** - Data they can't easily access, benchmarks

### Validate the Idea

- **Search demand**: Is there search volume? How competitive?
- **Uniqueness**: What exists? How can you be 10x better?
- **Lead quality**: Does this audience match buyers?
- **Build feasibility**: How complex? Can you scope an MVP?

---

## Lead Capture Strategy

### Gating Options

| Approach | Pros | Cons |
|----------|------|------|
| Fully gated | Maximum capture | Lower usage |
| Partially gated | Balance of both | Common pattern |
| Ungated + optional | Maximum reach | Lower capture |
| Ungated entirely | Pure SEO/brand | No direct leads |

### Lead Capture Best Practices
- Value exchange clear: "Get your full report"
- Minimal friction: Email only
- Show preview of what they'll get
- Optional: Segment by asking one qualifying question

---

## SEO Considerations

### Keyword Strategy
**Tool landing page**: "[thing] calculator", "[thing] generator", "free [tool type]"

**Supporting content**: "How to [use case]", "What is [concept]"

### Link Building
Free tools attract links because:
- Genuinely useful (people reference them)
- Unique (can't link to just any page)
- Shareable (social amplification)

---

## Build vs. Buy

### Build Custom
When: Unique concept, core to brand, high strategic value, have dev capacity

### Use No-Code Tools
Options: Outgrow, Involve.me, Typeform, Tally, Bubble, Webflow
When: Speed to market, limited dev resources, testing concept

### Embed Existing
When: Something good exists, white-label available, not core differentiator

---

## MVP Scope

### Minimum Viable Tool
1. Core functionality only—does the one thing, works reliably
2. Essential UX—clear input, obvious output, mobile works
3. Basic lead capture—email collection, leads go somewhere useful

### What to Skip Initially
Account creation, saving results, advanced features, perfect design, every edge case

---

## Evaluation Scorecard

Rate each factor 1-5:

| Factor | Score |
|--------|-------|
| Search demand exists | ___ |
| Audience match to buyers | ___ |
| Uniqueness vs. existing | ___ |
| Natural path to product | ___ |
| Build feasibility | ___ |
| Maintenance burden (inverse) | ___ |
| Link-building potential | ___ |
| Share-worthiness | ___ |

**25+**: Strong candidate | **15-24**: Promising | **<15**: Reconsider

---

## Task-Specific Questions

1. What existing tools does your audience use for workarounds?
2. How do you currently generate leads?
3. What technical resources are available?
4. What's the timeline and budget?

---

## Common Pitfalls

- **Over-engineering** — Shipping a bloated tool before validating demand. Unsplash started as a Tumblr blog with Dropbox links, then invested in a custom site after demand emerged. Scope to one useful job and test it with your audience.
- **Poor product integration** — A tool with no natural path to your product earns traffic but not pipeline. The best cases surface the product's value (an analyzer can demonstrate the problem your paid product solves).
- **Maintenance / security debt** — Tools that scrape, call APIs, or take user input rot and become attack surfaces. Budget for upkeep before you build.
- **Vanity metrics** — Visitors and usage feel good but don't pay. Track leads, qualification rate, and trial/signup conversion — measured in your own funnel.

## Output

- **Deliverable.** A free tool spec: the candidates scored on the evaluation scorecard, one recommended tool specified to the minimum scope, its lead capture, SEO and cost. It follows `references/free-tool-spec-template.md`, every section in order and within its word range. Tool types follow `references/tool-types.md`; sourced cases and the evidence rules for numerical claims follow `references/tool-benchmarks.md`. Match the specificity of `references/example-tickmark.md`, not its lengths, candidates or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Free tool spec: <tool> <YYYY-MM-DD>", skill_used: "artemis:free-tools", tags: ["artemis", "free-tools", "<audience slug>"])`. A same-day rerun for the same audience uses `update_artifact`. Each build step with an owner becomes a `create_task`.
- **Score.** Against the `free-tool-spec` rubric, routed by conventions section 6. The scorecard in the spec is the method's own and is separate from the rubric: the scorecard judges the idea, the rubric judges the spec.
- **Ends with.** One `yes_no` decision: "Build <tool> as specified?", with the rubric score, the scorecard total, the biggest reason and the search or research evidence. When two candidates land within two scorecard points of each other, one `pick_one` decision between them instead, with the options named.

## Related Skills

- **lead-magnets**: For downloadable content lead magnets (ebooks, checklists, templates)
- **cro**: For optimizing the tool's landing page
- **seo-audit**: For SEO-optimizing the tool
- **link-building**: For promoting the tool to sites that link to resources like it
- **analytics**: For measuring tool usage
- **emails**: For nurturing leads from the tool
