# Method detail

## Join rules

| Join | Key | Fallback |
|---|---|---|
| analytics contact to CRM contact | email, or a user id stored in the CRM | company domain (reported as "domain match") |
| CRM contact to opportunity | the CRM's contact role or primary contact | company's opportunities |
| page URL to Quiver content | exact URL without query string | path section |

Domain matches are shown in their own count and are not mixed with email matches in the content table.

## Coverage threshold

Matched coverage = opportunities with at least one matched contact / opportunities created in the period. Default threshold 50%. The person may change it; the change appears in the title block. Below it, the report shows coverage, the matched count and the unmatched count, and no pipeline totals by content.

## The three views

| View | Definition |
|---|---|
| First touch | the earliest content item the contact viewed, on or before the opportunity creation date |
| Last touch | the latest content item viewed before the opportunity creation date |
| Any touch | the contact viewed the item before the opportunity creation date |

An opportunity with several contacts counts once per item, through whichever contact touched it. Amounts are the CRM's opportunity amount in the CRM's currency. Won is closed-won amount.

Worked example: Opportunity O-1 (USD 40,000, won). Contact A read post P on 3 March and the comparison page C on 20 March; the opportunity was created 25 March. First touch: P. Last touch: C. Any touch: P and C. O-1's 40,000 appears under P and under C in the any-touch column, and the report does not add those two rows.

## Feedback join

For each shipped problem (a problem slug whose feedback records read `status: closed` with a ticket, and whose ticket a `feedback-close` artifact records as shipped):

| Field | Source |
|---|---|
| Records | feedback records from `list_research_entries(product_signal: true, limit: 200)`, paged per conventions section 13, with that slug in `productNote` |
| Ship date | the release date in the `feedback-close` artifact |
| Accounts that asked | records' `contactCompany` matched to CRM companies; records with none are counted as "no account on record" |
| Open opportunities at ship date | CRM opportunities for those accounts with stage open on the ship date |
| Since ship | won, lost, still open, with amounts |

`get_close_the_loop_queue` is not a feedback source: it lists live artifacts whose results are not logged, reported under the limits as missing content results. Only opportunities open on the ship date count. A deal won before the ship date is not associated with the item.

## Recorded readings

| Metric slug | Value | Unit | Period | Source |
|---|---|---|---|---|
| `opportunity_source_coverage_90d` | share of opportunities with a recorded source | percent | 28d | crm |
| `pipeline_touched_by_content_90d` | opportunity amount where any content was touched before creation, each opportunity once | currency code | point | crm |
| `won_touched_by_content_90d` | closed-won amount, each opportunity once | currency code | point | crm |

The period labels use the allowed values (`day`, `7d`, `28d`, `point`); a 90-day figure is recorded as `point`. The slug carries the 90 days.

```json
{ "source": "crm", "metric": "pipeline_touched_by_content_90d", "value": 905000, "unit": "usd", "period": "point", "captured_at": "2026-11-23" }
```
