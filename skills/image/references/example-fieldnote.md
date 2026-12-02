> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Image brief for Fieldnote

Fieldnote is an invented company: a documentation platform that tests code samples against the live API. Every detail below belongs to the invented workspace.

## Title block

# Image brief: "Why your code samples rot" post and LinkedIn cover

Audience: api-platform-teams · 2026-11-27 · 3 images · Owner: Camille Duarte, brand · Quiver: artifact "Image brief: Why your code samples rot 2026-11-27"

## 1. Placement and specs

| Image | Type | Placement | Dimensions and ratio | Format | Display size and safe zone |
|---|---|---|---|---|---|
| A | Blog hero and OG | Top of the post and link previews | 1200x630, 1.91:1 | WebP with JPEG fallback | Shown at 720 wide; keep content out of the outer 5 percent |
| B | Product mockup | Inline, section 2 of the post | 1600x1000 | PNG | Shown at 800 wide |
| C | Profile banner | LinkedIn company cover | 1128x191, 5.9:1 (specs checked 2026-11-27) | PNG | Center 60 percent holds the content; logo sits in the lower left |

## 2. Approach

| Image | Approach | Tool | Why | Options rejected |
|---|---|---|---|---|
| A | AI generation | A photorealistic-capable image model configured in the workspace | Original visual metaphor, no product UI in frame | Stock: the topic has no fitting photo; design template: too generic for a post header |
| B | Screenshot plus overlay | Real capture of the sample-test dashboard at 2x, then a browser frame and two callouts | AI models invent interface details; the dashboard is the point | AI generation: would show features that do not exist |
| C | Design tool template | The brand template through the images adapter | Exact colors and logo placement matter, and the banner is updated each quarter | AI generation: logo and tagline text unreliable |

Model names and prices are not quoted; the workspace's configured tool is used.

## 3. Prompt, text and alt text

| Image | Prompt | Text in the image | Alt text | Reference images |
|---|---|---|---|---|
| A | A sheet of printed code on a desk with the edges curling and yellowing, a fresh printed sheet beside it, soft window light from the left, shallow depth of field, clean editorial photography style, centered composition with empty space on the right, 1200x630, 16:9 crop safe | none | Two printed code samples side by side, one aged and curled, one fresh | Brand photo style frame 3 |
| B | Not generated: capture the "Samples" tab with 3 failing samples visible | Callout 1: "3 samples failed against v2.4"; callout 2: "Last run 06:00" | Dashboard listing code samples, three marked failed | none |
| C | Not generated: brand template "cover-wide" | "Docs that fail when the code does" (from `messagingPillars`) | Fieldnote logo with the line "Docs that fail when the code does" | Logo SVG |

## 4. Optimization and tags

| Item | Value | Done |
|---|---|---|
| Format and fallback | WebP, JPEG fallback through `<picture>` | no |
| Target file size | Under 200 KB for A, under 400 KB for B | no |
| Width and height attributes | 1200x630 and 1600x1000 | no |
| Lazy loading | B only; A is above the fold | no |
| OG and Twitter card tags | See below | no |

```html
<meta property="og:image" content="https://fieldnote.example/og/why-code-samples-rot.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="https://fieldnote.example/og/why-code-samples-rot.jpg" />
```

```bash
cwebp -q 80 hero.png -o hero.webp
```

## 5. Review and files

| Image | File URL | Display size | Real UI only | Brand colors and logo from files | No wordsToAvoid | Reviewer |
|---|---|---|---|---|---|---|
| A | pending render | pending | yes | yes | yes | Camille Duarte |
| B | pending capture | pending | yes | yes | yes | Hana Sato |
| C | pending render | pending | not applicable | yes | yes | Camille Duarte |

## Open decisions

1. Use the metaphor of curling printed pages for image A? Recommend: yes, it carries the topic without showing UI.
2. Update image C each quarter from the same template? Recommend: yes, an old cover reads as an inactive product.
