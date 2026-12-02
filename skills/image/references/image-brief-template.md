# Image brief template

The skeleton every run of `image` fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). Prompt structure and model notes come from [ai-image-prompting.md](ai-image-prompting.md).

## Title block

- **Purpose:** tells a reader in one glance what images this covers and where they go.
- **Length:** 20 to 40 words.
- **Structure:** `# Image brief: <subject>`, then one line: audience slug, date, number of images, owner, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Placement and specs

- **Purpose:** the producer knows the exact size, format and display context for each image.
- **Length:** 60 to 180 words.
- **Structure:** a table, one row per image:

  | Image | Type (blog hero, social graphic, mockup, banner, brand asset, OG) | Placement | Dimensions and aspect ratio | Format | Display size and safe zone |
  |---|---|---|---|---|---|

- **Voice notes:** dimensions are checked against the platform's current spec and the date checked is stated for any platform that changes them. Banners name the area an avatar or crop will cover.

## 2. Approach

- **Purpose:** the owner agrees how each image is made and why.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Image | Approach (AI generation, AI editing, design tool, screenshot plus overlay, stock) | Tool | Why | Options rejected and why |
  |---|---|---|---|---|

- **Voice notes:** product UI is always a real screenshot. Logos are placed from files. Model names and prices appear only with the date they were checked; no ranking of models, only the reason this one fits the brief.

## 3. Prompt, text and alt text

- **Purpose:** the producer runs the prompt and the editor checks the words in the image.
- **Length:** 40 to 120 words per image.
- **Structure:** a table:

  | Image | Prompt (subject, setting, style, lighting, composition, technical) | Text in the image | Alt text | Reference images |
  |---|---|---|---|---|

- **Voice notes:** every prompt states aspect ratio and style direction. Text in the image is short, uses `wordsToUse` where it fits and never `wordsToAvoid`; anything longer than a short headline is an overlay added after generation. Alt text describes the image and is not stuffed with keywords.

## 4. Optimization and tags

- **Purpose:** the developer ships the image without hurting page speed or previews.
- **Length:** 60 to 160 words.
- **Structure:** a checklist with a status per item:

  | Item | Value | Done |
  |---|---|---|
  | Format and fallback | | |
  | Target file size | | |
  | Width and height attributes | | |
  | Lazy loading (below the fold) | | |
  | OG and Twitter card tags (when the image is a preview) | | |

- **Voice notes:** the OG tags are given as the exact HTML for the page. Compression commands are given only if they run as written.

## 5. Review and files

- **Purpose:** the reviewer checks the result against the brief and finds the files.
- **Length:** 60 to 150 words.
- **Structure:** a table:

  | Image | File URL | Checked at display size | Real UI only | Brand colors and logo from files | No wordsToAvoid | Reviewer |
  |---|---|---|---|---|---|---|

- **Voice notes:** a row is complete only when each check is yes or a stated exception.

## Open decisions

- **Purpose:** what a person has to choose before these images are final.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
