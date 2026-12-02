# Example: Content draft for Brackenly

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Brackenly is an invented company: a managed feature-flag service for Go backends, with a local evaluation library. Every figure below is invented for this example.

## Title block

# Content draft: Why your flag service shouldn't be on the request path

Audience: backend-leads · blog_post · slot 4 Dec 2026 (pillar: Reliability) · 27 Nov 2026 · Owner: Mara Ostrow · Quiver: content/brk-0412

## 1. Brief

| Field | Value |
|---|---|
| Reader | backend-leads: "will a flag outage take my API down?" |
| Thesis | A flag lookup that waits on the network turns the flag service's outage into yours. |
| Pillar | Reliability |
| Journey stage | First Impression |
| Next step | Read the local-evaluation quickstart: /docs/local-eval |
| Target length | 900 to 1,600 words |

Overlap check: "Flag evaluation latency" (published 2 Oct) covers speed, not failure. This post covers what happens when the service is unreachable, so it does not repeat it and links to it once.

## 2. Draft

| Field | Value |
|---|---|
| title | Why your flag service shouldn't be on the request path |
| slug | flag-service-request-path |
| description | A flag lookup that waits on the network inherits the flag service's outages. Here is how local evaluation avoids that, with the numbers from a failure drill. |
| tags | reliability, feature-flags, go |
| audience | backend-leads |

### The failure nobody drills

Most teams test what happens when a database goes down. Few test what happens when the flag service goes down, because flags feel like configuration. They are not: if `client.Bool(ctx, "new-checkout")` makes an HTTP call, every request that reads a flag now depends on that call.

### What a timeout hides

A 200 ms timeout on the lookup looks safe. Under load it means each request waits 200 ms before falling back, and your worker pool fills with waiting requests. The flag service is slow, so your service is slow, so your callers retry.

### Evaluate locally

Brackenly's Go library downloads the ruleset and evaluates flags in process. A lookup reads memory. The network is used only to refresh the ruleset.

```go
client, err := brackenly.NewClient(brackenly.Config{
    SDKKey:        os.Getenv("BRACKENLY_SDK_KEY"),
    RefreshEvery:  30 * time.Second,
    FallbackFile:  "flags.snapshot.json",
})
if err != nil {
    log.Fatal(err)
}
enabled := client.Bool(ctx, "new-checkout", brackenly.User{ID: "u_123"}, false)
```

If the refresh fails, the client keeps serving the last ruleset it has, and loads `flags.snapshot.json` when it starts with no network.

### The drill

In a drill we ran against a staging service, we blocked the flag endpoint for ten minutes. With remote lookups p99 went from 41 ms to 1.9 s. With local evaluation p99 stayed within 3 ms of baseline.

### Next step

Read the [local-evaluation quickstart](/docs/local-eval) and run the drill against your own staging service.

## 3. Evidence

| Claim | Source | Used in section |
|---|---|---|
| Library evaluates flags in process and refreshes the ruleset | docs page /docs/local-eval, proofPoints entry PP-7 | Evaluate locally |
| Snapshot file loads when no network | docs page /docs/local-eval | Evaluate locally |
| p99 41 ms to 1.9 s with remote lookups; within 3 ms with local | research entry R-88 (staging drill, run by Dev Okafor) | The drill |
| "Flag evaluation latency" covers speed | content/brk-0377 | Brief |

## 4. Gaps

- No production incident quoted. Task created: "Source: a customer incident for 'Why your flag service shouldn't be on the request path'" (assigned Mara Ostrow).

## Open decisions

1. Publish the post with the staging drill as the only measured result? Recommend: yes, the drill is labelled as staging and the claim is worded to match.
2. Skipped: a comparison against two named alternatives. Reason: no sourced benchmark exists in research; a comparison would be unsourced.
