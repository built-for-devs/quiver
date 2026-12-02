# Method detail

## Seat mix

| Seat | Why it exists | Source |
|---|---|---|
| Production user, small team | Shows what the product costs in attention | crm, research |
| Production user, large team | Shows what breaks at scale and in review | crm, research |
| Evaluator who stayed | Shows what tipped the decision | win-loss research, quotes |
| Evaluator who left or chose a competitor | Shows what the team cannot see from inside | win-loss research |
| Adjacent maintainer or integrator | Shows how the product fits the ecosystem | repo, community |
| Skeptic | Says what the room would not | research, quotes |

A board of six needs at least one seat from each of the first four rows. Seats not filled stay empty and are listed as candidates sought. Fill-in names are never invented.

## Conflict check

For every candidate, record yes, no or unknown, with the source:

1. Works for a competitor.
2. Invested in the company or a competitor.
3. Sells to or buys from the company.
4. Employee, contractor or paid advisor of the company.
5. Employer restricts outside advisory roles, gifts or confidentiality terms.

Any yes or unknown goes to Open decisions with a recommendation. The skill does not decide conflicts.

## Charter wording

Each line is stated only when the team has stated it.

- Term: the length and how a seat renews.
- Commitment: meetings, pre-read time, async channel.
- Members get: what the team offers, as stated.
- Members do not get: a veto, a guarantee that advice is followed, access to confidential unreleased plans beyond what the meeting shows.
- Confidentiality: what is shared in the room stays in the room, and what the team may repeat publicly with consent.
- Leaving: either side may end the seat with a note.

## Meeting agenda formula

| Slot | Minutes | Content |
|---|---|---|
| Open | 5 | Who is here, what changed since the last meeting based on the follow-up log |
| Decision 1 | 25 to 35 | One question, the material shown for 5 minutes, then members speak in turn |
| Decision 2 | 25 to 35 | Same |
| Close | 5 | What the team heard, what it will do, when members hear back |

A meeting with more than two decisions is split. The lead of each slot is a named team member, not "product".

Pre-read: one page of context per decision and the exact question. No slides of features.

## Note to position

For each decision and each member, from the notes:

1. Position: the answer in the member's words, under 25 words.
2. Reason: why, if said.
3. Conditions: what would change the answer.
4. Strength: strong, mild or none, from the words used.

Roll up per decision: the majority position, the dissent with names, and the one thing nobody addressed. Then the team's response: do, do not, or test, each with an owner and a date.

Worked example. Decision: "Should the free tier cap at 3 projects or 10?" Members: A says "10, I run 6 side projects" (strong); B says "3 is fine if the cap is clear" (mild); C says nothing. Roll-up: two positions, one silent; majority is 10 with a stated reason; dissent B conditional on clarity; unaddressed: what happens to existing accounts. Response: test 10 with new signups, owner Ravi Anand, readout in the follow-up log.

## Decision payload for the pre-read

```json
{
  "type": "yes_no",
  "question": "Send the pre-read to the 7 advisory board members as drafted?",
  "summary": "Two pages covering the free-tier cap and the self-hosting license question, with the exact questions. Payload: send_to_list to aud_advisory_board (7 members) from Ravi Anand, subject and body as shown in the action.",
  "artifact_id": "art_456",
  "evidence_url": "https://example.com/board-notes",
  "recommend": "yes",
  "reason": "Both questions are ones the team has not decided.",
  "score": "26/30",
  "action": {
    "skill": "decisions",
    "params": {
      "mode": "adapter",
      "adapter": "email",
      "operation": "send_to_list",
      "payload": {
        "audience_id": "aud_advisory_board",
        "from": "Ravi Anand <ravi@example.com>",
        "subject": "Pre-read for Thursday: the free-tier cap and the self-hosting license",
        "body_html": "<p>Two questions for Thursday, with what we know so far.</p>",
        "body_text": "Two questions for Thursday, with what we know so far."
      }
    }
  }
}
```
