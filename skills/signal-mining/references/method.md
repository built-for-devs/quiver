# Method detail

## Source list by audience behaviour

| Where the audience is | Sources | What they show | Skews toward |
|---|---|---|---|
| Debugging and choosing tools | Hacker News, Reddit (language and tooling subreddits), Stack Overflow | complaints, alternatives, vocabulary | senior, opinionated |
| Using adjacent tools | GitHub issues and discussions of competitors and adjacent libraries | concrete failures, requested features | users who report |
| Buying | G2, Capterra, TrustRadius, marketplace reviews | satisfaction, switching | extremes, incentivised reviews |
| Hiring | job posts | stack, tools, what the company is building | wish lists |
| Evaluating | competitor changelogs, docs, migration guides | what changed, what is hard to move | the vendor's view |

## Query patterns

- Problem phrasing in the audience's words from `customerLanguage`: "how do I replay", "failed webhook", "lost jobs".
- Alternative phrasing: "<competitor> alternative", "switching from <competitor>", "<competitor> broke".
- Experience phrasing: "we tried", "ended up", "gave up on", "wrote our own".
- GitHub: search issues in competitors' repos with labels such as `bug`, `enhancement`, sorted by reactions.
- Jobs: search for the stack and the job title together with the problem word ("observability", "queue").

Record each query with the source so a rerun repeats it.

## Filtering

Keep: first-hand experience with a specific event, tool or outcome.
Drop: unanswered questions, promotion, hypotheticals ("I wonder if"), duplicates across sites, and bots.

## Distinct authors and weights

| Evidence | Weight |
|---|---|
| First-hand account with detail | high |
| First-hand account, brief | medium |
| Agreement reply ("same here") | counts as a reaction, not an author |
| Hypothetical or second-hand | low; record, do not count |

A pattern needs three or more distinct authors with high or medium weight on at least two different sources. One source with many authors (a single viral thread) is a `weak signal` because replies follow the first post.

## Worked example

Question: "How do developers replay failed webhooks?" Sources: Hacker News, GitHub issues of two webhook libraries, one review site.

Kept 21 of 64 items. Cluster "replay by hand": 6 authors across HN and GitHub, high weight. Cluster "built our own queue": 4 authors, two sources. Cluster "pay for a service": 2 authors, review site only: weak signal. Bias note: review authors were prompted by an incentive in 1 of 2 cases. Hypothesis H2 ("replay is rare") contradicted by the first cluster.

## Privacy and terms

Collect only public content. Store handles only as role descriptors when the author states one. Do not collect emails or profile data. Do not use the data to contact an author; contact goes through `listening` and a decision.
