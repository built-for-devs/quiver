# Method detail

## Mode scores

Every criterion is scored 0 to 5. A mode's score is the average of its four criteria, to one decimal. A recommendation needs 3.5 or more.

| Mode | Criteria |
|---|---|
| Attend | **A** audience match; **F** conversation format (small rooms, workshops, hallway time score high; single-track keynote halls score low); **C** cost fit against the budget; **K** capacity (a named person can go without moving a launch) |
| Speak | **A** audience match; **T** topic fit (the CFP theme matches a messaging pillar and the team has a story backed by a proof point); **Y** content yield (recording, slides and a write-up the team can reuse, stated by the organizer); **C** cost fit |
| Sponsor | **A** audience match; **D** deliverables (talk slot, attendee list, booth, named placement, each stated in the tier); **P** cost per matching attendee against the budget; **S** peer presence (who sponsored in earlier years, as the organizer lists them) |

### Scoring A, audience match

- 5 = organizer states an attendee mix that is mostly the audience, and a research entry or competitor intel confirms the audience goes to it
- 4 = stated mix is mostly the audience, one internal source
- 3 = stated mix is half the audience, or an internal source confirms with no stated mix
- 2 = the audience is a minority of the stated mix
- 1 = only the topic suggests a match
- 0 = no evidence

### Scoring T, topic fit

- Capped at 2 when the team has no proof point to build a talk on.
- 5 when the CFP theme names a pillar and a proof point gives a measured result the speaker can show.

## Cost per matching attendee

```
matching attendees = stated attendance * stated share of attendees who match the audience
total cost         = fees + travel + lodging + staff days * day rate + materials
cost per matching  = total cost / matching attendees
```

Worked example. Organizer states 1,100 attendees and says 60 percent are mobile engineers. Silver tier 6,500 USD, travel and booth materials estimated 2,400 USD, no day rate given.

```
matching attendees = 1100 * 0.60 = 660
total cost         = 6500 + 2400 = 8900 USD (plus 4 staff days)
cost per matching  = 8900 / 660 = 13.48 USD
```

Say "organizer states" beside the 1,100 and the 60 percent. When the mix is not stated, report cost per attendee and label it as such; never present it as cost per matching attendee.

## Fact sheet fields

| Field | Accept as a source |
|---|---|
| dates, location, ticket price, CFP close, sponsor tiers | the organizer's page or pasted text |
| attendance, attendee mix | the organizer only, labeled "organizer states" |
| past speakers and sponsors | the organizer's archive pages |
| competitors present | competitor intel in Quiver |
| audience goes to this event | a research entry or quote in Quiver |

## Tie and conflict rules

- Two modes within 0.2 of each other and both at or above 3.5: take the cheaper one.
- A prior `event-roi` verdict of "change mode" or "skip" outweighs a new score and is quoted in the row.
- A date inside a campaign window from `list_campaigns` is flagged, not removed.
