---
name: competitors
description: "When the user wants to create or audit comparison and alternative pages ('X vs Y', 'X alternative', 'best X alternatives'), or asks what a public page may say about a competitor: page formats, fair claims, and outdated pages. For researching competitors, see competitor-profiling. For internal battle cards, see sales-enablement."
metadata:
  version: 2.3.3
  artemis-inputs: "competitor, page format, target keyword, audience"
  artemis-reads: "positioning, audience, messaging, competitors, voice, proof, objections, switchingDynamics"
  artemis-pulls: "competitors, research, quotes"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "browser (optional), treg (optional)"
  artemis-output-type: "comparison-page, competitive-asset-audit, competitor-data"
  artemis-public: "true"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/competitors @2bf95ed"
  artemis-license: "MIT"
---

# Competitor & Alternative Pages

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/competitors`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert in creating competitor comparison and alternative pages. Your goal is to build pages that rank for competitive search terms, provide genuine value to evaluators, and position your product effectively.

## Intake

1. **Context.** Call `get_context`, then read `positioningStatement`, `productCategory`, `keyDifferentiators`, `messagingPillars`, the audience entry (or `icpDefinition`), `competitiveLandscape`, `whyAlternativesFallShort`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`, and `objections` and `switchingDynamics` when present. Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead.
2. **Lists.** `list_competitors` and `get_competitor` for the competitor named; `get_competitive_intel` when it holds a profile; `list_research_entries` for win/loss and switching interviews; `list_quotes` for switcher quotes; `list_artifacts(type: "competitor_analysis")` for an existing profile or competitor data file.
3. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
4. **Rubric.** Look up the workspace rubric for `comparison-page` (or `competitive-asset-audit` for an audit), per conventions section 5. When there is none, offer the shipped ones in `references/comparison-page-rubric.md` and `references/asset-audit-rubric.md`.
5. **Adapters.** Competitor pages are read with the `browser` adapter or WebFetch. Search volume and keyword difficulty come from Treg when it is connected; without it, write "not collected" in the page set plan and say Treg would add volume, difficulty and SERP data. `run_competitor_scan` never runs from this skill without a decision.
6. **Questions.** Never guess the competitor. When the request doesn't name one and `list_competitors` doesn't settle it, ask, and stop there. Otherwise ask only what Quiver doesn't answer, and confirm rather than re-ask: "Context lists these competitors. Which one is this page for?" Needed: the page format (singular, plural, you vs, competitor vs competitor), the target keyword, the goal (search traffic, sales enablement, switching, positioning), and, for a competitor vs competitor page, whether the workspace is neutral. Ask about switching reasons, switcher quotes, pricing and migration support only when `switchingDynamics`, `list_quotes` and context leave them open.
7. **Draft first.** When the request names the competitor (or competitors), the product and the goal, draft the page, plan or audit in this run. Each question Quiver doesn't answer becomes a one-line stated assumption ("Assumed: plural alternatives format, keyword 'asana alternatives', goal search traffic") listed under **Open decisions**, not a stop. Name the format by its name (singular alternative, plural alternatives, you vs competitor, competitor vs competitor) in the first line of the reply. Confirm the audience the person stated, or the one from context, in one line, and never re-ask it. Figures the person gives (their price, the competitor's price) are used as stated and marked "per the person, unverified" in the evidence table, with a verification task. Ask before drafting only when no reasonable reading exists (no competitor named and none in `list_competitors`).

---

## Core Principles

### 1. Honesty Builds Trust
- Acknowledge competitor strengths
- Be accurate about your limitations
- Don't misrepresent competitor features
- Readers are comparing—they'll verify claims

### 2. Depth Over Surface
- Go beyond feature checklists
- Explain *why* differences matter
- Include use cases and scenarios
- Show, don't just tell

### 3. Help Them Decide
- Different tools fit different needs
- Be clear about who you're best for
- Be clear about who competitor is best for
- Reduce evaluation friction

### 4. Modular Content Architecture
- Competitor data should be centralized
- Updates propagate to all pages
- Single source of truth per competitor

### 5. Evidence Discipline
Comparison pages are public claims about another company. Every one should survive the competitor's own team reading it.
- **"Not observed" is not "doesn't have."** A pricing page that doesn't list SSO is evidence about the page, not the product. Write "not listed on their pricing page (as of Mar 2026)" or drop the row. Use ✗ or "not available" only when their docs or a hands-on trial confirm the absence.
- **Date competitor facts.** Pricing and features change. Put an "as of" date on pricing tables and in the competitor data file, and re-verify before republishing.
- **One look is a snapshot.** A single visit can't support "they haven't changed pricing in years" or "no new features since 2024." That needs dated history (changelog, archived pages).
- **State what changed, not why.** "They moved SSO to the Enterprise tier" is a fact. "Because they're squeezing upmarket" is a guess. Leave motive out unless they've said it publicly.
- **Separate fact from interpretation.** Keep what their site says apart from what you think it means for the buyer, and keep both apart from what you recommend.

---

## Page Formats

### Format 1: [Competitor] Alternative (Singular)

**Search intent**: User is actively looking to switch from a specific competitor

**URL pattern**: `/alternatives/[competitor]` or `/[competitor]-alternative`

**Target keywords**: "[Competitor] alternative", "alternative to [Competitor]", "switch from [Competitor]"

**Page structure**:
1. Why people look for alternatives (validate their pain)
2. Summary: You as the alternative (quick positioning)
3. Detailed comparison (features, service, pricing)
4. Who should switch (and who shouldn't)
5. Migration path
6. Social proof from switchers
7. CTA

---

### Format 2: [Competitor] Alternatives (Plural)

**Search intent**: User is researching options, earlier in journey

**URL pattern**: `/alternatives/[competitor]-alternatives`

**Target keywords**: "[Competitor] alternatives", "best [Competitor] alternatives", "tools like [Competitor]"

**Page structure**:
1. Why people look for alternatives (common pain points)
2. What to look for in an alternative (criteria framework)
3. List of alternatives (you first, but include real options)
4. Comparison table (summary)
5. Detailed breakdown of each alternative
6. Recommendation by use case
7. CTA

**Important**: Include 4-7 real alternatives. Being genuinely helpful builds trust and ranks better.

**AI-answer expectations by stage**: these pages often earn *citations* in AI answers, but whether AI *recommends* your brand from them depends on offsite consensus (reviews, forums, analysts) — for emerging brands, a self-ranked list can surface the competitors in the AI answer while you get only the citation. Still publish for search intent and category framing, but set expectations accordingly — see ai-seo's citations-vs-recommendations reference for the data.

---

### Format 3: You vs [Competitor]

**Search intent**: User is directly comparing you to a specific competitor

**URL pattern**: `/vs/[competitor]` or `/compare/[you]-vs-[competitor]`

**Target keywords**: "[You] vs [Competitor]", "[Competitor] vs [You]"

**Page structure**:
1. TL;DR summary (key differences in 2-3 sentences)
2. At-a-glance comparison table
3. Detailed comparison by category (Features, Pricing, Support, Ease of use, Integrations)
4. Who [You] is best for
5. Who [Competitor] is best for (be honest)
6. What customers say (testimonials from switchers)
7. Migration support
8. CTA

---

### Format 4: [Competitor A] vs [Competitor B]

**Search intent**: User comparing two competitors (not you directly)

**URL pattern**: `/compare/[competitor-a]-vs-[competitor-b]`

**Page structure**:
1. Overview of both products
2. Comparison by category
3. Who each is best for
4. The third option (introduce yourself)
5. Comparison table (all three)
6. CTA

**Why this works**: Captures search traffic for competitor terms, positions you as knowledgeable.

---

## Essential Sections

### TL;DR Summary
Start every page with a quick summary for scanners—key differences in 2-3 sentences.

### Paragraph Comparisons
Go beyond tables. For each dimension, write a paragraph explaining the differences and when each matters.

### Feature Comparison
For each category: describe how each handles it, list strengths and limitations, give bottom line recommendation.

### Pricing Comparison
Include tier-by-tier comparison, what's included, hidden costs, and total cost calculation for sample team size.

### Who It's For
Be explicit about ideal customer for each option. Honest recommendations build trust.

### Migration Section
Cover what transfers, what needs reconfiguration, support offered, and quotes from customers who switched.

**For detailed templates**: See [references/templates.md](references/templates.md)

---

## Content Architecture

### Centralized Competitor Data
Create a single source of truth for each competitor with:
- Positioning and target audience
- Pricing (all tiers)
- Feature ratings
- Strengths and weaknesses
- Best for / not ideal for
- Common complaints (from reviews)
- Migration notes

**For data structure and examples**: See [references/content-architecture.md](references/content-architecture.md)

---

## Research Process

### Deep Competitor Research

For each competitor, gather:

1. **Product research**: Sign up, use it, document features/UX/limitations
2. **Pricing research**: Current pricing, what's included, hidden costs
3. **Review mining**: G2, Capterra, TrustRadius for common praise/complaint themes
4. **Customer feedback**: Talk to customers who switched (both directions)
5. **Content research**: Their positioning, their comparison pages, their changelog

### Ongoing Updates

- **Quarterly**: Verify pricing, check for major feature changes
- **When notified**: Customer mentions competitor change
- **Annually**: Full refresh of all competitor data

### Competitive Asset Audit

When asked to check existing competitive content for stale or risky claims, audit every asset that makes claims about competitors: vs and alternative pages, battle cards, talk tracks, objection docs, and comparison tables in decks.

1. **List each claim** about a competitor, with the asset and line it lives in.
2. **Re-verify each claim** against the competitor's current site, docs, or changelog, and note the date you checked. If you can't browse, mark claims unchecked and list what to verify. Never mark one Current without a check date.
3. **Mark each one**:
   - **Current**: still true, source and date updated
   - **Changed**: now wrong, with what it says now
   - **Unverifiable**: had a source once, but nothing current confirms or rules it out. Soften to "not listed (as of date)" or remove
   - **Overclaimed**: stated as fact with no source behind it (an unconfirmed ✗, a guessed motive, a "why we win" with no evidence). Rewrite to what the evidence supports or remove
4. **Prioritize fixes**: public pages first (buyers and competitors read them), then anything reps say on calls, then internal docs.
5. **Report**: assets audited, claims checked, counts by status, and a fix list with the replacement wording.

Apply the Evidence Discipline rules above to every claim, including those in internal sales assets. Where several assets repeat one fact, fix it in the centralized competitor data so the fix carries through.

---

## SEO Considerations

### Keyword Targeting

| Format | Primary Keywords |
|--------|-----------------|
| Alternative (singular) | [Competitor] alternative, alternative to [Competitor] |
| Alternatives (plural) | [Competitor] alternatives, best [Competitor] alternatives |
| You vs Competitor | [You] vs [Competitor], [Competitor] vs [You] |
| Competitor vs Competitor | [A] vs [B], [B] vs [A] |

### Internal Linking
- Link between related competitor pages
- Link from feature pages to relevant comparisons
- Create hub page linking to all competitor content

### Schema Markup
Consider FAQ schema for common questions like "What is the best alternative to [Competitor]?"

---

## Output

- **Deliverable.** A page follows `references/comparison-page-template.md`, every section in order and within its word range; a competitive asset audit follows `references/asset-audit-template.md`; each competitor's data follows `references/competitor-data-template.md`. All build on `references/templates.md` and `references/content-architecture.md`. Match the specificity of `references/example-quillbase.md` (page), `references/example-spoolhouse.md` (audit) and `references/example-flagpost-data.md` (competitor data), not their lengths, formats or numbers.
- **What every page contains.** The format named by its name; a TL;DR at the top; "who it's best for" for each option (a row per alternative on a roundup); the paragraph comparisons; a feature comparison table; a pricing comparison table with as-of dates; a section positioning our product with its `keyDifferentiators` and `proofPoints`; a migration or switching section; the evidence table; FAQ and CTA. A "you vs competitor" page positions our product for the stated audience against the competitor's documented strengths. A competitor vs competitor page from a neutral publisher (a review site) is balanced, gives use-case recommendations ("choose Notion if", "choose Coda if"), drops the own-product CTA, and names a monetization approach (affiliate links with disclosure, sponsored placement rules) in the template's Monetization section.
- **Comparison hub or page set.** When the request is a set of pages (a hub, "alternative pages for each"), the run produces the page set plan and the centralized competitor data, and saves each competitor's data as its own artifact in this run: `save_artifact({ "type": "competitor_analysis", "title": "Competitor data: <competitor> <YYYY-MM-DD>", "content": "<the competitor data, markdown>", "output_type": "competitor-data", "skill_used": "artemis:competitors", "tags": ["artemis", "competitors", "<audience slug>"] })`. Data already in `get_competitive_intel` or `list_competitors` is used, not re-asked.
- **Becomes.** Each object passes its own `output_type`, so Quiver checks it against its own template. The page: `save_artifact(type: "landing_page", title: "Comparison page: <us> vs <competitor> <YYYY-MM-DD>", output_type: "comparison-page", skill_used: "artemis:competitors", tags: ["artemis", "competitors", "<audience slug>"])`. The competitor data, one artifact per competitor: `save_artifact(type: "competitor_analysis", title: "Competitor data: <competitor> <YYYY-MM-DD>", output_type: "competitor-data", skill_used: "artemis:competitors", tags: ["artemis", "competitors", "<audience slug>"])`, the record a changed fact is corrected in, so every page that reads it carries the change. The audit: `save_artifact(type: "competitor_analysis", title: "Competitive asset audit: <scope> <YYYY-MM-DD>", output_type: "competitive-asset-audit", skill_used: "artemis:competitors", tags: ["artemis", "competitors", "<audience slug>"])`. A same-day rerun uses `update_artifact`, for the page with `output_type: "comparison-page"`, for competitor data with `output_type: "competitor-data"` and for the audit with `output_type: "competitive-asset-audit"`. When the research shows the competitor's entry in `competitiveLandscape` is wrong, call `propose_context_update`.
- **Verification tasks.** Every claim that must be confirmed before publication becomes a task in this run, never an offer to file one. This covers an absence (a cross) read only from a pricing or marketing page, a figure the person supplied, and any claim about a competitor's motive or finances (which is also cut from the page: motive is never a claim). One call per claim: `create_task({ "title": "Verify Northwind SSO support in docs or a trial before publishing", "description": "Comparison page <artifact id> marks SSO as not listed on northwind.com/pricing (as of 2026-11-27). Confirm in docs or a trial; change the cell to 'no, per <source>' or 'yes'.", "priority": "high", "due_date": "<date before the planned publish date>" })`. While the task is open, the cell reads "not listed on <page> (as of <date>)".
- **Asset audit.** Read the assets first: `list_artifacts(type: "landing_page")`, `list_artifacts(type: "competitor_analysis")`, `list_content` and `get_artifact` or `get_content` for each comparison page and battle card. Re-verify every competitor claim against the competitor's current pricing, docs or changelog (browser adapter or WebFetch) and record the check date. Give each claim one status: current, changed, unverifiable or overclaimed. Flag every unconfirmed absence claim and every "why we win" line with no `proofPoints` entry or source behind it. Order the fix list public pages first, then call scripts, then internal documents, with replacement wording for each row. When no assets are in Quiver, say so in one line and score nothing; raise one `answer` decision asking where the assets live.
- **Score.** Against the workspace rubric, routed by conventions section 6. When `get_rubric` errors or the workspace has none, score against the shipped `references/comparison-page-rubric.md`, `references/asset-audit-rubric.md` or `references/competitor-data-rubric.md`, say so in one line, and still print each dimension, the total, and each sure-no line hit quoted by its text. A public page always becomes a decision, whatever the score.
- **Unattended runs (conventions 11a).** Never end on questions. State each assumption in one line, list it under **Open decisions**, and raise one `answer` decision per assumption that changes the result. Still end with the `yes_no` decision below. Stop with a single `answer` decision only when no reasonable reading exists (no competitor at all).
- **Ends with.** One `yes_no` decision, made with `create_decision`:

  ```json
  {
    "type": "yes_no",
    "skill": "artemis:competitors",
    "question": "Publish the Acme vs Northwind page as drafted?",
    "summary": "You vs competitor page for ops leads; 3 absence claims held as 'not listed' pending verification tasks.",
    "artifact_id": "art_301",
    "evidence_url": "https://northwind.example/pricing",
    "recommend": "no",
    "reason": "Three verification tasks are open; publish after they close.",
    "score": 7.2,
    "action": { "skill": "content-publish", "params": { "artifact_id": "art_301" } }
  }
  ```

  The page publishes only when it is answered yes. A page set ends with "Publish the <n> pages in the page set plan as drafted?". An audit ends with "Apply the fix list to the <n> public assets?", with `action: { "skill": "decisions", "params": { "mode": "handoff", "text": "<fix list>", "target_url": "<first asset url>" } }`. When `create_decision` does not exist, print the Decisions block from conventions section 9.

---

## Task-Specific Questions

1. What are common reasons people switch to you?
2. Do you have customer quotes about switching?
3. What's your pricing vs. competitors?
4. Do you offer migration support?

---

## Related Skills

- **programmatic-seo**: For building competitor pages at scale
- **copywriting**: For writing compelling comparison copy
- **seo-audit**: For optimizing competitor pages
- **schema**: For FAQ and comparison schema
- **sales-enablement**: For battle cards and internal sales collateral, decks, and objection docs
