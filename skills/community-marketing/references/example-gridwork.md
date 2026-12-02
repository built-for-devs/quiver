# Example: Community plan for Gridwork

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Gridwork is an invented company: a remote build cache for monorepos, used by build and platform engineers.

## Title block

# Community plan: Gridwork Build Guild

Audience: build-engineers · 2026-11-27 · Owner: Teodora Valk · Stage: pre-launch · Quiver: artifact link

## 1. Identity and goal

Members are engineers who own the build and take pride in making it fast for everyone else.

| Question | Answer | Source |
|---|---|---|
| Identity | "the person who gets the build under ten minutes" | quotes, interview 4 |
| Primary goal | Product feedback and word-of-mouth | the person |
| What members get | Peers who run monorepos of the same size; early looks at cache internals | research entry "Build engineer interviews" |
| Ideal member | Build or platform engineer, monorepo over 500 packages | `audiences.build-engineers` |

## 2. Model and platform

Product-development model, starting founder-led while the guild is under 100 members.

| Option | Fits because | Watch out for | Decision |
|---|---|---|---|
| Discord | real-time debugging help | hard to search | chosen |
| Slack | familiar to engineers | free tier drops history | skipped: members would lose build debugging threads after 90 days |
| Discourse forum | searchable, indexed | slower to start | skipped: the first 100 members need fast replies |

## 3. Channel architecture

| Channel | Purpose | Who posts | Posting guideline | Staff reply target |
|---|---|---|---|---|
| #start-here | rules and welcome | staff | read only | none |
| #build-times | share before and after timings | members | include repo size | 24 hours |
| #cache-help | questions on setup | members | paste the config | 4 hours |
| #product-feedback | requests and bugs | members | one request per thread | 24 hours |

## 4. Culture and guidelines

The guild is for people who like to measure. Post numbers, show your config, say what did not work. Rules: no vendor pitches, no unanswered "same here" replies. Aim for: every question gets a reply with a next step.

## 5. New member journey

| Step | When | Where | Message or action | Owner |
|---|---|---|---|---|
| Pinned welcome | on join | #start-here | what the guild is for | Teodora Valk |
| Intro prompt | on join | #start-here | "repo size and current build time?" | bot |
| Personal message | day 1 | direct message | draft in `brandVoice`, sent via its own decision | Teodora Valk |
| First prompt | day 3 | #build-times | invite a before and after number | Teodora Valk |

## 6. Ritual calendar

| Ritual | Cadence | Format | Owner | Measure |
|---|---|---|---|---|
| Build times thread | weekly | thread | Teodora Valk | posts per week |
| Cache internals call | monthly | 40-minute call | Rafael Ito (engineer) | attendees |

## 7. Ambassador and advocate brief

Not in scope: the guild has no members yet. Revisit after 100 members, with candidates drawn from the top five helpers in #cache-help.

## 8. Plan by week

| Weeks | Playbook | Actions | Done when |
|---|---|---|---|
| 1 to 2 | Launching from zero | direct message 40 beta testers; write guidelines | 25 accepted invitations |
| 3 | Launching from zero | seed 8 posts across #build-times and #cache-help | each channel has 3 posts |
| 4 to 8 | Launching from zero | reply to every post; weekly thread | 50 members, 15 posting weekly |

## 9. Health measures

| Measure | Target | Warning level | Source |
|---|---|---|---|
| DAU to MAU | above 20% | below 10% | Discord export |
| New member post rate in 7 days | set after four weeks of data | | Discord export |
| Thread reply rate | set after four weeks of data | | Discord export |
| Lurker ratio | set after four weeks of data | | Discord export |
| Posts not written by staff | above 60% | below 40% | Discord export |
| Questions unanswered over 24 hours | 0 | 3 | Discord export |

## 10. Owner time

| Activity | Hours per week | Owner |
|---|---|---|
| Replies and welcomes | 4 | Teodora Valk |
| Rituals | 1 | Teodora Valk |
| Feedback to product | 1 | Rafael Ito |

Total 6 of 6. Drop the monthly call first if hours shrink.

## Open decisions

1. Invite all 40 beta testers in one week or in two batches? Recommend: two batches, so staff replies stay under 4 hours.
2. Name the community "Build Guild" or "Gridwork Guild"? Recommend: Build Guild, to keep the identity ahead of the product.
