# Method detail

Loaded when a step in `SKILL.md` needs the working rules.

## Slide order from the switch

`switchingDynamics` holds three things: what the buyer leaves, what the switch costs them, and what makes them move anyway. The deck outline follows that order.

| Slide role | The buyer's question | Source |
|---|---|---|
| Situation | Do they understand my setup? | `coreProblem`, `customerLanguage`, research quotes |
| Cost of staying | What does this cost me each week? | research entries with a number; `proofPoints` |
| What changes | What is different after the switch? | `positioningStatement`, `keyDifferentiators` |
| How it works | Can my team run this? | product facts in context; demo path |
| Proof | Has anyone like me done this? | `proofPoints` marked usable in sales |
| Cost of switching | What do I have to redo? | `switchingDynamics` (what the switch costs) |
| Risks and objections | What goes wrong? | `objections` |
| Start | What happens on Monday? | the trial or pilot path |

Eight to twelve slides. When the context has no entry for a role, the slide is dropped and the gap is listed in Open decisions; the outline does not fill the slot with a feature slide.

## The objection entry

Five fields, in this order.

1. **The buyer's words.** Quoted from `customerLanguage` or a research quote, with its source. Paraphrase only when no quote exists, and say so.
2. **What is behind it.** One of: risk to the buyer personally, cost to switch, doubt about the product, a gap in what they know, a real mismatch. The answer differs for each.
3. **The answer in three beats.** Acknowledge in one sentence. Give evidence the buyer can check in under a minute. Ask a question that moves the deal: "Which of those three integrations would you need on day one?"
4. **The proof point it uses.** The `proofPoints` entry, by its claim.
5. **When to stop.** If the objection comes from an anti-persona, the entry says to stop and names the cleaner fit. A real mismatch is not argued.

An objection with fewer than two research entries and no `objections` entry is not written. It goes to Open decisions with the question that would produce the evidence.

## Demo script rules

- The script starts at the audience's first-value moment and works backward. Whatever the buyer does not need to see before that moment is cut.
- Each step has four fields: on screen, the rep says, the rep asks, minutes. Total minutes at or under the length the person gave; when none was given, 25 minutes.
- One scenario in the buyer's data shape (their language for the objects, not the product's sample data).
- A failure path for each step that can break in a live environment: what to say, what to switch to.
- A close that names the next step and who owns it.
- Steps that depend on product behaviour not in Quiver context are asked of the person before drafting. The script never describes a screen nobody has confirmed exists.

## One-pager tests

Three tests, applied before saving:

1. Remove the logo and the company name: does the problem sentence still describe the buyer's week?
2. Each of the three reasons has a proof line with a source.
3. A reader who missed the call can name the next step and who to contact.

## Worked example, one objection

Objection: "We can't send production traces to a third party."

- Buyer's words: "legal won't let traces leave our VPC" (research entry R-41, call with a platform lead).
- Behind it: risk to the buyer personally. They carry the compliance question.
- Answer: "That is the right constraint to check first. The collector runs inside your VPC and only sends aggregates, and the data-flow diagram is on the trust page. Which environments would legal need it scoped to?"
- Proof point used: "Collector runs in the customer's VPC; only aggregates leave" (proofPoints, usable in sales).
- Stop: if the buyer needs fully air-gapped operation, the product does not fit; say so and end the thread.
