# Example: Feedback close-out for Stackwren

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Stackwren is an invented SDK generator: it produces typed client libraries from an OpenAPI file. It sells to API teams. The records below were captured in October and November 2026.

## Title block

# Feedback close-out: 14 to 27 Nov 2026

Releases checked: v2.8.0, v2.8.1 · Records checked: 7 · Verified shipped: 2 · Replies drafted: 3 · Owner: Lena Fischer, DevRel · Quiver: quiver.example/artifacts/fc-0031

## 1. What shipped

| Record | Title | Ticket | Change | Release | Release date | Matches problem | Outcome |
|---|---|---|---|---|---|---|---|
| RE-301 | Generated Python client has no timeout option | SW-212 | github.example/stackwren/gen/pull/884 | v2.8.0 | 17 Nov | yes | shipped |
| RE-318 | Enum values with dashes break the TypeScript output | SW-230 | github.example/stackwren/gen/pull/902 | v2.8.1 | 24 Nov | partial: dashes handled, leading digits are not | partial |
| RE-322 | Add a retry button to the dashboard | SW-236 | none | none | none | n/a | declined |

## 2. Record updates

| Record | Status before | Status after | Outcome and release | Verified on |
|---|---|---|---|---|
| RE-301 | routed | routed, closed after D1 posts | Shipped: v2.8.0, PR 884, 17 Nov | 27 Nov |
| RE-318 | routed | routed | Partial: dashes fixed in v2.8.1, leading digits not covered | 27 Nov |
| RE-322 | routed | routed, closed after D3 posts | Declined: reason from SW-236, 25 Nov | 27 Nov |

## 3. Replies

**D1: public issue: github.example/stackwren/gen/issues/771**
Who: backend developer, `credit: ok`.

> You asked for a way to set a timeout on the generated Python client. Release v2.8.0 (github.example/stackwren/gen/releases/tag/v2.8.0) adds a `timeout` argument to the client constructor. Update with `pip install --upgrade stackwren==2.8.0`. Thanks for the report. If the timeout does not apply to streaming calls in your setup, reply here with the call you make.

**D2: public issue: github.example/stackwren/gen/issues/790**
Who: platform engineer, `credit: anonymous`.

> Enum values with dashes no longer break the TypeScript output as of v2.8.1 (github.example/stackwren/gen/releases/tag/v2.8.1). Values that start with a digit are still not handled. Update with `npm install -g stackwren@2.8.1`. If leading digits matter for your spec, add your case to SW-230.

**D3: community forum: forum.example/stackwren/t/retry-button**
Who: staff engineer, `credit: anonymous`.

> You asked for a retry button in the dashboard. We decided not to add one: retries are automatic, and a manual button would hide the cause. The decision is recorded in SW-236. If your case is one the automatic retries do not cover, describe it in this thread.

| Record | Voice | Reason no reply |
|---|---|---|
| RE-301 | Developer at a 51 to 200 company | no channel, feedback came from a call |
| RE-322 | Developer who gave `credit: no` | `credit: no` |

## 4. Not closed

| Record | Ticket | State | Reason |
|---|---|---|---|
| RE-305 | SW-219 | merged awaiting release | PR 895 merged 25 Nov; no tag contains it |
| RE-311 | SW-224 | open | No change linked |
| RE-330 | SW-241 | open | Ticket created 26 Nov |
| RE-333 | SW-245 | unverified | Tracker says done; no merge references the ticket |

## 5. Coverage

| Source | Read | Not read |
|---|---|---|
| Tracker (Linear) | 7 tickets | none |
| Repo (GitHub) | releases v2.8.0, v2.8.1, 3 merged PRs | private repo `stackwren/gen-internal` |
| Feedback records (`product_signal: true`, `status: routed`) | 7 records | none |
| Threads | 3 public threads | 1 email thread, no adapter can post |

## Open decisions

1. D1 | yes_no | Post the reply on issue 771 as drafted? Recommend: yes, the release is tagged and the command was checked.
2. D2 | yes_no | Post the reply on issue 790 as drafted? Recommend: yes, it states what is not covered.
3. D3 | yes_no | Post the decline on the forum thread as drafted? Recommend: yes, the reason comes from SW-236.
