# Method detail

## Field list

Only these fields are collected. Each carries its source, the date read and a confidence label.

| Field | Meaning | Allowed sources |
|---|---|---|
| Company name | Legal or trading name | Company site, public registry, Treg when connected |
| Company what-it-does | One sentence | Company site |
| Company engineering size | A band, as published | Company site, public job listings count, Treg |
| Company stage | Funding stage as announced | Company announcement, Treg |
| Role | Title as the person published it | Company team page, public GitHub bio, speaker page |
| Seniority | Individual contributor, lead, manager or executive | Stated in the title only |
| Stack | Languages and tools | Public repositories, the person's own posts |
| Public footprint | Up to 3 items: repository, talk, post | Public URLs |
| Country | Country only, when the person states it | Public profile |
| Fit | Strong, partial, weak or unknown, with reasons | Derived from the above and the audience entry |

## Confidence labels

| Label | Meaning |
|---|---|
| confirmed | Two independent sources agree, or the source is first-party (the person's own site or the company's team page) |
| single source | One public source |
| inferred | Derived from other fields; the inference is stated |

An inferred field is shown in italics with the inference: "stack: Go (inferred from 6 of 8 public repositories)".

## Never collected

- Home address, personal phone number, personal email other than the one supplied.
- Family, relationship status.
- Health, politics, religion.
- Age, gender, ethnicity, nationality, or any inference of them.
- Personal or private social accounts, or anything behind a login.
- Precise location.
- Salary or compensation.

## Fit read

| Fit | When |
|---|---|
| Strong | Role, stack and company size all match the audience entry, each with a source |
| Partial | Two of three match, or all three match with an inferred field |
| Weak | One or none match |
| Unknown | Fewer than two fields have a source |

Write the reasons as short clauses: "Role matches (platform engineer, team page). Stack matches (Go and Terraform, repositories). Company size unknown."

## Input cleaning

| Input | Treatment |
|---|---|
| Duplicate email or domain | Merged, counted |
| Role mailbox (`info@`, `support@`, `hello@`) | Company only, no person |
| Free-mail domain | Person only, no company |
| Malformed address | Listed under gaps |
| More contacts than the batch size | The first batch is processed; the rest are listed as not run |

## Treg cap

Paid lookups require the per-run cap in the workspace's `integrations` config. The run counts calls as it goes and stops before the cap. The coverage line states calls made and the cap.

## Retention

The person chooses how long profiles stay in the workspace. The handling section states it. The artifact holds personal data from public sources and nothing else.
