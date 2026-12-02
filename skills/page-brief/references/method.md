# Method detail

Framework detail `page-brief` loads when a step needs it.

## What a designer needs, and where each item comes from

| Need | Source in Quiver or from the person |
|---|---|
| Page job and visitor | Site architecture artifact; the person; research quotes |
| Section order and copy | Site copy artifact for this page |
| Hero copy | Site copy artifact, quoted exactly |
| Brand rules | Brand guidelines artifact, sections 2 and 6 |
| Assets that exist | Asset inventory artifact; the person |
| Engineering limits | The person only |
| Performance budget | The person only |
| Tracking names | The workspace's analytics naming, from the person or earlier artifacts |

A need with no source is written `not provided` and becomes a question.

## Section format in the hierarchy table

| Column | Rule |
|---|---|
| Section | The name a designer would use, matching the site copy heading where possible |
| Purpose | One sentence: what the section does for the visitor |
| Visitor must understand | One sentence: what they know after reading it |
| Priority | must: the page fails without it. should: the page is weaker without it. could: drop it if space or time is short |
| Copy status | final: the site copy artifact is approved. working: written, not approved. missing: not written |
| Component | The pattern: hero, feature grid, code tabs, comparison table, pricing table, testimonial row, FAQ, closing call to action |

## State list

Pick from this list only the states that apply to the page.

| State | Applies when |
|---|---|
| Default | Always |
| Loading | Content or interactive pieces load from a service |
| Empty | A list or result can be empty |
| Error | A form, search or demo can fail |
| Long text | Translations or user content can exceed the layout |
| Narrow and wide viewports | Always; give the breakpoints the engineers use, if provided |
| Dark mode | The site supports it |
| No JavaScript | The page has tabs, accordions or copy buttons |
| Signed in and signed out | The page differs by account state |
| Code block overflow | The page shows commands or output |
| Copy-button feedback | The page has a copy button |
| Localized lengths | The site is localized |

Each applicable state gets one sentence of expected behavior. If the behavior is a designer decision, say so and list it in section 10.

## Accessibility defaults, proposed for confirmation

These are proposals, marked `proposed, confirm` while the person has neither agreed nor stated another target.

- Target WCAG 2.2 level AA.
- Text contrast and focus indicators visible against every background.
- Every interactive element reachable and operable by keyboard.
- Headings in order, one H1.
- Text alternatives for images that carry information; the install command in text, not an image.
- Reduced motion respected.

## Tracking format

| Part | Rule |
|---|---|
| Event name | Lowercase with underscores, verb last (`install_command_copied`), unless the workspace uses another convention |
| Trigger | The user action in one sentence |
| Properties | Only those needed to segment the measure: platform, page path, plan, link target |
| Measures | Which success measure or secondary action the event counts |

The first row is always the primary call to action. Propose names only when none are on record, and say so.

## Asset status rules

| Status | Condition |
|---|---|
| exists | Listed in the asset inventory, or the person confirms and gives a location. Link recorded. |
| needs update | Exists, and the inventory or the person says it shows an old product name, old interface, old positioning or old brand rule |
| needs making | Not in the inventory and the person confirms it does not exist |
| unverified | No inventory and no confirmation |
| permission unknown | A customer logo or quote with no recorded permission |

Do not mark an asset `exists` from the fact that a similar page elsewhere uses one.

## Reading the site copy

1. Open the page's site copy artifact. Check its status is approved; if it is not, copy status for its sections is `working`.
2. Copy the hero verbatim into section 3.
3. Take section headings and order as the starting hierarchy, and mark it final when the copy is approved.
4. Note the longest string in each section, in characters, so the designer knows what the layout must hold.
5. Read the claims ledger; a claim restricted to other pages must not appear in any design element (a badge, a stat tile) on this page.
