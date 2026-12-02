# Developer Journey Framework

*From DevRel as a Growth Function: full framework reference*

---

## The 7-Stage Developer Journey

Every developer interaction maps to one of these stages. Friction at any stage is revenue that doesn't materialize.

| Stage | What's happening | What DevRel owns |
|-------|-----------------|-----------------|
| **1. Discovery** | Developer first becomes aware of the product | SEO, content reach, conference presence, community visibility |
| **2. First Impression** | Homepage, docs landing, GitHub: do they give you 5 more minutes? | Value prop clarity, messaging, page experience |
| **3. Onboarding Setup** | Evaluation: reading docs, pricing, sandbox exploration | Quickstart quality, pricing transparency, sandbox/free tier |
| **4. First Value** | The moment they get something working (TTV clock stops here) | Tutorial quality, error messages, time-to-first-success |
| **5. Adoption** | Using the product for real work | Docs depth, integration guides, community support |
| **6. Expansion** | Production deployment, scaling, upgrading | Advanced docs, migration paths, upgrade experience |
| **7. Advocacy** | Case study, community contributor, referral source | Ambassador program, recognition, co-creation opportunities |

---

## Time-to-Value (TTV)

**Definition**: The time from first Discovery touchpoint to First Value moment.

**Why it's the most important metric**: TTV is the conversion rate of developer attention into activated users. Every minute you add to this path is a developer you lose. TTV improvements compound: a 30% TTV reduction typically produces more than a 30% lift in activation.

### TTV milestones to track

| Milestone | What it measures |
|-----------|----------------|
| Homepage → Signup | Discovery friction |
| Signup → First API call | Initial setup friction |
| Signup → Quickstart completion | Onboarding quality |
| Signup → First real integration | Adoption readiness |
| Signup → Production deployment | Full adoption path |

**First Value moment**: Define precisely what "working" means for your product. Not "created an account." Not "called the API." The specific moment a developer gets something real out of the product. This is the moment TTV ends. If you haven't defined it, define it before tracking TTV.

---

## Analyzing the Journey Funnel

### Stage conversion benchmarks

| Transition | Healthy range | Warning |
|------------|--------------|---------|
| Discovery → First Impression | 30–40% | Below 25% |
| First Impression → Onboarding Setup | 40–55% | Below 35% |
| Onboarding Setup → First Value | 25–35% | Below 20% |
| First Value → Adoption | 50–65% | Below 40% |
| Adoption → Expansion | 35–50% | Below 25% |
| End-to-end (Discovery → Adoption) | 1.5–3% | Below 1% |

### How to find the biggest leak

1. Map your current conversion at each stage
2. Find the stage with the largest absolute number of drop-offs
3. That stage is your highest-leverage fix: not the worst conversion rate, the biggest drop in volume
4. Distinguish: is this a **DevRel fix** (content, docs, community) or a **product fix** (UX, API design, error messages)?

---

## Severity classification for friction

| Severity | Definition | Priority |
|----------|-----------|---------|
| **High** | Developer cannot make progress: they drop off | Fix this sprint |
| **Medium** | Notable friction: takes longer than it should | Fix next sprint |
| **Low** | Polish: slightly rough but functional | Batch quarterly |

---

## Journey Audit: What to evaluate at each stage

### Discovery
- Can developers find you through organic search for the problems you solve (not just your brand name)?
- Are you present in the communities where your ICP developers spend time?
- Do conference talks, content, and community presence accurately represent what the product does?

### First Impression
- Does the homepage communicate *who this is for* and *what problem it solves* within 10 seconds?
- Is the primary CTA pointing to something developers actually want (try it, quickstart) or something the company wants (request a demo)?
- Does the docs landing page give a clear path to getting something working?

### Onboarding Setup
- Can a developer evaluate the product without talking to sales?
- Is pricing transparent and predictable at developer scale?
- Is there a sandbox, free tier, or trial that requires no commitment?

### First Value
- Is there a single quickstart path to the First Value moment?
- Can a developer complete the quickstart in under 15 minutes?
- Are error messages helpful (tell you what went wrong AND what to do)?
- Is every prerequisite for the quickstart explicit (auth, environment, dependencies)?

### Adoption
- Does the documentation cover the full API surface?
- Are common integration patterns documented with working examples?
- Is there a community channel where developers can get unstuck?
- Is the GitHub repo active, with recent commits and responsive issue triage?

### Expansion
- Is there a clear path from "evaluation" to "production"?
- Are upgrade triggers well-defined (when should a developer upgrade and why)?
- Are there migration guides for common competitive switches?

### Advocacy
- Is there an ambassador or champion program that recognizes and rewards top contributors?
- Do you make it easy for satisfied developers to share their success publicly?
- Are case studies written from the developer's perspective, not the marketing team's?

---

## TTV Intervention Playbook

**If TTV is too high at Signup → First API call:**
- Simplify auth (reduce steps, add pre-built components)
- Check whether the quickstart starts with authentication: if yes, that's the problem
- Add a "zero-config" path that works without any setup

**If TTV is too high at First API call → Quickstart completion:**
- Add prerequisite checklist at the top of the quickstart
- Improve error messages at the most common failure points
- Add a working sample that runs out of the box

**If TTV is too high at Quickstart → First integration:**
- Add integration-specific guides for the top 5 integrations your ICP uses
- Document the "real world" path, not just the happy path
- Add code samples in the languages your ICP developers actually use

**General TTV principles:**
- Every prerequisite that isn't listed in the quickstart adds minutes or days to TTV
- Every error message that doesn't tell the developer what to do next adds TTV
- Every step that requires leaving the docs to do something external adds TTV

---

## Company stage guidance

**Pre-PMF / Seed**: Don't scale content: you don't know who your developers are yet. Find 10 developers who can't live without the product. Instrument TTV. Everything else waits.

**Post-PMF / Series A**: Build the engine. Launch early adopter program. Start the content cadence. Get metrics dashboard running. One or two people doing focused, measurable work beats a team of five doing unfocused work.

**Series B+**: Full team covering all five pillars. Comprehensive metrics and reporting. Competitive intelligence as an ongoing function. Community at scale with ambassador programs. DevRel is a recognized business function with a budget and a seat at the table.

**Enterprise / Public**: Certification tracks. Partner ecosystem. Sophisticated multi-touch attribution. International expansion. Developer conferences that are profit centers, not cost centers.
