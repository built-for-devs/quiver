# Method detail

## Pacing rule

For a category with plan P over a period of D days, with E days elapsed and actual A:

```
expected = P * E / D
pace     = A / expected
```

`pace` between 0.9 and 1.1 is "on pace". Above 1.1 is "ahead of plan". Below 0.9 is "behind plan". Worked example: plan 12,000 for a 90-day quarter, 45 days elapsed, actual 7,800. expected = 6,000, pace = 1.30, "ahead of plan". A category whose spend is lumpy (annual events, annual licences paid in one month) is marked "lumpy" and shown with committed spend beside actual, and no pace is stated.

## Actuals

- Recurring vendor line: monthly amount times months in the period. An annual amount divided by 12 first. Part months are counted in days over 30.
- One-off line: the invoice date decides the period.
- Committed: contracts signed for the period whose invoice has not arrived. Shown in its own column, never added to actual.

## Renewal window

For each register row with a renewal date R and notice days N:

```
notice_by = R - N days
```

A row is listed when `R` is within 90 days. It is flagged when `notice_by` is within 30 days or earlier than the report date. A row with no notice days recorded is listed with "notice period not recorded" and asked about once.

## Categories

tools, agency, contractor, events, media, other. A category the workspace already uses in its plan wins over this list.
