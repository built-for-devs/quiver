# Example: Attribution readout for Mossfield Data

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Mossfield Data is an invented company that sells a data pipeline testing tool, self-serve with a sales assist above a usage threshold.

## Title block

# Attribution readout: where the $24,000 monthly program budget goes

Audience: data-engineers · 28 days to 2026-09-14 · Owner: Priya Anand (demand gen) · Business type: self-serve with sales assist · Quiver: artifact link added on save

## 1. The question

Priya Anand and Dana Whitcombe decide whether to keep $9,000 a month on Google Ads search or move it to sponsorships in podcasts and community newsletters. The choice depends on which channels create qualified trials and which only collect them.

## 2. Source of truth

Qualified trials are counted in the CRM, where a trial becomes qualified when the workspace runs 10 pipeline tests.

| Conversion | System | Definition | Count for the period |
|---|---|---|---|
| Qualified trial | CRM | 10 pipeline tests run inside 14 days of signup | 61 |

## 3. What each source says

| Channel | Platform-reported | Web analytics | CRM | Self-reported | Our read |
|---|---|---|---|---|---|
| Google Ads search | 38 (30-day click window) | 22 | 19 | 18% | Platform claims about twice what the CRM first touch shows; the click-and-view window explains part, branded queries explain part |
| LinkedIn Ads | 29 (view-through included) | 8 | 9 | 11% | Click-based sources agree on 8 to 9; the view-through claim is not verifiable |
| Newsletter sponsorships | Not applicable | 9 | 7 | 14% | Sources agree within 2 |
| Podcast sponsorship | Not applicable | 0 | 0 | 20% | No tracked touch; invisible to every system |
| Community and word of mouth | Not applicable | 0 | 0 | 25% | No tracked touch; invisible to every system |
| Direct, organic and other | Not applicable | 22 | 26 | 11% | Holds the untracked touches above |
| **Total** | 67 claimed | 61 | 61 | 44 answers | Platforms claim 67 against 61 verified |

Direction agrees: Google search and newsletters are up on every tracked source. Survey shares are from 44 of 61 trial owners and are discounted: 45% naming podcasts or community is evidence of awareness, not a claim that those channels earned 45% of the 61.

## 4. Model comparison

| Channel | First-touch (CRM) | Last non-direct (analytics) | Position-based | Gap and reading |
|---|---|---|---|---|
| Google Ads search | 19 | 22 | 21 | Search closes more than it opens |
| LinkedIn Ads | 9 | 8 | 8 | Models agree |
| Newsletter sponsorships | 7 | 9 | 8 | Sponsorships both open and close |
| Direct, organic and other | 26 | 22 | 24 | The largest first-touch bucket, which no model explains |

## 5. Blind spots

| Blind spot | Share of conversions | What was checked | Reading |
|---|---|---|---|
| Direct | 17 of 61 first touches (28%) | Existing-customer logins and referrer loss | 6 are existing-customer colleagues; 11 are unexplained |
| Branded search | 5 of the 19 Google first touches | Query report, brand against non-brand | A quarter of search credit is demand created elsewhere |
| Dark social | Not measurable | Survey | 25% name community or word of mouth |
| AI assistants | 3 referrals from named assistants | Referrer rule in analytics | A floor, since most assistant-led visits arrive as direct |

The evidence supports a top of funnel that works and a last click that hides it.

## 6. Confidence and gaps

| Claim | Confidence | Basis | What would raise it |
|---|---|---|---|
| Qualified trial count is 61 | High | CRM, one definition | Not applicable |
| Google search is over-claimed by about half in platform reporting | Medium | Platform 38 against CRM 19 and analytics 22 | Branded split of the 38 |
| Podcasts drive qualified trials | Low | 20% of 44 answers, no tracked touch | The test in section 7 |

## 7. Recommendation

Keep Google Ads search at $9,000 and cap new spend there; move none of it on survey evidence alone. Confidence: medium. The disagreement between survey and tracking is about podcasts, and an on/off test settles it.

| Test | Channel | Design | Metric | Owner | What each result would mean |
|---|---|---|---|---|---|
| Podcast on/off | Podcast sponsorship | Pause 2 of 4 shows for 4 weeks; give each show a vanity URL and promo code | Qualified trials from direct and organic, paused against running shows | Priya Anand | A drop of 3 or more qualifies the survey signal; no drop sends the budget back to search |

Skipped: a geo holdout, because the audience is not geographically concentrated. A marketing mix model, because there are fewer than two years of weekly data.

## 8. Build track

Interpretation only.

## Open decisions

1. Add a required "how did you hear about us" field with a free-text option to the trial form? Recommend: yes, it is the only way to see the podcast and community touches.
2. Run the podcast test on 2 shows or all 4? Recommend: 2, so the other 2 serve as the comparison.
