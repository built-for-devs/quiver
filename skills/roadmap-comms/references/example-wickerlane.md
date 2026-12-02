# Example: Roadmap update for Wickerlane

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Wickerlane is an invented headless CMS with a content API and a CLI. It sells to frontend developers who build content-driven sites. The update covers 28 Oct to 27 Nov 2026.

## Title block

# Roadmap update: November 2026

Audience: frontend-developers · 7 shipped, 3 featured, 9 on the roadmap page · Owner: Chidi Okeke, product · Quiver: content quiver.example/content/ct-771 and ct-772, artifact quiver.example/artifacts/ru-0022

## 1. Post: you asked, we built

**Three fixes from your feedback in November**

Seven changes shipped in November. Three came from feedback raised by 14 developers, and are below; the full list is on the roadmap page.

**Preview URLs expire with the branch**
- *You asked.* "Our preview links stay live after we delete the branch and clients keep opening old ones." Reported by 6 developers.
- *What shipped.* Preview URLs are deleted when the branch is deleted. Release 5.4.0: github.example/wickerlane/cli/releases/tag/v5.4.0.
- *Try it.* `wickerlane preview list --stale` shows previews whose branch is gone, and `wickerlane preview prune` removes them.
- *Credit.* Thanks to Alba Reyes for the reproduction in issue 233.

**Image transforms accept AVIF**
- *You asked.* "We serve AVIF everywhere else and have to convert before upload." Reported by 5 developers.
- *What shipped.* The image API accepts `format=avif`. Release 5.4.0.
- *Try it.* `curl "https://cdn.wickerlane.example/images/hero.jpg?format=avif&w=800"` returns an AVIF at 800 pixels wide.
- *Credit.* Thanks to developers who asked in the community forum.

**Content type fields can be reordered in the dashboard**
- *You asked.* A count of 3 developers asked for drag and drop ordering of fields.
- *What shipped.* Fields in a content type can be dragged into a new order. Release 5.4.1: github.example/wickerlane/cli/releases/tag/v5.4.1. Partial: the order does not apply to existing API responses, which keep the creation order.
- *Try it.* Open Content types, select a type and drag a field by its handle.
- *Credit.* None named.

Also shipped: webhook retry limit raised to 8 (v5.3.2), CLI `--json` output on `wickerlane export` (v5.4.0), dashboard search matches slugs (v5.4.1), and a fix for the Rust SDK timeout (v5.3.3).

Tell us what is missing: forum.wickerlane.example/c/feedback.

## 2. Page: roadmap

Covers 28 Oct to 27 Nov 2026. Confirmed by the owner on 27 Nov 2026.

Shipped

| Item | What it is | Asked by | Link |
|---|---|---|---|
| Preview URLs expire with the branch | Previews are deleted when the branch is | 6 | v5.4.0 |
| AVIF in the image API | `format=avif` on image URLs | 5 | v5.4.0 |
| Field reordering (partial) | Reorder in the dashboard; API order unchanged | 3 | v5.4.1 |

In progress

| Item | What it is | Asked by | Link |
|---|---|---|---|
| Scheduled publishing | Set a publish time on an entry | 11 | forum.wickerlane.example/t/scheduled |

Planned

| Item | What it is | Asked by | Link |
|---|---|---|---|
| Role-based access per content type | Restrict who edits a type | 8 | forum.wickerlane.example/t/roles |

Exploring

| Item | What it is | Asked by | Link |
|---|---|---|---|
| Locale fallback chains | Fall back from one locale to another in API responses | 4 | forum.wickerlane.example/t/locales |

Not planned

| Item | What it is | Reason |
|---|---|---|
| Built-in page builder | A visual editor for page layout | The team decided to stay an API product and integrate with page builders; decision recorded 20 Nov |

Changes since the previous update

| Item | Previous status | New status | Date |
|---|---|---|---|
| Preview URLs expire with the branch | In progress | Shipped | 12 Nov |
| AVIF in the image API | Planned | Shipped | 12 Nov |
| Scheduled publishing | Planned | In progress | 27 Nov |

## 3. Held back (internal)

| Item | Record | Reason held | What would release it |
|---|---|---|---|
| Fix for token leak in logs | RE-640 | Security wording missing | Wording from the security owner, Femi Adeyemi |
| Webhook signature header rename | RE-655 | Developers not told | A posted reply from `feedback-close` |
| Bulk delete in the API | RE-662 | No verified release | Merged but not in a tagged release |

## 4. Evidence (internal)

| Item | Status | Record ids | Release tag and link | Voices | Public mark (who, date) | Reply posted |
|---|---|---|---|---|---|---|
| Preview URLs expire | Shipped | RE-210 | v5.4.0 | 6 | not applicable | yes, 24 Nov |
| AVIF in the image API | Shipped | RE-233 | v5.4.0 | 5 | not applicable | yes, 24 Nov |
| Field reordering | Shipped, partial | RE-251 | v5.4.1 | 3 | not applicable | yes, 26 Nov |
| Scheduled publishing | In progress | RE-198 | not applicable | 11 | Chidi Okeke, 27 Nov | not applicable |
| Role-based access | Planned | RE-205 | not applicable | 8 | Chidi Okeke, 27 Nov | not applicable |
| Locale fallback chains | Exploring | RE-244 | not applicable | 4 | Chidi Okeke, 27 Nov | not applicable |
| Page builder | Not planned | RE-120 | not applicable | 7 | Chidi Okeke, 27 Nov; reason from decision of 20 Nov | not applicable |

The three featured items total 14 voices (6 + 5 + 3); no developer appears in two of those records.

## Open decisions

1. D1 | yes_no | Publish "Three fixes from your feedback in November" to the blog as drafted? Recommend: yes, every item has a tagged release and a posted reply.
2. D2 | yes_no | Publish the November roadmap page update as drafted? Recommend: yes, every non-shipped status has the owner's public mark.
3. Should "Scheduled publishing" be shown as In progress, moved from Planned on 27 Nov, with a build started? Recommend: ask the owner to confirm before publishing; the move is recorded in the evidence table.
