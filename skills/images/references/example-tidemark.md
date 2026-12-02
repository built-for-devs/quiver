# Example: Image set for Tidemark

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Tidemark is a fully invented company: a migration linter for Postgres schemas.

## Title block

# Image set: Why your migration locks the table

Content: https://app.quiver.example/content/c_204 · 2026-11-27 · Template: Tidemark Blog v3 · 3 images · Quiver: https://app.quiver.example/artifacts/a_90be41

## 1. Images

| File | Format | Size | Headline | Alt text | Used for | Link |
|---|---|---|---|---|---|---|
| why-your-migration-locks-the-table-cover.png | cover | 1200 x 630 | Why your migration locks the table | Tidemark cover: Why your migration locks the table, with an ALTER TABLE snippet. | blog cover and link preview | https://images.example/tidemark/why-your-migration-locks-the-table-cover.png |
| why-your-migration-locks-the-table-square.png | square | 1080 x 1080 | Why your migration locks the table | Tidemark post: Why your migration locks the table, with an ALTER TABLE snippet. | social feed post | https://images.example/tidemark/why-your-migration-locks-the-table-square.png |
| why-your-migration-locks-the-table-wide.png | wide | 1600 x 900 | Why your migration locks the table | Tidemark wide post: Why your migration locks the table. | wide social post | https://images.example/tidemark/why-your-migration-locks-the-table-wide.png |

Uses with no template size: newsletter header. The template lists no 600-pixel header; not produced.

## 2. Template and fields

| Template | Field | Value |
|---|---|---|
| Tidemark Blog v3 | headline | Why your migration locks the table |
| Tidemark Blog v3 | label | Postgres |
| Tidemark Blog v3 | logo variant | light on navy |
| Tidemark Blog v3 | accent color | 0B1F33 background, FFFFFF text |
| Tidemark Blog v3 | snippet | ALTER TABLE orders ADD COLUMN note text; |

## 3. Checks

| File | Check | Result | Measured |
|---|---|---|---|
| cover | headline fits | pass | 2 lines |
| cover | contrast | pass | 16.69 to 1 |
| cover | file size | pass | 212 KB |
| square | headline fits | pass | 3 lines |
| square | contrast | pass | 16.69 to 1 |
| square | snippet legible | pass | readable at 600 pixels wide |
| wide | logo clearance | pass | clearance zone empty |
| wide | file size | pass | 301 KB |
| all | headline matches item | pass | headline is the post title minus "and how to stop it" |
| all | safe margin | pass | 64 pixel margin held |

## 4. Source of claims

| Text on the image | Where it comes from |
|---|---|
| Why your migration locks the table | post title, with the second clause removed |
| ALTER TABLE orders ADD COLUMN note text; | the first code block in the post, section "The statement that locks" |
| Postgres | the post's category tag |

## Open decisions

1. The newsletter header has no template size. Add a 600-pixel header to the template, or reuse the cover. Recommend: add the size to the template.
