# Method detail

## Scorecard

Each criterion 0 to 5. Total out of 20. Shortlist at 14 or more, at most eight.

| Criterion | 0 | 2 | 4 | 5 |
|---|---|---|---|---|
| Audience match | No evidence the audience reads them | Creator describes readers who fit the role but nothing else | Creator's described readers fit role and problem | The audience says they read them (a research entry or quote) and the creator's readers fit |
| Evidence quality | No published numbers | One published number, older than 12 months | Published count and one more figure, within 12 months | Published count, engagement or open figure and geography, within 12 months, plus Treg data when connected |
| Format fit | Format does not match the goal | Format fits awareness only | Format fits the goal (a dedicated send for trials) | Format fits and the creator has run developer-tool sponsorships with a visible call to action |
| Price clarity | No price, no way to ask | Price on request, contact known | Price published for one format | Price published for each format, with terms |

## Number rules

| Rule | Detail |
|---|---|
| Source | A URL or a document name, such as "media kit PDF, page 2" |
| Date read | The day the number was read, in ISO form |
| Label | `published` for the creator's own number; `Treg` for adapter data |
| Age | A media kit older than 12 months is flagged "old" and scores 2 at most on evidence quality |
| Missing | Written as `none published`, never estimated |

## Price per 1,000

Formula: price in the creator's published currency divided by (published count divided by 1,000).

Worked example. A newsletter publishes 12,400 subscribers (media kit, read 2026-11-30) and a dedicated-send price of 1,800 USD. Price per 1,000 subscribers is 1,800 / 12.4 = 145 USD. State it as "145 USD per 1,000 published subscribers"; it says nothing about opens.

## Pitch form

| Part | Content | Length |
|---|---|---|
| Opening | Who is writing and for which company; why their readers (from the evidence) | 1 to 2 sentences |
| What we offer | What the product does for their readers, from `positioningStatement` and `proofPoints` | 2 sentences |
| The ask | Rates, availability, formats, and the audience data they share with sponsors | 1 to 2 sentences |
| Link | One link, no tracking | 1 |

Total 80 to 140 words. No price offered, no flattery, no claim not in `proofPoints`.

## Tracking

Each placement gets a dedicated URL: `utm_source` is the creator slug, `utm_medium` is `sponsorship`, `utm_campaign` is the campaign slug, `utm_content` is the format (`dedicated-send`, `video-read`). Measure what the goal says (sign-ups, trials) from the UTM campaign in analytics after the placement runs.

## Disclosure

Ask each creator how sponsored content is labeled. Record the answer. The brand does not ask for sponsored content to look unsponsored.
