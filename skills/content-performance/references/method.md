# Method detail

## Attribution rules

- A view belongs to a channel only through a UTM string on the distribution URL. `utm_source` is the channel, `utm_campaign` is the content slug, `utm_medium` is the format (post, thread, newsletter, doc).
- Organic search is attributed to the piece's own URL with no UTM; report it as channel `search`, from the `search-console` figures if the workspace has that adapter, else from the analytics tool's referrer breakdown.
- Direct and unknown traffic is shown as `direct/unknown` and never assigned to a channel.
- A goal event counts for a piece when the visitor's session landed on the piece or carried its UTM campaign. Report the count of events, not a conversion claim, when the session count under 100.

## Same-type baseline

For piece P of type T with metric M:

1. Take every published piece of type T from the 180 days before the window, each measured over its first 28 days.
2. Baseline is the median of M across them. Spread is the 25th and 75th percentiles.
3. P is "above", "within" or "below" when its first-28-day M is above the 75th percentile, between the two, or below the 25th.
4. Fewer than five pieces: "not established".

## Recycle priority

For each piece older than 90 days:

```
decay      = 1 - (views in last 28 days / views in its first 28 days)
strength   = rank of first-28-day goal events among same-type pieces, 0 to 1
priority   = strength * decay
```

A piece qualifies when `strength >= 0.5` and `decay >= 0.4`. Sort by `priority`, highest first. Worked example: a tutorial had 2,400 views and 52 signups in its first 28 days (rank 0.8 among its type) and 900 views in the last 28 days. decay = 1 - 900/2400 = 0.625; priority = 0.8 * 0.625 = 0.50. It qualifies and ranks above a changelog with strength 0.3.

Suggested format follows the data: high search share suggests update and republish; high social share suggests a thread or short video; high docs-visit events suggest a doc page or code example.
