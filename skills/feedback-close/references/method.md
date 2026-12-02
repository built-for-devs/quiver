# Method detail

Loaded by `feedback-close` when a step needs the shipped test, the reply anatomy or the channel rules.

## Shipped test

All four must hold.

| Check | Source | Pass when |
|---|---|---|
| Ticket status | `tracker` get status | Done (or the tracker's equivalent) |
| Change merged | `repo` read | A merged change references the ticket or the record |
| In a release | `repo` read | A tag or release contains the merge commit |
| Matches the problem | Record versus the change | The change addresses the Problem field and at least one acceptance outcome |

Outcomes:

| Outcome | Record `product_note` | Reply |
|---|---|---|
| Shipped | `status: routed`; `status: closed` after the reply posts | Drafted |
| Partial | `status: routed`, the part named in the artifact | Drafted only for the part that shipped, labelled partial |
| Merged, awaiting release | unchanged | None |
| Declined | `status: routed`; `status: closed` after the reply posts | Drafted with the owner's reason |
| Duplicate | `ticket` set to the canonical issue URL | Reply under the canonical issue |
| Open | unchanged | None |

The outcome, release and dates are written to the close-out artifact, never to the record: `update_research_entry` takes `product_note` only, because `raw_notes` would replace the record body.

## Reply anatomy

1. Address what the developer said, not a template: one clause that repeats their problem in their words.
2. What changed, in one sentence, with the release tag and the link.
3. How to get it or try it: a version, a flag, a command. A command must be one that runs as written.
4. If partial: what is not covered.
5. Thanks, in one short sentence. Name the developer only when `credit: ok` and the thread is theirs.
6. An invitation: "If it does not fix it for your setup, reply here and say what you see."

Length: 40 to 90 words. No exclamation marks, no emoji unless `wordsToUse` includes them, no "we're excited". No promises about other work.

Worked reply, public issue thread, `credit: ok`:

> You reported that retries ignore the Retry-After header and hit your service five times in two seconds. Release 3.14.0 (github.example/mosswire/cli/releases/tag/v3.14.0) respects Retry-After on 429 responses. Update with `npm install -g mosswire@3.14.0`. Thanks for the report and the reproduction. If it still retries too fast on your setup, reply here with the response headers you see.

Declined, with the owner's reason:

> You asked for a retry button in the dashboard. We decided not to add one: retries are automatic, and a manual button would hide the cause. The decision is recorded in RUN-455. If your case is one the automatic retries do not cover, describe it here.

## Channel rules

| Channel | Rule |
|---|---|
| Public issue or discussion | Reply in the thread. Name the developer only when they wrote in it and `credit: ok`. One reply per thread |
| Community forum or chat | Reply in the thread or channel they wrote in; never in a general channel |
| Support ticket | Reply through the ticket, not email; mark the ticket with the release in the reply text |
| Email | Reply to the thread the feedback came from, never a new thread; only when the feedback arrived by email |
| Meeting only (no written channel) | No reply is drafted; the owner of the account is listed with the text to say |
| `credit: no` | No reply naming or implying the developer. The record is updated and no reply is drafted |

Every reply is a decision. Replying through a channel with no adapter that can post is handled on a yes by handing the text to the owner (see SKILL.md, "On a yes").

## Batch closing

When one record has several voices in several threads, draft one reply per thread. The text differs: it answers what each developer said. A record with five voices and two threads gets two replies and three "no channel" lines.

## Releases without records

A release that fixes a ticket with no feedback record is not this skill's business. It is `changelog`'s. If the ticket cites a Quiver research entry in its body, use that entry.
