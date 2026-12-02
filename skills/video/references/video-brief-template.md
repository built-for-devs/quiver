# Video brief template

The skeleton every run of `video` fills. Production detail sits in `product-demo-recording.md` (scripted in-app recording), `code-rendered-product-films.md` (films rendered from code over real UI), `ai-video-prompting.md` (generation prompts) and `edit-anatomy.md` (reverse-engineering an edit). Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the approver in one glance which video, for whom, where it lands and how long it runs.
- **Length:** 20 to 50 words.
- **Structure:** `# Video brief: <subject>`, then one line: audience slug, video type, platform, aspect ratio, length, date, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Goal

- **Purpose:** the approver checks that the video has one job and one measure.
- **Length:** 60 to 150 words.
- **Structure:** a short paragraph, then a table:

  | Item | Value |
  |---|---|
  | What the viewer should do after | |
  | The one message | |
  | Where it is published | |
  | How success is measured | |

- **Voice notes:** the message is one sentence in the audience's words.

## 2. Approach

- **Purpose:** the approver sees why this production method was chosen and which were skipped.
- **Length:** 100 to 250 words plus the table.
- **Structure:** a table comparing the approaches in the method (screen recording, programmatic, AI generation, AI avatar, editing or repurposing):

  | Approach | Fits this video because | Skipped because | Tool |
  |---|---|---|---|

  A line on one-off versus repeatable, and which tool pair (Hyperframes or Remotion) the team's existing stack points to.
- **Voice notes:** reasons name the constraint (product UI needs a recording, text needs overlays, the founder should be on camera). Must not pick a tool before the approach.

## 3. Script and beat sheet

- **Purpose:** the producer builds the video from one table.
- **Length:** 150 to 500 words plus the table.
- **Structure:** a table, one row per scene:

  | Scene | Seconds | Visual | Voiceover or caption | On-screen text | Source |
  |---|---|---|---|---|---|

  The first row is the hook: for social video, the first three seconds. Seconds total the stated length. `Source` is the content record, product flow or claim in section 5.
- **Voice notes:** `brandVoice`, `customerLanguage`, nothing from `wordsToAvoid`. Voiceover is spoken language, in short sentences. Text appears as programmatic overlays, never inside generated footage.

## 4. Assets and production steps

- **Purpose:** the producer knows what to gather and in which order to work.
- **Length:** 80 to 250 words plus the table.
- **Structure:** a table of steps:

  | Step | Tool or command | Input | Output | Owner | Due |
  |---|---|---|---|---|---|

  Steps follow the matching workflow in `SKILL.md` (product demo, explainer, batch social clips, personalized video).
- **Voice notes:** commands run as written. Local-app gotchas from the reference are listed when a recording is involved.

## 5. Claims and rights

- **Purpose:** the approver verifies what is shown and spoken, and who consented.
- **Length:** the table, plus 40 to 120 words.
- **Structure:** a table:

  | Item | Claim or asset | Source or consent | Status |
  |---|---|---|---|

  Covers every number, UI claim, customer name, quote, cloned voice, avatar likeness and stock or generated clip. `Status` is confirmed or open with the question.
- **Voice notes:** a cloned voice or likeness has a named person's consent. Product behavior is checked against the build or source. AI-generated clips are labelled as such.

## 6. Spend

- **Purpose:** the approver sees what the production costs before it runs.
- **Length:** 30 to 100 words plus the table.
- **Structure:** a table:

  | Item | Unit | Price source | Amount |
  |---|---|---|---|

  A line stating the total, or "not estimated" with what is needed to estimate it.
- **Voice notes:** prices come from the vendor's current page or the person, with the date read. Must not estimate from memory.

## 7. Quality checks and delivery

- **Purpose:** the reviewer approves the render against a fixed list.
- **Length:** 60 to 150 words.
- **Structure:** a checklist: captions on, aspect ratio per platform (9:16, 16:9, 1:1), peak-zoom frame checked for cropped product or logo, text legible at phone size, audio levels, export specs, thumbnail.
- **Voice notes:** each line is checkable by looking at the file.

## Open decisions

- **Purpose:** what a person has to choose before production starts.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
