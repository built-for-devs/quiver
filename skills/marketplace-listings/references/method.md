# Method detail

## Marketplace scoring

| Dimension | 0 | 3 | 5 |
|---|---|---|---|
| Audience presence | no evidence the audience uses it | one source says some do | research quotes or competitor records show regular use |
| Product fit | platform does not accept this kind of product | accepted with a workaround | a native category exists |
| Effort | review plus fees plus compliance forms | review only | self-serve listing |
| Discovery | listings are found only by direct link | internal search exists | search, categories or featured slots bring buyers, as reported |

Effort is scored inversely: low effort scores high. Evidence goes in a column beside each number: the research entry, the competitor record or the person's statement. A candidate with a 0 on presence or fit is skipped regardless of the sum.

Worked example: a CI marketplace scores presence 5 (four research quotes), fit 5, effort 3 (review, no fees), discovery 3. Sum 16 of 20. A cloud provider marketplace scores presence 2, fit 4, effort 1 (security questionnaire, revenue share), discovery 4. Sum 11, listed as a skipped option because presence is low and effort is high.

## Facts sheet

| Field | Value | Source |
|---|---|---|
| Name | | context |
| One-line description | at most one sentence, the job first | `positioningStatement` |
| Category | | `productCategory` |
| Pricing line | as published | pricing page |
| Supported platforms | | docs |
| Support, docs, changelog URLs | | the person |
| Allowed claims | up to five, each tied to a source | `proofPoints` |

Every listing field is derived from this sheet. A claim not in the sheet does not appear in any listing.

## Field fitting

When the person gives a limit, write to it and show `(n/limit)` beside the field. When they do not, use the template defaults: title 60 characters, short description 140 characters, long description 300 to 500 words, and mark each as unconfirmed. Screenshots: name the screen, the state it shows and a caption of at most 12 words.

## Refresh comparison

| Field | Listing says | Facts sheet says | Status |
|---|---|---|---|
| Pricing | | | current, stale or missing |

A field is stale when the facts sheet changed after the listing's last-written date, or when the listing makes a claim no longer in `proofPoints`.
