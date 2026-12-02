# Example: Asset inventory for Tern

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Tern is an invented company: an SDK generator for REST APIs. Sources, dates and versions are invented for this example.

## Title block

# Asset library: all brand assets

2026-11-10 · Owner: Elif Aydin (design) · 11 assets listed · 3 sources read · Quiver: artifacts/241

## 1. Summary

The product screenshots used on /product and in docs/quickstart show version 1.2 output; the CLI is at 2.4.0. These two screenshots are the most visible stale assets. Two customer logos on the homepage have no recorded permission.

| Status | Count | Examples |
|---|---|---|
| current | 5 | wordmark light, wordmark dark, social avatar |
| stale | 3 | screenshot-quickstart, screenshot-product, slide master |
| check | 1 | flow diagram |
| undated | 2 | press kit zip, og-default.png |
| missing | 2 | open graph image per page, terminal recording |

## 2. Sources read

| Source | Type | What it listed | Not readable or missing |
|---|---|---|---|
| Figma export sent by Elif Aydin | export | 7 assets: logos, avatar, diagram, slide master | The Figma file itself cannot be opened by this skill |
| Quiver artifacts: site copy for /product and /pricing, page brief for /get-started | Quiver artifact | Links to 6 images, 2 customer logos | none |
| Docs images folder | person's list | Not received | The person named it; the list was not pasted. Gap |
| Earlier inventory, 2026-08-12 | earlier inventory | 9 assets | none |

## 3. Inventory

| Asset | Type | Location | Owner | Format and size | Last updated | Product version shown | Used in | Permission | Status |
|---|---|---|---|---|---|---|---|---|---|
| wordmark-light | wordmark | figma/brand/wordmark | Elif Aydin | SVG | 2026-02-03 | not applicable | site header, docs header | not applicable | current |
| wordmark-dark | wordmark | figma/brand/wordmark | Elif Aydin | SVG | 2026-02-03 | not applicable | docs dark mode | not applicable | current |
| social-avatar | social image | figma/brand/avatar | Elif Aydin | PNG 400 by 400 | 2026-02-03 | not applicable | unknown | not applicable | current |
| screenshot-quickstart | screenshot | cdn/img/quickstart.png | unknown | PNG 1600 by 900 | 2025-12-14 | 1.2 | /get-started, docs/quickstart | not applicable | stale |
| screenshot-product | screenshot | cdn/img/product-hero.png | unknown | PNG 2400 by 1350 | 2025-12-14 | 1.2 | /product | not applicable | stale |
| flow-diagram | diagram | figma/diagrams/flow | Elif Aydin | SVG | 2026-03-09 | 2.0 | /product, blog/how-tern-works | not applicable | check |
| slide-master | slide master | figma/decks/master | Elif Aydin | Figma file | 2025-09-30 | not applicable | unknown | not applicable | stale |
| press-kit | template | cdn/press-kit.zip | unknown | ZIP | unknown | unknown | unknown | unknown | undated |
| og-default | social image | cdn/img/og-default.png | unknown | PNG 1200 by 630 | unknown | not applicable | all pages | not applicable | undated |
| logo-northwind | customer logo | cdn/logos/northwind.svg | Elif Aydin | SVG | 2026-04-21 | not applicable | homepage | none recorded | current, permission unknown |
| logo-harlow | customer logo | cdn/logos/harlow.svg | Elif Aydin | SVG | 2026-04-21 | not applicable | homepage | none recorded | current, permission unknown |

## 4. Stale and check

| Asset | Status | Reason | Evidence | Fix | Owner |
|---|---|---|---|---|---|
| screenshot-quickstart | stale | Shows 1.2 output; release 2.0.0 changed the output format | changelog/2.0.0 (2026-03-30) | Replace with a 2.4.0 capture | Elif Aydin |
| screenshot-product | stale | Same reason | changelog/2.0.0 | Replace | Elif Aydin |
| slide-master | stale | Uses the previous wordmark lockup; the brand guidelines changed the lockup on 2026-02-03 | brand-guidelines changelog | Rebuild on the current lockup | Elif Aydin |
| flow-diagram | check | Labels the step "Generate client"; the CLI help now says "Generate SDK" | docs/cli | A person confirms whether the label changed | Elif Aydin |

## 5. Gaps

| Needed asset | Needed by | Why | Owner | Task |
|---|---|---|---|---|
| Open graph image per product page | Site copy for /product and /pricing | Both pages set a social title and have no image | Elif Aydin | tasks/88 |
| Terminal recording of a first generate | Page brief for /get-started, section 3 | Marked needs making | Elif Aydin | tasks/89 |

## 6. Duplicates and naming

| Asset | Where it appears | Problem | Suggested single source |
|---|---|---|---|
| Wordmark | figma/brand and cdn/img/logo-old.svg | Two files; the CDN copy is the older lockup | figma/brand/wordmark |

## 7. Changes since the last inventory

Earlier inventory dated 2026-08-12.

| Asset | Change | Since |
|---|---|---|
| screenshot-quickstart | became stale | release 2.0.0 was already out; the earlier inventory did not check releases |
| logo-harlow | new | 2026-04-21 |

## 8. Tasks

| Task | Asset or gap | Owner | Due | Link |
|---|---|---|---|---|
| Replace the screenshots used on /get-started, /product and docs/quickstart with 2.4.0 captures | screenshot-quickstart, screenshot-product | Elif Aydin | 2026-11-20 | tasks/90 |
| Record permission for the Northwind and Harlow logos, or remove them from the homepage | logo-northwind, logo-harlow | Priya Nair (partnerships) | 2026-11-20 | tasks/91 |
| Rebuild the slide master on the current lockup | slide-master | Elif Aydin | 2026-11-20 | tasks/92 |

## Open decisions

1. Which source should replace the CDN wordmark copy? Recommend: figma/brand/wordmark.
2. Paste the docs images folder list so it can be inventoried. Owner: Elif Aydin.
