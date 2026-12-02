# Method detail

Loaded by `roadmap-comms` when a step needs the status vocabulary, the evidence rule or the draft anatomy.

## Status vocabulary

| Status | Meaning | Evidence needed | Date allowed |
|---|---|---|---|
| Shipped | In a tagged release available to developers | Release tag and change link, verified by `feedback-close` | The release date |
| In progress | The team is building it | The owner's public mark | Only if the owner supplied one |
| Planned | The team has decided to build it | The owner's public mark | Only if the owner supplied one |
| Exploring | The team is investigating the problem; no decision | The owner's public mark | None |
| Not planned | A request the team decided against | The owner's public mark and a reason | None |

A date, quarter or month appears only when the owner wrote it for the public page. It is used verbatim. If the previous update carried a date and the item's status is unchanged, it is not reused without the owner's confirmation.

Promise verbs and vague timing words are not used unless the owner wrote them. Descriptions are written in the present tense about what the item is: "Retry-After support for webhooks" under Planned, not "We will add Retry-After support".

## Evidence rule

| Claim in the update | Evidence |
|---|---|
| "Shipped: X" | Release tag, change link and date from the `feedback-close` artifact, and a record id whose `product_note` reads `status: closed` |
| "Asked for by N developers" | N = distinct voices across the records with that problem slug in `product_note` |
| A developer's words | A public thread where `credit: ok`, linked |
| "In progress" or "Planned" | The owner's public mark, recorded in the evidence artifact with the owner's name and date |
| "Not planned" | The owner's public mark and a reason from the tracker or the owner |

Every row in the evidence artifact has one of these. A row with none is held back.

## Choosing featured items

Rank shipped items by distinct voices, then severity (blocks first). Take up to five. A featured item has two or more voices or a public thread. Skip an item when:

- its release does not contain the whole fix (list it as partial in the page, not featured);
- developers have not been told through `feedback-close`;
- it concerns security and no approved wording exists;
- it would require naming a developer who has not given credit.

## Post anatomy

1. Headline: states what shipped in plain words ("Seven fixes from your feedback in November"), not a slogan.
2. Opening: two sentences, how many items shipped from how many developers' feedback, and where to see the full list.
3. One block per featured item:
   - **You asked.** The problem in the developers' words, or a count and the problem.
   - **What shipped.** One or two sentences, the release tag and link.
   - **Try it.** A command, a setting or a link that works as written.
   - **Credit.** Thanks to named developers with `credit: ok`.
4. Short list of the other shipped items with one line and a link each.
5. Closing: where to tell the team what is missing, with the public thread or form link. No promise about what follows.

## Page anatomy

A table per status, in this order: Shipped, In progress, Planned, Exploring, Not planned. Columns: Item (a problem or capability in plain words), What it is (one sentence), Asked by (a count, or blank), Link (release, thread or issue). Above the tables, one line stating the date range and the date the page was last confirmed by the owner.

## Worked example

Period 28 Oct to 27 Nov. Shipped records: 7. Four had verified releases and posted replies. Two had no reply; one was a security fix with no approved wording. Result: three featured items (RE-210: 6 voices; RE-233: 4; RE-251: 2 with a public thread), one partial item in the page list, three held back with reasons. Planned items: the owner marked two as public with statuses In progress and Planned, with no dates; one marked Exploring. One declined request marked Not planned with the owner's reason. The post says "Four of the changes below came from 12 developers' feedback" only if the distinct voices across those four records sum to 12 after removing duplicates; otherwise the sentence states the lower count the records support.
