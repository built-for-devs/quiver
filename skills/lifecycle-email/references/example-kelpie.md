> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Lifecycle email sequence for Kelpie

Kelpie is an invented company: preview environments for pull requests. This sequence serves people who signed up and have not created a preview environment.

## Title block

# Lifecycle email: web-developers-on-small-teams at First Value

2026-11-27 · Owner: Carys Penhallow (growth) · Score 26/30 · Quiver: art_lce_0278

## 1. Goal and audience

Everyone who signs up and has not created a preview environment receives this sequence. Skipped: a separate sequence for solo developers; research shows they stall at the same step.

| Audience | Stage | Goal behavior | Goal event | What blocks people | Source |
|---|---|---|---|---|---|
| web-developers-on-small-teams | First Value | Open a pull request and get a preview URL | `preview_environment_ready` | "I connected the repo and then nothing happened" | Research entry "Setup interviews", tracking plan art_trk_0390 |

## 2. Trigger, exit and suppression

| Rule | Definition | Event or filter | Fired by the product |
|---|---|---|---|
| Trigger | Signup | `signed_up` | Yes |
| Entry condition | No preview environment | `preview_environment_ready` absent | Yes |
| Exit event | First preview ready | `preview_environment_ready` | Yes |
| Suppression | Held out while in the credits-ending sequence, which has higher priority | Sequence membership | Yes |
| Frequency cap | 2 lifecycle emails per person per week | Set by Carys | Not applicable |

## 3. Sequence map

| # | Send offset | Branch condition | Purpose | Link | Success event | Skipped when |
|---|---|---|---|---|---|---|
| 1 | 2 hours after signup | No `repo_connected` | Get a repository connected | Docs: connect a repository | `repo_connected` | Repository already connected |
| 2 | 2 days after signup | `repo_connected`, no preview | Explain that a preview appears when a pull request opens | Docs: your first preview | `preview_environment_ready` | Preview exists |
| 3 | 5 days after signup | No preview, no reply | Ask what stopped them, from a named person | None | Reply | Preview exists, or a reply was received |
| 4 | 9 days after signup | No preview | Offer a 15-minute setup call | Booking page | Call booked, or preview | Preview exists |

## 4. Emails

**Email 1**

| Field | Content |
|---|---|
| Number and send offset | 1, 2 hours after signup |
| Sender | Carys Penhallow, carys@kelpie.example |
| Subject | Connect a repository to get your first preview |
| Preview text | Three steps, about five minutes. |
| Body | Hi, you signed up for Kelpie but no repository is connected. Previews start from a repository, so connect one first. The guide covers the GitHub app install and picking the repository. If you get stuck, reply and I will read it. Carys |
| Link and page | https://docs.kelpie.example/connect-a-repository, "Connect a repository" |
| Ask | Connect one repository. |
| Support for claims | Five-minute figure from the docs page's own estimate |
| Type | Lifecycle marketing |

**Email 2**

| Field | Content |
|---|---|
| Number and send offset | 2, 2 days after signup |
| Sender | Carys Penhallow |
| Subject | Your repository is connected. Open a pull request. |
| Preview text | That is what creates a preview. |
| Body | Your repository is connected. Kelpie builds a preview when a pull request opens, so nothing shows before one opens. Open any pull request, even a one-line change, and a preview link appears as a comment within a few minutes. Carys |
| Link and page | https://docs.kelpie.example/your-first-preview, "Your first preview" |
| Ask | Open a pull request on the connected repository. |
| Support for claims | "Within a few minutes" is from the linked page |
| Type | Lifecycle marketing |

**Email 3**

| Field | Content |
|---|---|
| Number and send offset | 3, 5 days after signup |
| Sender | Carys Penhallow |
| Subject | What got in the way? |
| Preview text | One question, a one-line answer is enough. |
| Body | You signed up five days ago and no preview has run. I would like to know what got in the way: setup, a missing permission, a build that failed, or something else. Reply with a sentence and I will answer myself. Carys |
| Link and page | None |
| Ask | Reply with one sentence. |
| Support for claims | None needed |
| Type | Lifecycle marketing |

**Email 4**

| Field | Content |
|---|---|
| Number and send offset | 4, 9 days after signup |
| Sender | Carys Penhallow |
| Subject | Want to set it up together? |
| Preview text | Fifteen minutes, on a call or in a shared repository. |
| Body | If a preview still has not run, I can set it up with you in 15 minutes. Pick a time on the page below. If you would rather not, ignore this and I will stop emailing about setup. Carys |
| Link and page | https://kelpie.example/setup-call, "Setup call" |
| Ask | Book a call. |
| Support for claims | None needed |
| Type | Lifecycle marketing |

## 5. Measures

| Measure | Definition | Source | Target set by | Read on |
|---|---|---|---|---|
| Goal-event rate | Entered people who fired `preview_environment_ready` within 14 days of signup | Analytics | Carys | 14 days after the sequence starts |
| Clicks | Unique clicks on the link per email | Email tool | Carys | Same |
| Replies | Replies to email 3 | Inbox | Carys | Same |
| Unsubscribes | Opt-outs per email | Email tool | Carys | Same |

## 6. Test

| Hypothesis | Variant | Measure | Notes |
|---|---|---|---|
| A plain question increases replies over a setup link | Email 3 as written against a version with a docs link | Replies and goal-event rate | Design with ab-testing |

## 7. Compliance flags

- Sender identity and address in the footer: owner confirms.
- Unsubscribe path: tool setting, owner confirms.
- Regional consent for marketing email: counsel to confirm for EU signups.

## 8. Push

| Item | Value | Status |
|---|---|---|
| Sequence name | first-preview | Ready |
| Trigger event | `signed_up` | Ready |
| Entry filter | `preview_environment_ready` absent | Ready |
| Exit event | `preview_environment_ready` | Ready |
| Sender | Carys Penhallow, carys@kelpie.example | Task: confirm reply routing |
| Adapter connected | email | Ready |

## Open decisions

1. Is the 9-day setup-call offer in scope for support capacity? Recommend: yes if Noor Haddad can take 3 calls a week.
2. Should EU signups be held out while counsel confirms consent? Recommend: yes.
