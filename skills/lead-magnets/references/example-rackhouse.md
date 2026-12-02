> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Lead magnet plan for Rackhouse

Rackhouse is an invented company: cloud cost allocation for engineering teams running Kubernetes. Every figure below belongs to the invented workspace.

## Title block

# Lead magnet plan: Cluster Cost Allocation Workbook

Audience: platform-leads · 2026-11-27 · Stage: consideration · Owner: Tamsin Okoro, content · Quiver: artifact "Lead magnet plan: Cluster Cost Allocation Workbook 2026-11-27"

## 1. Recommendation

| Field | Value |
|---|---|
| Format and topic | Spreadsheet template: split a shared cluster bill across teams |
| The one problem | "Finance asks who is spending this and I can't tell them" (research entry, 7 of 11 interviews) |
| Buyer stage | Consideration: they know the problem and are comparing build versus buy |
| Why this format | Platform leads open a template and use it the same day; the sheet exposes how much manual work allocation takes |
| Creation effort | 8 hours, reusing the internal sheet the solutions team already uses |
| Existing assets reused | The blog post "Allocating shared cluster costs" and the internal sheet |
| Path to the product | The sheet's last tab lists the labels it cannot read; Rackhouse reads them automatically |

Considered and rejected: an ebook (3 weeks of effort against a problem solved by a formula); a quiz (segmentation is not the goal); a calculator (belongs to free-tools, and the sheet is faster to build).

## 2. Content outline

| Section | What it contains | Length | Source | What makes it useful |
|---|---|---|---|---|
| Inputs tab | Monthly bill, node counts, labels | 1 tab | Internal sheet | Filled with sample data |
| Allocation tab | Three methods: by requests, by usage, by blended weights | 1 tab | Blog post | Shows how the split changes by method |
| Chargeback summary | One row per team with the monthly amount | 1 tab | Internal sheet | The tab finance asks for |
| Gaps tab | Unlabelled workloads and shared services | 1 tab | Research entry | Lists what a sheet cannot allocate |

Claims about method differences come from the blog post's worked example. No other claims.

## 3. Gating and capture plan

| Gate | Fields | Downstream use | Preview | Delivery | Thank-you step |
|---|---|---|---|---|---|
| Partial: the blog post stays ungated; the workbook is a content upgrade inside it | Email, company size | Email for delivery and nurture; size routes to the sales segment | Screenshot of the allocation tab | Thank-you page with the copy link, plus an email with the same link | "See how Rackhouse reads labels" demo page |

Landing page: headline "Split a shared cluster bill by team", preview image, three bullets of what is inside, no social proof line because no download count exists, a form with two fields, FAQ ("Is it really free? Which spreadsheet app?").

## 4. Distribution plan

| Channel | Action | Owner | Date | Traffic source |
|---|---|---|---|---|
| Blog | Add the content upgrade to the allocation post | Tamsin Okoro | 2026-12-04 | The post's organic visits (search console) |
| Email | One send to the existing newsletter list | Tamsin Okoro | 2026-12-10 | Newsletter list |
| LinkedIn | One post with a chart from the workbook | Jules Marin | 2026-12-11 | Company page followers |
| Paid | Proposed: retargeting blog visitors; not budgeted | Tamsin Okoro | n/a | Needs its own decision |

## 5. Measurement plan

| KPI | Baseline | Target | Benchmark | Check date |
|---|---|---|---|---|
| Upgrade conversion on the allocation post | Ask (no upgrade exists) | Set after 2 weeks of data | `benchmarks.md`: content upgrades convert better than generic CTAs; conditions stated there | 2026-12-24 |
| Lead to trial rate | 3 percent for newsletter leads (analytics) | Equal or higher | none | 2027-01-29 |

First test: headline "Split a shared cluster bill by team" against "Stop guessing who spends what". Quality signals: email engagement of workbook leads against newsletter leads, and share of leads in the 100 to 1,000 employee band.

## Open decisions

1. Build the Cluster Cost Allocation Workbook as planned? Recommend: yes.
2. Leave the allocation post ungated with a content upgrade? Recommend: yes, the post already ranks and gating it would cut its traffic value.
