# Method detail

## Page-type model

| Type | Job | Goes in | Required parts |
|---|---|---|---|
| Quickstart | First working result | Get started | Prerequisites, copy-paste steps, expected output, next link |
| Tutorial | Learn by building one thing | Get started or Guides | One path, a finished result, no branches |
| How-to guide | Finish a known task | Guides | Task title, prerequisites, steps, result |
| Reference | Look something up | Reference | Same shape per entry, complete, generated where possible |
| Concept | Understand why | Concepts | Scope, the idea, links to the guides that use it |
| Migration | Move from X or from an older version | Guides | Who this is for, mapping table, steps, rollback |
| Changelog | See what changed | Resources | Version, date, categories, links |

## Section rules

1. At most seven top-level sections.
2. Order follows the journey: Get started, Guides, Reference, Concepts, Integrations, Operations, Resources. Drop any with fewer than three pages.
3. Navigation depth is three levels at most.
4. A group with more than ten siblings is split by job.
5. Each section names who it is for.
6. A page appears in one place in navigation. Cross-links do the rest.

## Priority rule

| Priority | A row has it when |
|---|---|
| P1 | The page serves Onboarding Setup or First Value and is missing, wrong or unreachable from the home page in two clicks |
| P2 | The page serves Adoption, or a P1 page needs a Move or Merge |
| P3 | The page serves Expansion or Advocacy, or the change is polish |

## Worked mapping

Job: "turn a flag off for one customer without a deploy". Stage: Adoption. Research source: entry `res-218`, quote "we redeployed to disable it for one tenant". Served by: partly, `/guides/targeting` mentions it in paragraph six under "Rules". Action: Split `/guides/targeting` into "Target a flag by customer" and "Target by percentage". Priority: P2. Owner: docs. Effort: S.

## Redirect table shape

| Old path | New path | Reason |
|---|---|---|
| /docs/targeting | /guides/targeting-by-customer | Split; the customer job lands on the new page |
