# Example: Sales kit for Quillbase

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Quillbase is an invented company: managed Postgres with per-branch copies for CI. Audience: platform engineers at Series B to D companies running more than 20 pull requests a day.

## Title block

# Sales kit: Platform engineers

Audience: platform-engineers · Stage: first call to evaluation · 2026-11-27 · Owner: Dana Okafor, head of sales · Quiver: artifact sk-0412

## 1. Buyer and moment

The kit serves a sales-assisted motion: a platform lead finds Quillbase through the docs, books a call, and runs a two-week trial on one repository. Deals take five to eight weeks and have three roles.

| Role in the deal | Title | What they are measured on | What they fear | Asset that serves them |
|---|---|---|---|---|
| Champion | Staff platform engineer | CI wait time, flaky test rate | owning a migration that breaks staging | Deck, demo script |
| Evaluator | Database lead | replication lag, restore time | a new datastore nobody can debug | Demo script, objection sheet |
| Approver | Director of engineering | cloud spend, incident count | a vendor outage inside the deploy path | One-pager |

## 2. Deck outline

| # | Slide title | Buyer's question | The one claim | Proof | Source |
|---|---|---|---|---|---|
| 1 | Your CI waits on a shared test database | Do they understand my setup? | Teams queue on one staging copy | "we wait forty minutes for the db lock" | R-17 quote |
| 2 | The queue costs a day a week | What does this cost me? | Waiting adds up per engineer | 6 hours per engineer per week in the Fenwick interview | R-17 |
| 3 | Each pull request gets its own database | What changes? | Branch copies in seconds | copy-on-write branching | proofPoints: branch time |
| 4 | It runs on your Postgres version | Can my team run it? | Same engine, same extensions | version matrix in docs | docs link |
| 5 | Branching 400 GB in under ten seconds | Has anyone like me done this? | Large copies stay fast | Ashdown result, usable in sales | proofPoints: Ashdown |
| 6 | What you redo to switch | What do I have to redo? | One connection string per environment | migration steps | switchingDynamics |
| 7 | Where it can go wrong | What fails? | Restore path is tested weekly | `hypothesis` | needs source |
| 8 | Start with one repository | What happens on Monday? | Trial on one repo, no schema change | trial plan | sales ops |

## 3. One-pager

**Every pull request gets its own copy of production data.**

1. Your test database stops being a queue. Branches copy in seconds, so tests run in parallel (Ashdown: 400 GB branched in 9 seconds).
2. It is plain Postgres 14 to 16, with your extensions. Your tools and runbooks still apply.
3. You can leave. Branches export with `pg_dump`; nothing is stored in a private format.

How it works: Quillbase sits under your existing Postgres host and creates copy-on-write branches from a snapshot.

What a trial looks like: one repository, one week of setup with our engineer in your Slack, a review of CI wait time at day 14.

Next step: Dana Okafor, dana@quillbase.example, books the setup call.

## 4. Objection handling

**"We can't put production data on a third-party branch."**

| Field | Content |
|---|---|
| Buyer's words | "legal won't let prod rows leave our account" (R-41) |
| What is behind it | risk to the buyer personally |
| Answer | That is the first thing to check. Branches live in your cloud account and masking rules run at branch creation. Which tables would legal want masked? |
| Proof point | "Runs in the customer's account; masking at branch time" |
| When to stop | The buyer needs on-premises hardware: not a fit; say so. |

One further objection (switching cost, R-23 and R-29) follows the same format in the saved artifact.

## 5. Demo script

Scenario: a pull request changes a migration; the rep shows the branch, the test run and the cleanup.

| Step | On screen | The rep says | The rep asks | Minutes | If it breaks |
|---|---|---|---|---|---|
| 1 | Open PR with migration | "This PR adds a column." | "How long does your suite wait on the database?" | 3 | Use the recorded run |
| 2 | Branch created | "Ten seconds, 400 GB." | "Is that your data size?" | 4 | Show the branch log |
| 3 | Tests run on the branch | "Parallel, own database." | "Which job is flakiest?" | 6 | Switch to the saved branch |
| 4 | Branch dropped | "Cost stops here." | "Who approves cloud spend?" | 3 | Skip |

Close: book the one-repository trial; Dana Okafor owns the invite.

## 6. Claims and sources

| Claim | Where used | Source | Allowed in sales | Status |
|---|---|---|---|---|
| 400 GB branched in 9 seconds | slide 5, one-pager | Ashdown result | yes | sourced |
| Postgres 14 to 16 | slide 4, one-pager | docs | yes | sourced |
| Restore tested weekly | slide 7 | none | no | removed |

## Open decisions

1. Interview two lost deals on the on-premises objection before adding a row. Recommend: yes, task created for Dana Okafor.
2. Slide 7 needs a source for the restore claim. Recommend: ask the infrastructure lead for the test log.
