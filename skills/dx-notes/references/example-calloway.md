# Example: DX note for Calloway

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Calloway is an invented CI runner service with a command-line client.

## Title block

# DX note: cache key with a slash hangs `calloway run`

Audience: platform-engineers · 2026-11-24 · Reporter: Dana, DevRel · Tracker: GitHub Issues, calloway-example/calloway · Quiver: artifact dxn-0058

## 1. Ticket

Title: `calloway run`: hangs 90s with no output when cache key contains a slash

````text
What happened
`calloway run --cache-key team/build` printed nothing for 90 seconds, then exited with:

    error: cache lookup timed out (code E_CACHE_408)

What was expected
A message within a few seconds, or acceptance of the key. The docs for `--cache-key` (docs/cache.md) say "any string".

Steps to reproduce
1. calloway init demo && cd demo
2. calloway run --cache-key team/build
3. Wait 90 seconds.

Environment
calloway 1.9.2, Node 20.11.1, macOS 14.5

Evidence
$ time calloway run --cache-key team/build
error: cache lookup timed out (code E_CACHE_408)
real    1m30.412s

$ calloway run --cache-key team-build
cache miss, running pipeline
ok

Impact
A new developer following the caching guide in Adoption hits this on the first example, which uses `team/build`. Cost: 90 seconds of silence plus the time to guess the cause; the reporter lost about 10 minutes.

Suggested direction
Reject keys with `/` with a clear message, or encode them.
````

## 2. Classification

| Field | Value |
|---|---|
| Type | Bug (the docs say any string is accepted) |
| Journey stage | Adoption |
| Severity | Slow |
| New developer would hit it | yes: the guide's own example uses the key |
| Reporter's words | "ugh, the cache thing just hangs, no output at all, took me ten minutes to try a different key" |

## 3. Duplicate check

| Source | Query | Result |
|---|---|---|
| Tracker | `"cache lookup timed out"` | 0 matches |
| Tracker | `calloway run cache-key slash` | 1 match, #204 "cache-key docs unclear", closed, about key length, not slashes |
| Quiver tasks | cache key | 0 matches |
| Feedback entries | cache hang | 0 matches |

#204 is about a different cause. A new issue is warranted.

## 4. Redactions

| Type | Where |
|---|---|
| key | Evidence block, `CALLOWAY_TOKEN` line, removed |
| host | Evidence block, first line of the first run, internal cache host removed |

## 5. Reproduction

| Step | Result |
|---|---|
| `calloway run --cache-key team/build` | Same timeout after 1:30 |
| `calloway run --cache-key team-build` | cache miss, ok |
| Verdict | reproduced |

## Open decisions

1. File this ticket in GitHub Issues as drafted? Recommend: yes, severity Slow.
2. Reopen #204 and link it instead? Recommend: no; the cause differs.
