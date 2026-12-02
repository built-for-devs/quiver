# Method detail

## Fields

| Field | Format | Notes |
|---|---|---|
| Vendor | name | exactly as on the contract |
| Kind | `agency`, `contractor`, `tool` | one value |
| Function | short phrase | e.g. "SEO content", "docs writing", "analytics" |
| Scope | one or two sentences | what they do and what they are not asked to do |
| Owner | person | the one who answers for it |
| Amount | number, currency, period | `2,520 USD annual` |
| Term start, term end | YYYY-MM-DD | |
| Renewal date | YYYY-MM-DD | blank if no auto-renewal |
| Notice days | number | days before renewal that notice must be given |
| Status | see below | |
| Last deliverable | YYYY-MM-DD and link | blank for tools |
| Last reviewed | YYYY-MM-DD | set when the review runs |
| Last changed | YYYY-MM-DD | |
| Source | contract, invoice or "person said" | where the row's facts come from |

## Status values

`active`, `trial`, `pending renewal` (renewal within 90 days, no decision made), `ending` (notice given), `ended`.

## Review checks

For each row not `ended`, in this order. A row can raise several flags.

| Check | Flag |
|---|---|
| Owner blank | no owner |
| Amount blank | no amount |
| Renewal date within 90 days of the review date | renewal due |
| Renewal date minus notice days is within 30 days of the review date, or earlier | notice close, or past notice |
| Kind is agency or contractor and last deliverable is blank or over 90 days old | scope with no delivery |
| Another active row has the same kind and function | overlap with <vendor> |
| Status is trial and term end has passed | trial past end |
| Status is active and term end has passed with no renewal recorded | status disagrees with dates |

Worked example: review date 2026-11-27. Row: Ahrefs, tool, renewal 2026-12-14, notice days 30. Renewal is 17 days away: "renewal due". Notice-by is 2026-11-14, before the review date: "past notice". Two flags, one task.

## Task due date

Due date is the notice-by date minus 14 days. If that date is already past, the due date is the review date and the task title ends "(past notice)".
