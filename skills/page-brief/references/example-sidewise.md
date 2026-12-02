# Example: Page brief for Sidewise

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Sidewise is an invented company: a schema diff and migration review tool for Postgres. The page is its "Get started" page. Sources and figures are invented for this example.

## Title block

# Page brief: Get started

Path: /get-started · Audience: backend-engineers · 2026-10-02 · Owner: Wen Zhao (marketing) · Designer: Ravi Menon · Site copy: artifacts/214 · Quiver: artifacts/219

## 1. Purpose

| Field | Value |
|---|---|
| Job | Get a visitor to run their first diff in under ten minutes |
| Primary call to action | Install the CLI |
| Success measure | Share of visitors who copy the install command, per week, in analytics |
| Audience | Backend engineers who review migrations by hand |
| Visitor arrives from | Search "postgres migration diff" and the docs sidebar |
| Visitor's question | "Can I try it on my own database without giving anyone access?" (research/66) |
| What they must believe by the end | The CLI runs locally and sends nothing off the machine |

## 2. Content hierarchy

The install command must be unmissable. Hierarchy is proposed from the site copy, which is approved.

| Order | Section | Purpose | Visitor must understand | Priority | Copy status | Component |
|---|---|---|---|---|---|---|
| 1 | Hero | State the outcome and offer the install | Sidewise diffs two schemas and flags risky changes | must | final | Hero with install command |
| 2 | Install | Get the CLI running | One command, works offline | must | final | Code tabs (macOS, Linux, Windows) |
| 3 | First diff | Show a diff on a sample schema | What the output looks like | must | working | Code block plus output sample |
| 4 | What stays local | Settle the privacy doubt | Nothing leaves the machine | should | final | Three-line list |
| 5 | Next steps | Send to docs and CI setup | Where to go after the first diff | should | missing | Link cards |
| 6 | FAQ | Answer six questions | Short answers | could | final | Accordion |

## 3. Copy

> **H1:** Review a migration in one command
> **Subhead:** Sidewise diffs two Postgres schemas on your machine and flags changes that lock tables.
> **Primary call to action:** Install the CLI
> **Secondary call to action:** Read the docs

| Section | Copy link | Status | Longest string in characters |
|---|---|---|---|
| Install | artifacts/214 section 2 | final | 96 |
| First diff | artifacts/214 section 3 | working | 140 |
| What stays local | artifacts/214 section 4 | final | 88 |
| Next steps | none | missing | none |

## 4. Assets

| Asset | Section | Type and specification | Source | Owner | Status |
|---|---|---|---|---|---|
| Terminal recording of a first diff | First diff | Looping video, 1280 by 720, MP4 and WebM, under 2 MB | Record from the current CLI | Ravi Menon | needs making |
| Sample schema diff screenshot | First diff | PNG, 2x, light and dark | Inventory entry asset-library/31 | Ravi Menon | needs update, shows version 1.2 output |
| Platform icons | Install | SVG, 24 px | Inventory entry asset-library/8 | Ravi Menon | exists |
| Customer logos | none | not used on this page | none | none | not applicable |

## 5. States and variants

| State | Applies to | Expected behavior |
|---|---|---|
| Narrow viewport | Code tabs | Tabs become a select; the command stays copyable |
| Command copied | Install | The button label changes to "Copied" for two seconds and announces itself to screen readers |
| No JavaScript | Code tabs | All three install commands show in sequence |
| Long output | First diff | The output block scrolls horizontally inside the block, not the page |
| Dark mode | Whole page | Follows the system setting; the terminal block stays dark |

## 6. Interactions

| Element | Behavior | Keyboard and focus | Reduced motion |
|---|---|---|---|
| Code tabs | Switch platform; remember the choice for the session | Arrow keys move between tabs; focus ring visible | No animation on switch |
| Copy button | Copies the command | Reachable by tab; Enter and Space copy | Label change only |
| FAQ accordion | Expands one item | Enter and Space toggle; focus stays on the header | No animation |

## 7. Constraints

| Area | Requirement | Source | Status |
|---|---|---|---|
| Brand | Palette and logo clear space as in the guidelines | brand-guidelines, section 6 | from guidelines |
| Accessibility | WCAG 2.2 AA | none | proposed, confirm |
| Performance | not provided | none | not provided |
| Structure | One H1; headings in order; install command in text, not an image | proposal | proposed, confirm |
| Engineering | Page is static MDX with a code-tabs component | Wen Zhao | provided |

## 8. References

| Reference | Take | Avoid | Link |
|---|---|---|---|
| The CLI quickstart in our docs | The tab layout and the copy button | The long intro | docs/quickstart |

## 9. Tracking

| Event | Trigger | Properties | Measures |
|---|---|---|---|
| `install_command_copied` | Copy button clicked | platform, page path | Success measure |
| `docs_link_clicked` | Secondary call to action or Next steps card | link target | Secondary action |

Event names are proposed; the workspace has no naming convention on record.

## 10. Questions for design

1. Does the terminal recording autoplay, or start on click? Ravi Menon decides; the audience reads on a mobile connection often (research/66).
2. Next steps copy is missing. Wen Zhao to supply.

## Open decisions

1. Approve this brief for /get-started as ready to hand to design? Recommend: yes, score 8.1 of 10, with Next steps copy supplied in parallel.
2. Performance budget for the page, owner Wen Zhao. Recommend: provide before design review.
