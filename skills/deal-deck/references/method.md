# Method detail

Loaded when a step in `SKILL.md` needs the working rules.

## The prospect-fact standard

A prospect fact is a statement about the account that the deck relies on. It has a source from this list and nothing else.

| Source | Example | How it is tagged |
|---|---|---|
| CRM record | stage, owner, contacts, deal size field | `crm: <field>` |
| Call or meeting notes | "they run releases weekly" | `call <date>: <who>` |
| The person | "Priya said legal reviews all vendors" | `told by <name>` |
| A page the person gave | their engineering blog post | `page: <url>` |
| Pasted record | when no crm adapter is connected | `pasted by <name>` |

A fact that fits none of these is dropped. Inferring from industry ("logistics companies run on legacy systems") is not a fact.

## The argument paragraph

Written before slides, five sentences, one per job:

1. What they told us (their words).
2. What it costs them (their number or their description; not ours).
3. What changes with the product.
4. The nearest proof.
5. The ask.

If a sentence needs a fact the deck does not have, that sentence is the gap. The gap becomes a task and, if it blocks the argument, an `answer` question to the person.

## Slide selection

Start from the kit's outline. Apply in order:

1. Add "What we heard" as slide 1 when there are call notes or a CRM note with substance (two or more specific statements).
2. Keep slides whose "buyer's question" the prospect asked or the stage requires: first call keeps situation, change, proof, start; evaluation keeps how it works, cost of switching, objections, start; approval keeps proof, risk, start.
3. Move the slide for the prospect's stated objection to just after the slide it follows from.
4. Cut any slide that answers a question nobody asked.
5. Stop at ten slides; the meeting length decides the cap: about one slide per four minutes of a first call, one per three for an evaluation.

## Proof closeness

Rank `proofPoints` by: same stack or workflow, then same size band, then same industry. Check the entry's "where it may be used". An entry restricted to the website does not go in a deck. When the nearest allowed entry is far from the prospect, say so in the proof line: "Nearest: a 40-engineer team; Marlowe has 120."

## Ask

The last slide has: the next step (one sentence), the owner on each side, the date, what the prospect has to provide. No price.

## Worked example, a slide

Slide 3 for a prospect who said releases take a week because staging is shared.

- Title: "Each release gets its own flag set, not a shared staging."
- On the slide: "Marlowe's setup: one staging, two release trains. With Kelpie: a flag environment per train."
- Speaker notes (Sam Ruiz): "Priya said the two trains collide on staging. Ask which train slips more."
- Proof: "Orchard Bank moved from shared staging to per-train environments (proofPoints, name usable in sales)."
- Source tags: `call 2026-11-20: Priya Nair`; `proofPoints: per-train environments`.
