# Method detail

Framework detail `pitch` loads when a step needs it.

## The five metric groups

Define each metric on the page. State the period or cohort. Show trend direction in words.

| Group | Metrics the narrative can use | Definition | Typical source |
|---|---|---|---|
| Growth | Active developers or teams per week; new signups; revenue | Active means the product's own definition of activation, stated once | `analytics` adapter, `get_metrics`, billing export |
| Satisfaction | Share rating 4 or 5 in a survey; NPS; support satisfaction | State respondents, the question and the date | Survey research entries; the person |
| Retention | Cohort retention at 30, 90 and 180 days; net revenue retention; logo churn | A cohort is the users first active in one period; show the same cohort at each point | `analytics` adapter; billing export |
| Engagement | Median actions per active user per week; share of users reaching first value; breadth of features used | Median over mean; name the action | `analytics` adapter |
| Unit economics | Gross margin; CAC; CAC payback; LTV only with a stated lifetime and its source | Show the formula beside the figure | The person (finance), billing export |

Formulas for the person to confirm:

- CAC = sales and marketing spend in a period divided by new paying customers in that period.
- CAC payback (months) = CAC divided by monthly gross profit per new customer.
- Gross margin = (revenue minus cost of revenue) divided by revenue.
- Net revenue retention = (starting revenue from a cohort plus expansion minus contraction minus churn) divided by starting revenue.

## Number status

| Status | Rule |
|---|---|
| measured | Read from the `analytics` adapter or `get_metrics` in this run, with source, period and the date read |
| provided | Typed by the person, with the name of the owner of the source and the period. Not verified here |
| missing | Not available. Value reads `none`. A task names the owner and the exact figure needed |

Rules:

1. A figure with no status is removed.
2. Never convert a missing figure to an estimate, a range or an industry benchmark.
3. The narrative uses a figure only if it appears in the section 5 or section 7 table with the same value.
4. When the analytics adapter is connected, `measured` takes precedence over a provided number; if they differ, show both and ask which is right.
5. When `get_metrics` holds a snapshot, state its date.

## Market size

Accept in this order:

1. A cited public source, with its method, linked.
2. A bottom-up count the person provides: number of target teams times the price, with both inputs sourced.
3. Otherwise `needs source`, and the figure stays out of the narrative.

Top-down figures from analyst reports are cited as such and never presented as the company's own estimate.

## Why-now tests

A why-now row passes when:

- A named change happened on a date.
- A reader can check it from a link.
- The change affects the audience's problem directly (price, capability, regulation, platform).

A trend described with no event ("AI is growing") fails.

## Hard questions

Start from this list, then drop those that do not apply and add the ones research or `activeHypotheses` raise.

1. Why would a team not use the cheapest alternative, doing nothing or building it themselves?
2. What stops a larger vendor from copying this?
3. What is the retention by cohort, and what explains the drop between points?
4. How does a developer find the product, and what does an acquired user cost?
5. What is the gross margin at current volume, and how does it change with usage?
6. Who inside a customer decides, and what blocks the decision?
7. Which customers have left and why?
8. What does the round pay for, and what will be true when it is spent?

Each answer is plain. A question with no answer says so and links the task.

## Partner mode

| Investor section | Partner replacement |
|---|---|
| 7 Market and business model | What each side brings: table of party, brings, gets, evidence |
| 10 The ask | The proposal: first joint step, owners on each side, what success looks like |
| 11 Hard questions | Questions about fit: audience overlap, integration effort, who supports it, what happens if one side stops |

Metrics in section 5 are the ones the partner needs to judge the exchange: audience size, engagement and the integration's expected reach, each with a status.
