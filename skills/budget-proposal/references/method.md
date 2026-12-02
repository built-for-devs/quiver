# Method detail

## Line format

Every line, current or new, has the same seven fields: name, category, amount, measure served, evidence, call (grow, hold, cut, new), and cost of not funding. A line missing a field is not shown as complete.

## Judging a current line

| Evidence | Call |
|---|---|
| Measure outside its usual range in the intended direction in this period and the period before, or a read-out experiment shows a lift | grow |
| Measure inside its usual range, no experiment | hold |
| Measure inside or against its usual range across two periods, no stated reason | cut |
| Two vendors serve the same measure and one has a lower cost per measured event | cut the other, naming both |
| Cannot be cut (contract runs through the period) | hold, marked "committed" |

"Outside usual range" follows `weekly-report`'s rule: the last eight weekly readings, with the range taken as their 25th to 75th percentile, widened by half the spread on each side. Fewer than eight readings: "not established", and the line is "hold".

## Tiers

```
Tier 1 = committed lines + holds
Tier 2 = Tier 1 + grow lines
Tier 3 = Tier 2 + new asks
```

Worked example: committed 20,000, holds 9,000, grow 6,000, new 5,000. Tier 1 = 29,000, Tier 2 = 35,000, Tier 3 = 40,000. With an approver cap of 36,000, the cap falls inside Tier 3: the new asks are the first to drop.

## Scenarios

Show only the three tiers. Do not model "optimistic" and "pessimistic" cases; with no data to produce a range, a range is invention.

## Benchmarks

A benchmark appears only if the person pasted it with a source or a saved research entry holds it. The line cites it by entry id or source. If a benchmark and the workspace's own result disagree, show both and say which one the proposal uses and why.
