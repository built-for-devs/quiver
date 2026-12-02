# Example: Customer stories for Sundial

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Sundial is an invented company: scheduled jobs as a hosted service for backend teams.

## Title block

# Customer stories: Backend developers

Audience: backend-developers · 3 quotes used, 7 pieces · 2026-11-27 · Owner: Marta Quinn · Quiver: content cst-0102

## 1. Quotes used

| Quote id | Quote (exact) | Speaker | Research entry | Claim it proves | Attribution level | Permission and uses |
|---|---|---|---|---|---|---|
| Q-14 | "We ran the retry cron every five minutes [...] after the second week we just deleted it." | Dara Whitlock, platform lead, Fenwick Retail | R-61 | Retries are built in | Named | website, sales, outbound |
| Q-19 | "The page stopped waking me at 3 a.m. because a missed run now shows up as a missed run, not as a mystery." | backend developer, payments company | R-64 | Missed runs are visible | Role-only | website, sales |
| Q-22 | "Moving forty jobs took one afternoon and two config files." | Tomasz Brandt, backend developer, Ledgerly | R-66 | Migration is small | Named | sales only |

Set aside: "Honestly it's just nice not to think about it." (R-61). Names no event.

## 2. Pieces

**Proof lines**

- Q-14: Backend teams delete their retry crons after moving to Sundial (Dara Whitlock, platform lead, Fenwick Retail).
- Q-19: A missed run shows up as a missed run, not as a mystery (a backend developer at a payments company).

**Quote cards**

- Q-14: "We ran the retry cron every five minutes [...] after the second week we just deleted it." Dara Whitlock, platform lead, Fenwick Retail.
- Q-19: "The page stopped waking me at 3 a.m. because a missed run now shows up as a missed run, not as a mystery." A backend developer at a payments company.

**Mini stories**

Fenwick Retail's platform team exports order data every night to three warehouse partners. Each export had a retry cron beside it that ran every five minutes. When a partner's endpoint was slow, the cron and the original job overlapped and the partner received the file twice, which meant a morning of manual de-duplication. The team moved the exports to Sundial, which retries a failed run once after a delay and shows each run's state. Within two weeks they stopped adding retry code to new jobs. Dara Whitlock, platform lead: "We ran the retry cron every five minutes [...] after the second week we just deleted it."

**Sales pulls**

- Q-22, objection "migrating our jobs will take a quarter" (objections entry 4): "Moving forty jobs took one afternoon and two config files." Tomasz Brandt, Ledgerly. Use after the evaluator asks about migration effort. Sales only.

## 3. Fact check

| Fact in the piece | Research entry | Line in the entry |
|---|---|---|
| Retry cron ran every five minutes | R-61 | line 42 |
| Retries doubled up, exports sent twice | R-61 | line 47 |
| Sundial retries a failed run once with a delay | product docs, retries page | named in R-61 line 51 |
| Nightly exports to three warehouse partners | R-61 | line 38 |
| A morning of manual de-duplication | R-61 | line 49 |
| Stopped adding retry code within two weeks | R-61 | line 55 |
| Forty jobs moved in one afternoon | R-66 | line 18 |

## 4. Where each piece is used

| Piece | Use | Attribution written as | Status | Blocker |
|---|---|---|---|---|
| Proof line Q-14 | website | Dara Whitlock, platform lead, Fenwick Retail | ready | none |
| Proof line Q-19 | website | a backend developer at a payments company | ready | none |
| Quote card Q-14 | website, outbound | named | ready | none |
| Quote card Q-19 | website | role-only | ready | none |
| Mini story Q-14 | website | named | blocked | Fenwick comms has not approved the company name for a story |
| Sales pull Q-22 | sales | named | ready | none |

## 5. Context proposals

| Field | Proposed addition | Evidence |
|---|---|---|
| customerLanguage | "a missed run shows up as a missed run" | R-64, Q-19 |
| learnings | Two of three interviewees mentioned deleting their own retry code; retries are the first thing they credit | R-61, R-64 |

## Open decisions

1. Publish the five ready pieces and hold the mini story? Recommend: yes; Marta Quinn asks Fenwick's comms for the company-name approval (task sd-41).
2. Offer Tomasz Brandt's quote to outbound? Recommend: no; his permission is sales only.
