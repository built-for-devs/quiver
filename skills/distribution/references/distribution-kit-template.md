# Distribution kit template

The skeleton every run of `distribution` fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the approver which post, for whom, with how many drafts.
- **Length:** 20 to 40 words.
- **Structure:** `# Distribution kit: <post title>`, then one line: audience slug, live URL, date, owner, Quiver artifact link, number of drafts.
- **Voice notes:** no tagline, no adjectives.

## 1. The post

- **Purpose:** the approver sees what is being promoted and the finding every draft carries.
- **Length:** 50 to 120 words.
- **Structure:** a table, then the finding in one sentence:

  | Field | Value |
  |---|---|
  | Title | the post's title |
  | Live URL | the URL, without UTMs |
  | Published | date |
  | Campaign | campaign slug or post slug |
  | Evidence | the post's strongest source id |

- **Voice notes:** the finding is a sentence a reader would repeat, in the post's own words.

## 2. Channels

- **Purpose:** the approver sees why each channel is in or out.
- **Length:** 80 to 250 words.
- **Structure:**

  | Channel | Kept or skipped | Why | Account | Angle |
  |---|---|---|---|---|

- **Voice notes:** the Why column cites the audience entry, a research id or memory; "standard channel" is not a reason.

## 3. Drafts

- **Purpose:** the approver reads each draft as the audience would, and the poster copies it.
- **Length:** the range for each channel in `references/method.md`; 100 to 900 words in all.
- **Structure:** one subsection per kept channel: `### <channel> (decision <id>)`, the draft text in a quote block, then one line: character or word count, claims used (post evidence ids), disclosure line used, if any.
- **Voice notes:** texts differ across channels; one link per draft; no claim outside the post and `proofPoints`.

## 4. Links

- **Purpose:** the poster copies the right tracked URL.
- **Length:** 40 to 200 words.
- **Structure:**

  | Channel | utm_source | utm_medium | utm_campaign | utm_content | Full URL |
  |---|---|---|---|---|---|

- **Voice notes:** values lowercase with hyphens; one row per draft.

## 5. Skipped

- **Purpose:** the approver sees what was left out and can overrule it.
- **Length:** 0 to 100 words.
- **Structure:** a list of channels with the reason for each.
- **Voice notes:** leave the section out when nothing was skipped.

## Open decisions

- **Purpose:** what a person has to choose before the kit is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
