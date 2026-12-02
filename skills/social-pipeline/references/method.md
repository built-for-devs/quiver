# Method detail

## Post types

| Type | What it does | Source it needs | Typical length |
|---|---|---|---|
| teach | One technique or fact the reader can use without the product | A published piece, a research finding, a docs page | LinkedIn 600 to 1,200 characters; X 200 to 280 |
| report | A number or observation from the team's own data | A `proofPoints` entry or a metric with a source | LinkedIn 400 to 900; X 200 to 280 |
| ask | A question that tests an `activeHypotheses` entry or collects customer language | A hypothesis or a research gap | LinkedIn 300 to 700; X 150 to 280 |
| show | A screenshot, clip or diff of the product doing one thing | A shipped change or a demo step | LinkedIn 300 to 800; X 150 to 280 |
| proof | A customer outcome in the customer's own words | A quote from `list_quotes` or a `proofPoints` entry that allows public use | LinkedIn 400 to 900; X 200 to 280 |
| announce | A release or event stated plainly: what it is, who it is for, where to read more | A changelog entry or calendar launch slot | LinkedIn 300 to 700; X 150 to 280 |

## Platform limits to draft against

- X: 280 characters per post for a standard account. A thread is a numbered series of posts, each under 280 characters. Check the account type before using a longer post.
- LinkedIn: 3,000 characters per post. Only the first two lines show before "see more", so the first line must state the point.
- Both: one link per post, last line, with UTMs. Hashtags only when `learnings` or the audience entry says the audience searches them; at most two.

## UTM pattern

`utm_source` is the platform (`linkedin`, `x`), `utm_medium` is `social`, `utm_campaign` is the campaign slug from `get_campaign` or the content slug, `utm_content` is the post id (`p1`, `p2`). Example: `https://lantern.example/blog/flaky-reruns?utm_source=linkedin&utm_medium=social&utm_campaign=flaky-tests-q4&utm_content=p1`.

## Slot choice

1. Read `get_content_metrics` for social items on the same platform in the last 90 days.
2. Group by weekday and hour in the audience's timezone. A slot qualifies when it has at least three posts.
3. Rank qualifying slots by the median of the primary metric the workspace logs (impressions, clicks or replies). Take the top ones for the week, no two posts on the same platform within 20 hours.
4. With fewer than three posts of history for every slot, use the audience entry's working hours, pick Tuesday to Thursday mornings in their timezone, and mark the slot "proposed, no history".

## Mix rule

For a week of N posts per platform, at most ceil(N / 3) are `announce` or product-promoting `show`. Worked example: 5 LinkedIn posts allow 2 promoting posts; 3 allow 1.

## Claims table

Each draft ends with a table of the claims it makes:

| Claim | Source |
|---|---|
| CI reruns 14% of jobs at the median customer | proofPoints: "Median rerun rate across 212 pipelines, Q3 data" |

A claim with no source is cut.
