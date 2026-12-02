> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: Launch kit for Quillstack

Quillstack is an invented company: an SDK generator that turns an OpenAPI spec into typed client libraries. Every detail below belongs to the invented workspace.

## Title block

# Launch kit: Python SDK generation

Audience: api-platform-teams · 2026-11-27 · Launch date 2026-12-09 · Size: major feature · Owner: Marta Quist, product marketing · Quiver: artifact "Launch kit: Python SDK generation 2026-11-27"

## 1. Readiness gate

| Test | Answer | Evidence |
|---|---|---|
| Simple | Yes: generates a typed Python client from a spec | Demo run on the public Petstore spec |
| Lovable | Yes | 7 of 8 beta teams kept it on after the beta ended (beta survey) |
| Complete | Yes for REST specs; webhooks not generated | Docs page lists the limit |
| Polishing past the bar (Stealth Mode) | No | none |
| Still adding scope ("Just One More Feature") | No: pagination helpers cut from this release | Release notes |

SLC (Simple, Lovable, Complete) holds at this scope, so this is no bare MVP. Pass.

## 2. Size and channel plan

Size: major feature, because it opens a new language for existing customers and a new audience of Python teams. Full campaign across email, blog, in-app and social.

| Channel | Type | Current size (source) | Action | Owner | Start date | Success measure |
|---|---|---|---|---|---|---|
| Customer email | Owned | 3,100 subscribers (analytics) | Announcement | Marta Quist | 2026-12-09 | Clicks to the quickstart, new projects with Python target |
| Blog and changelog | Owned | 6,800 visits a month (analytics) | Announcement post, changelog entry | Marta Quist | 2026-12-09 | Visits and signups with UTM `launch-python` |
| In-app banner | Owned | 410 active TypeScript workspaces (analytics) | Banner | Dev Rao | 2026-12-09 | Banner clicks |
| LinkedIn and X | Rented | 1,900 and 2,400 followers (the person) | One post each, linking to the post | Marta Quist | 2026-12-09 | Signups by UTM |
| Python newsletter (pitched) | Borrowed | ask | Guest example project: "Typed clients from an OpenAPI spec" | Marta Quist | pitch 2026-11-30 | Accepted or declined by 2026-12-04 |

### Audience building before launch

| Action | Channel it grows | Lead time | Start date | Owner |
|---|---|---|---|---|
| Waitlist block on the TypeScript quickstart page | Customer email | 2 weeks | 2026-11-25 | Dev Rao |
| Pitch the Python newsletter editor | Borrowed newsletter | 10 days before the issue closes | 2026-11-30 | Marta Quist |

Skipped: a podcast pitch (no host in the audience research list), and a Product Hunt launch (see section 5). Releases are spaced: the next scheduled post is 2026-12-16.

## 3. Stage plan

This is a feature of an existing product, so the five phases do not apply; the beta ran as an early access list of 8 teams.

### Announcement framework

Size: major update, so a full campaign across email, blog, in-app and social. Tactics: the release is spaced a week from the next scheduled post; the changelog-email format that out-clicked the blog post in March is reused; the lead line is "You can now generate a typed Python client from your OpenAPI spec."

## 4. Asset drafts

Changelog entry
Audience segment: all customers.
Lead line: You can now generate a typed Python client from your OpenAPI spec.
Body: Run `quillstack generate --lang python spec.yaml` to produce a package with typed request and response models. Webhook payloads are not generated.
CTA and link with UTM: Read the quickstart, `/docs/python?utm_source=changelog&utm_campaign=launch-python`.
Source of every claim: merged pull requests #412 and #418; docs page "Python generation".

Customer email
Audience segment: customers with a TypeScript project.
Lead line: Python clients are available for your API.
Body: Quillstack now generates typed Python clients from the same spec you use for TypeScript. Beta teams generated clients in under a minute from specs of 200 endpoints.
CTA and link with UTM: Generate your first Python client, `/docs/python?utm_source=email&utm_campaign=launch-python`.
Source of every claim: beta survey, 8 responses, median generation time of 48 seconds.

## 5. Product Hunt kit

Not applicable: the audience research shows API platform teams find tools through docs and newsletters; no one in 9 interviews named Product Hunt. Revisit when a new product launches.

## 6. Checklist

| Item | Owner | Due | Done |
|---|---|---|---|
| Docs page live and linked | Dev Rao | 2026-12-08 | no |
| Announcement approved | Marta Quist | 2026-12-04 | no |
| Python onboarding emails active | Marta Quist | 2026-12-09 | no |
| Roundup email includes the announcement | Marta Quist | 2026-12-18 | no |
| Pages made inaccurate by the change: pricing FAQ says "TypeScript only" | Dev Rao | 2026-12-08 | no |

## 7. Measurement and learning

| Metric | Baseline | Check date | Channel it judges |
|---|---|---|---|
| New projects with a Python target | 0 (feature is new) | 2027-01-08 | All |
| Email click-through | 4.1 percent on the last changelog email (analytics) | 2026-12-16 | Customer email |

The result is written as a learning in context on the check date.

## 8. Recovery plan

Not applicable: the launch has not happened.

## Open decisions

1. Approve the Python SDK launch kit as drafted, so its pieces are saved for publishing? Recommend: yes.
2. Pitch the Python newsletter before the blog post is approved? Recommend: yes, the pitch contains no unreleased detail.
