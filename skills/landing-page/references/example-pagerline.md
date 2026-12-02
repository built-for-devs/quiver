# Example: Landing page for Pagerline

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Pagerline is an invented API for on-call schedules, overrides and escalations. Its audience is platform engineers who build internal tooling.

## Title block

# Landing page: Schedules API

Audience: platform-engineers · Goal: get an API key · 2026-12-03 · Owner: Ines Duarte · Quiver: art_7e12c4 · Rubric score: 31/35 (8.9 of 10)

## 1. Brief

Short page. The action costs a visitor an email address and no card.

| Field | Value |
|---|---|
| Audience | platform-engineers: build and run the internal on-call tool for 50 to 500 engineers |
| Goal and primary action | Get an API key |
| Secondary action, if any | Read the quickstart (for visitors not ready to sign up) |
| Traffic source and its promise | Campaign "schedules-api-q1", LinkedIn post p1: "Your on-call rota should be an API call, not a spreadsheet." |
| Length choice and reason | Short: 380 words. No card, no meeting. |
| Baseline | Sign-up rate of the /overrides-api page, 28 days to 2026-11-30: 6.1% of views (get_content_metrics) |

## 2. Visitor and objections

The visitor clicked from a post about spreadsheets and has a rota in one. They are comparing "build it on our calendar" against "use an API".

| Rank | Objection in their words | Evidence | Answer | Section |
|---|---|---|---|---|
| 1 | "We can build this on Google Calendar in a week" | 7 of 11 interviews, research entry r-52 | Calendar has no escalation or override audit; the API stores both | Objections |
| 2 | "What happens to pages when your API is down?" | quote q-18 | Delivery does not depend on the schedule read; gap: no uptime figure on file | Objections |
| 3 | "How long to try it?" | r-52 | Quickstart is one request; measured in docs | How it works |

## 3. Page copy

### First screen

**Headline:** Your on-call rota, as an API call.
**Subhead:** Create schedules, overrides and escalations from code, so the rota stops living in a spreadsheet.
**Primary CTA:** Get an API key
**Proof line:** Used by the platform team at Marlowe Systems to route 1,900 pages in Q3.

### Problem

The rota is a spreadsheet. Someone swaps a shift in chat, the sheet is wrong by Friday, and the page goes to a person on holiday.

### How it works

1. Get a key. It arrives by email with a sandbox project.
2. Create a schedule with one request:

```bash
curl -X POST https://api.pagerline.example/api/schedules -H "Authorization: Bearer $PAGERLINE_KEY" -H "Content-Type: application/json" -d '{"name":"payments-primary","rotation":"weekly","members":["ines","tomas","akira"]}'
```

3. Read who is on call: `GET /api/schedules/payments-primary/oncall`.

The sample is from docs page /quickstart and marked verified against the 2026-11-30 docs.

### Objections

**"We can build this on a calendar in a week."** A calendar stores events. Pagerline also stores who overrode whom and when, and escalates when a page is not acknowledged. If you need neither, a calendar is enough.

**"What happens to pages when your API is down?"** The schedule read is cached at the delivery layer, so a pager delivers using the last known schedule.

### Final CTA

Get an API key. It arrives by email and works against a sandbox project.

## 4. Proof inventory

| Slot | Claim on the page | Source | Permitted use | Status |
|---|---|---|---|---|
| Figure | 1,900 pages routed in Q3 at Marlowe Systems | proofPoints: marlowe-pages-q3 | Landing pages, named | filled |
| Quote | Quote from a platform engineer on setup time | none on file | n/a | gap, task T-912 |
| Claim | The schedule read is cached at the delivery layer | docs: /reliability, "Delivery" | Landing pages | filled |
| Figure | Uptime of the schedule read | none on file | n/a | gap, task T-913 |

## 5. Find-ability and tracking

| Item | Value |
|---|---|
| Title tag (60 characters or fewer) | On-call schedules as an API \| Pagerline |
| Meta description (155 or fewer) | Create on-call schedules, overrides and escalations from code. Get an API key and read who is on call with one request. |
| URL slug | /schedules-api |
| One standalone sentence stating the offer and the audience | Pagerline's Schedules API lets platform engineers create and read on-call schedules, overrides and escalations from code. |
| Events | `lp_view`, `lp_cta_click`, `lp_submit` |
| UTM handling | Preserve `utm_*` into the key-request form as hidden fields |

## 6. Skipped options

| Option | Reason skipped |
|---|---|
| Headline "The smartest way to run on-call" | Not in customer language; r-52 uses "rota" and "swap" |
| A pricing section | The goal is a key, and pricing is on /pricing; the objections show no price concern |
| A demo video | None exists, and a demo request is a second goal |

## Open decisions

1. Publish the Schedules API page as drafted, with 2 proof gaps open? Recommend: no, fill T-912 and T-913 first. The page works without them, but objection 2 has no figure behind its answer.
2. Which headline? Recommend: "Your on-call rota, as an API call." It continues the post's promise word for word.
