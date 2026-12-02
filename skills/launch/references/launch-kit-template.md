# Launch kit template

The skeleton every run of `launch` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). Drafts built from merged changes follow [shipped-changes.md](shipped-changes.md); site launches also use [site-launch-qa.md](site-launch-qa.md). A section that does not apply to this launch says "Not applicable" and gives the reason.

## Title block

- **Purpose:** tells a reader in one glance what is launching, for whom and when.
- **Length:** 20 to 40 words.
- **Structure:** `# Launch kit: <launch>`, then one line: audience slug, date, launch date, launch size (major, medium, minor, new product), owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Readiness gate

- **Purpose:** the owner confirms the thing is worth launching before channel work begins.
- **Length:** 80 to 180 words.
- **Structure:** a table:

  | Test | Answer | Evidence |
  |---|---|---|
  | Simple: does it do one clearly defined thing? | | |
  | Lovable: would a target user choose it, not endure it? | | |
  | Complete: is that one thing a whole experience with no obvious gaps? | | |
  | Polishing past the bar (Stealth Mode)? | | |
  | Still adding scope ("Just One More Feature")? | | |

  then one line naming SLC (Simple, Lovable, Complete, Jason Cohen) as the middle path between a bare MVP and an everything-app, and the result: pass, or cut scope as stated.
- **Voice notes:** evidence is a link, a test result or a user quote. When the request describes pushed dates or private polishing, name the failure mode (Stealth Mode or "Just One More Feature") in the result line. A fail stops the kit at this section.

## 2. Size and channel plan

- **Purpose:** the owner agrees how much marketing the launch deserves and where it runs.
- **Length:** 150 to 350 words.
- **Structure:** the size decision in one line with its reason (major, medium or minor update, or new product), then the ORB table (Owned, Rented, Borrowed):

  | Channel | Type (owned, rented, borrowed) | Current size (source) | Action | Owner | Start date | Success measure |
  |---|---|---|---|---|---|---|

  with one to two owned channels, one to two rented platforms that drive back to owned, and borrowed opportunities each with a named person or outlet. Then `### Audience building before launch`: a table:

  | Action | Channel it grows | Lead time | Start date | Owner |
  |---|---|---|---|---|

- **Voice notes:** the size column uses the numbers the person gave ("Email, 500 subscribers") or "ask". Every rented or borrowed action ends in an owned capture (email signup, product signup). Borrowed and partner channels take time to build: their start dates sit weeks before launch day, with the lead time stated. Minor updates get a changelog entry and nothing larger. Releases are spaced against the content calendar.

## 3. Stage plan

- **Purpose:** a new-product launch owner sees the Five-Phase Launch Approach from internal testing to full launch; a feature or update owner sees the announcement framework.
- **Length:** 120 to 300 words.
- **Structure:** for a new product, a table:

  | Stage (internal, alpha, beta, early access, full launch) | Tactics | Goal | Exit check | Dates | Owner |
  |---|---|---|---|---|---|

  with dates that fit inside the person's launch window (a 6-week window gives each stage its week range). For a feature or update, `### Announcement framework`: the size (major, medium, minor) from "How to Prioritize What to Announce", the channels that size gets, the announcement tactics (space out releases, reuse high-performing tactics, keep engaging, signal active development) and the "You can now" lead line.
- **Voice notes:** every stage has at least one tactic. Early access names whether invites are throttled in batches or opened at once, with the reason.

## 4. Asset drafts

- **Purpose:** each channel owner has copy ready for approval.
- **Length:** 40 to 400 words per asset depending on channel.
- **Structure:** one block per asset, headed with the channel, with lines `Audience segment:`, `Lead line:`, `Body:`, `CTA and link with UTM:`, `Source of every claim:`.
- **Voice notes:** written as "You can now" statements from the shipped change; uses `brandVoice` and `customerLanguage`; never `wordsToAvoid`. Every claim traces to a merged change, `proofPoints` or a cited source. No invented metrics, customers or outcomes. Changes behind a flag, not deployed or not visible to users are left out.

## 5. Product Hunt kit

- **Purpose:** the launch owner prepares the listing and the day.
- **Length:** 150 to 300 words.
- **Structure:** a table:

  | Item (hunter, supporter list, community engagement, tagline, gallery, demo video, first comment, launch-day supporter activation, reply owners, post-day follow-up) | Draft or link | Owner | Due |
  |---|---|---|---|

  then one line: the preparation timeline, starting 2 to 4 weeks before launch day, with the before, on and after launch-day steps from the method.
- **Voice notes:** "Not applicable" when Product Hunt is not used, with the reason. The hunter and supporter network are built before launch day; on the day, supporters are activated with a direct message that asks for feedback, never upvotes. Every comment gets a reply from a named person.

## 6. Checklist

- **Purpose:** the team checks that each item is done.
- **Length:** 120 to 250 words.
- **Structure:** three tables, before launch, launch day and after launch, each with:

  | Item | Owner | Due | Done |
  |---|---|---|---|

- **Voice notes:** the launch day table is always present for a launch that has not happened. The after-launch table includes the onboarding email sequence, the roundup email, comparison pages, an interactive demo if used, feedback review and the next launch moment.

## 7. Measurement and learning

- **Purpose:** the owner knows what to compare and what to write down.
- **Length:** 80 to 180 words.
- **Structure:** a table:

  | Metric | Baseline (source) | Check date | Channel it judges |
  |---|---|---|---|

  then the line that records the result as a learning once the check date passes.
- **Voice notes:** signups and activations by channel, not impressions. Baselines are measured or marked "ask".

## 8. Recovery plan

- **Purpose:** after a launch that missed its target, the owner sees why and what to do next.
- **Length:** 150 to 350 words.
- **Structure:** "Not applicable" when the launch has not happened. Otherwise a diagnosis table:

  | Cause checked (pre-launch audience building, readiness gate, channel mix, launch-day engagement, post-launch follow-up) | Evidence (`get_campaign`, analytics, the person) | Verdict |
  |---|---|---|

  then a recovery table, one row per step, each becoming a `create_task`:

  | Step | Owner | Due | Success measure |
  |---|---|---|---|

- **Voice notes:** pre-launch audience building is checked first. Verdicts cite the campaign's results or say "not on file". Steps are concrete and dated inside 30 days.

## Open decisions

- **Purpose:** what a person has to choose before this kit is final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer. Every assumption the run made in place of a question ("Assumed: no hunter lined up") is listed here.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
