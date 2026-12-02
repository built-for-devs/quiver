# Method detail

Loaded when a step in `SKILL.md` needs the working rules.

## Results rows

Every number in the piece is a row first.

| Metric | Baseline | New value | Period | Measured by | Approved by client |
|---|---|---|---|---|---|

Rules:

- A result with no baseline is a statement, not a result: "runs on 400 jobs" can appear in the snapshot, not in the headline.
- The period is stated: "median over the four weeks after cutover".
- Measured by the client is stronger than measured by us. Say which.
- Attribution words: "after" for sequence, "with" for co-occurrence, "because" only when the client states the cause and a mechanism. Default to "after".
- Percentages come with the base values in the table so a reader can check them.
- Round only as the client rounded.

## The four moves

| Move | Source | The question it answers |
|---|---|---|
| Before | interview, ticket history the client shared | What was the week like? |
| Decision | interview | What did they try, and why this? |
| Approach | interview, client's repo or config if shared | What did they actually do? |
| After | results rows | What changed, measured how? |

A case study with a missing move is held and the person is asked, or a follow-up interview is tasked.

## Structure

1. Headline: the result and the client name, under 14 words.
2. Snapshot table: company, size, stack, product area used, time from start to result.
3. Challenge: 100 to 200 words, the client's words first.
4. Approach: 150 to 300 words, with the technical specifics supplied, a diagram or snippet if the client approved sharing it.
5. Results: the results table and two sentences.
6. Quote: one, approved, with name and role.
7. Advice to a peer: the client's answer to "what would you tell a team in the same spot?"
8. Call to action: the one next step for a reader like the client (docs page, trial).

## Post sets

Three sets, each written for the poster.

| Set | Poster | Voice | Content |
|---|---|---|---|
| Client | the client's account | the client's own | the result and what they learned; credits the workspace once |
| Creators | each creator | first person, from their own quotes | the thing they built and the part that was hard |
| Workspace | the workspace's accounts | `brandVoice` | the result, the client credited by name, a link to the case study |

Each post row: channel, text, link, asset needed, poster, approval status. Link text carries UTM parameters named by the person's convention; when none is stated, `utm_source=<channel>&utm_medium=social&utm_campaign=case-<client slug>`.

Three posts per set at most. A post that restates another with different words is cut.

## Permissions table

| Item | Who approves | Status | Date | Contact |
|---|---|---|---|---|
| Client name and logo | client's comms contact | pending | none | none |
| Result: median CI time | client's engineering lead | approved | 2026-11-24 | Lena Voss |
| Quote 1 | the person quoted | approved | 2026-11-24 | Lena Voss |

Statuses: `approved`, `pending`, `declined`. A `declined` item is removed from every part of the piece and from the post sets.

## Proof point proposal

The `proofPoints` entry has three parts: the claim as the client approved it, the evidence (research entry id), and where it may be used.

> Claim: "Harbourline cut median batch-job failure triage from 52 minutes to 9 minutes over four weeks after adopting Plover traces." Evidence: R-52, results table row 1. Allowed: website, sales, outbound, decks; client name usable.

## Worked example, an attribution fix

Draft: "Plover reduced failures by 80 percent."

Problem: no baseline, no period, no measure of "failures".

Fixed row: metric "median time to identify the failing step", baseline 52 minutes, new value 9 minutes, period four weeks after cutover, measured by Harbourline's on-call log, approved by Lena Voss on 2026-11-24. Sentence: "Median time to find the failing step fell from 52 to 9 minutes in the four weeks after Harbourline moved to Plover traces."
