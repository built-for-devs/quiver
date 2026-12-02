# Method detail

Loaded by `support-insights` when a step needs the categories, the tier model, the deflection test or the redaction rules.

## Ticket categories

| Category | Test | Feeds |
|---|---|---|
| how-to | The developer asks how to do something the product supports | Deflection |
| bug | The product does not do what its docs say | Feedback record |
| billing | Invoices, plans, usage charges | Pricing owner, deflection if recurring |
| account | Access, keys, seats, limits | Deflection if recurring |
| feature request | The product cannot do what they need | Feedback record |
| outage | A service is down or degraded | Incident log, not feedback |
| security | A vulnerability report, a leaked credential, an access concern | Security owner, never copied |
| other | Anything else; reclassify when three share a cause | |

A ticket has one category. A ticket with two problems is two rows in the counts and two records, with the ticket id on both.

## Tier model

| Tier | Scope | Handled by | Moves up when |
|---|---|---|---|
| 0: self-serve | Docs, search, error messages, community answers, status page | Docs and community owners | The developer still asks after reading the answer |
| 1: first line | How-to, account, billing, and bugs with a known fix | Support or DevRel | The cause is unknown after the first investigation, or a bug is new |
| 2: product and engineering | New bugs, behaviour that contradicts docs, capability questions | Engineering rota, product | A security report, or an outage |
| 3: security and incident | Vulnerabilities, leaked credentials, outages | Security owner, incident lead | |

For each tier the proposal gives: which categories belong, the person or role who owns it, the entry rule, the handoff rule, a response target and the basis for it.

Response target rule: take the observed median first reply for the category at the tier that handles it. Propose the target as the observed 75th percentile, rounded to a whole hour or day, and state the observed median beside it. A category with fewer than 10 tickets gets "no target proposed: base under 10".

When the workspace already has tiers, show them in the same table and mark each proposed difference.

## Deflection test

A cluster is a deflection candidate when all three hold.

1. **Volume.** Distinct askers (not tickets) are at least 5 in the period, or at least 3 percent of the ticket volume, whichever is smaller.
2. **Stable answer.** At least 80 percent of the team's replies in the cluster carry the same substance (the same steps, the same explanation). Read ten replies, or all of them when there are fewer.
3. **Not account-specific.** The answer does not depend on the developer's own account state, data or plan.

Kind of fix, by what the check of the docs shows:

| Docs state | Kind of fix | Owner |
|---|---|---|
| No page covers it | Write the page | Docs owner |
| A page covers it and askers still ask | Make it findable: title, search terms, a link from the error message or the product | Docs owner |
| A page covers it and the answer in it is wrong or out of date | Correct the page | Docs owner |
| Better answered where developers already ask | A pinned community answer or FAQ entry | Community owner |
| The question is caused by an unclear error | Change the error text, as a feedback record | Engineering, through feedback |

When the docs are not in Quiver and the person has not said where they are, write "docs presence unchecked" in the Answer-in-docs column. Do not guess.

## Ceiling

Ceiling = tickets in the cluster during the period. It is the most that could have been avoided if every developer had found the answer. It is not a forecast. Show it with the base: "14 of 212 tickets".

If the workspace has history of an earlier fix (a cluster before and after a page was published), cite it as an observed reduction with both counts. Use it as a range for a similar fix only when at least two earlier fixes exist.

## Redaction

| Contains | Handling |
|---|---|
| Email, name, phone | Not copied. Role and company band only |
| Account or workspace id | Not copied. Ticket id only |
| API key, token, password, connection string | Not copied. Counted under Sensitive items; if it appears live, name the ticket id so the security owner can rotate it |
| Customer data pasted in a log | Not copied |
| Stack traces | Summarised; error names and codes kept |

A ticket id is fine; it points to the source without reproducing it.

## Worked example

212 tickets in 28 days. Category counts: how-to 74, bug 41, account 38, billing 22, feature request 17, outage 6, security 3, other 11. One cluster: "How do I verify the webhook signature in Node": 14 tickets from 14 distinct developers; 13 of 14 replies carry the same three steps; no account state involved. Docs check: a page exists at /docs/webhooks/verify and its Node example uses a deprecated function. Kind of fix: correct the page. Ceiling: 14 of 212 tickets. Owner: docs. Task: "Replace the deprecated function in the Node signature example and add the error text developers see", due 4 Dec.
