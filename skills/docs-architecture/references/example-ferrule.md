# Example: Docs architecture for Ferrule

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Ferrule is an invented feature flag service with SDKs for Node, Python and Go.

## Title block

# Docs architecture: Ferrule

Audience: platform-engineers · 2026-11-24 · Owner: docs lead · repo ferrule/docs, path /content · Quiver: artifact arc-0027

## 1. Summary

38 pages found, 14 jobs listed: 6 served, 5 partly served, 3 unserved. P1 pages: "Evaluate your first flag" (Create), "Install the Node SDK" (Move), "Authentication" (Rewrite).

| Action | Pages |
|---|---|
| Keep | 21 |
| Create | 4 |
| Rewrite | 5 |
| Move | 4 |
| Merge | 2 |
| Split | 1 |
| Delete | 1 |

## 2. Current state

Navigation config read: `/content/sidebar.json`.

| Path | Title | Type | Words | Last changed | In navigation |
|---|---|---|---|---|---|
| /docs/intro | Introduction | concept | 420 | 2026-03-02 | yes |
| /docs/node | Node | how-to | 1,150 | 2026-09-14 | yes |
| /docs/targeting | Targeting | how-to | 2,300 | 2026-08-01 | yes |
| /docs/old-keys | Keys (old) | reference | 300 | 2025-11-20 | no |
| 34 more pages | | | | | 31 in navigation |

## 3. Jobs by stage

| Stage | Job in the audience's words | Source | Served by | Status |
|---|---|---|---|---|
| First Impression | "see what a flag looks like in code before I sign up" | res-204 | none | unserved |
| Onboarding Setup | "get the SDK talking to my staging environment" | res-204 | /docs/node | partly |
| First Value | "turn a flag on for me only" | res-211 | /docs/targeting para 6 | partly |
| Adoption | "turn it off for one customer without a deploy" | res-218 | /docs/targeting para 6 | partly |
| Adoption | "know what a flag did when something broke" | res-219 | /docs/audit-log | served |
| Expansion | "give my team access without sharing the admin key" | assumed | /docs/old-keys | unserved |

## 4. Proposed structure

```
Get started
  Quickstart: evaluate your first flag
  Install an SDK (Node, Python, Go)
Guides
  Target a flag by customer
  Roll out by percentage
  Test flags in CI
Reference
  REST API
  SDK reference
  Audit log events
Resources
  Changelog
```

| Section | For whom and which jobs | Page types | Pages | Owner |
|---|---|---|---|---|
| Get started | New users; first flag in code | quickstart | 3 | docs |
| Guides | Users with a flag live; targeting, rollout, testing | how-to, migration | 14 | docs with product |
| Reference | Users looking up a call or a field | reference | 17 | API team |
| Resources | Everyone; what changed | changelog | 4 | docs |

Left out: a Concepts section (only two concept pages exist, folded into Guides) and an Integrations section (the three integration pages are guides).

## 5. Navigation and URLs

- Three levels at most; Guides splits by job when a group passes ten pages.
- Each page appears once in navigation.
- Versioned paths only under /reference/api.

| Page | URL | Reason |
|---|---|---|
| Target a flag by customer | /guides/target-by-customer | Names the job |
| Install an SDK | /get-started/install | One page, tabs per language |
| REST API | /reference/api/v2 | Versioned reference |

## 6. Gaps and changes

| Priority | Action | Page | Job | Stage | Owner | Effort |
|---|---|---|---|---|---|---|
| P1 | Create | Quickstart: evaluate your first flag | "see what a flag looks like in code" | First Impression | docs | S |
| P1 | Move | /docs/node to /get-started/install | "get the SDK talking to staging" | Onboarding Setup | docs | S |
| P1 | Rewrite | Authentication | "get the SDK talking to staging" | Onboarding Setup | API team | M |
| P2 | Split | /docs/targeting | "turn it off for one customer" | Adoption | docs | S |
| P3 | Delete | /docs/old-keys | none | Expansion | docs | S |

## 7. Redirects

| Old path | New path | Reason |
|---|---|---|
| /docs/node | /get-started/install | Moved |
| /docs/targeting | /guides/target-by-customer | Split; customer job lands here |
| /docs/old-keys | /reference/api/v2 | Deleted; nearest page for keys |

## 8. Page standards

| Type | Title formula | Required parts | Checked by |
|---|---|---|---|
| Quickstart | "Evaluate your first flag" | Prerequisites, steps, output, next link | docs-review |
| How-to | Verb phrase naming the job | Prerequisites, steps, result | docs-review |
| Reference | Noun | Same shape per entry | api-docs |

## Open decisions

1. The job "give my team access without sharing the admin key" has no research source. Keep it as P3 or drop it? Recommend: keep, and run `interview-guide` for the audience.
2. Delete /docs/old-keys, which ranks in search for "ferrule api key"? Recommend: yes, with the redirect above.
