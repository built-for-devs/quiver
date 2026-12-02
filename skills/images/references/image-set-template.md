# Image set template

The skeleton every run of `images` fills. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the reader which item the images belong to and which template made them.
- **Length:** 20 to 40 words.
- **Structure:** `# Image set: <item title>`, then one line: content record or artifact link, date, template name, number of images, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. Images

- **Purpose:** whoever publishes the item attaches the right file to the right place.
- **Length:** 80 to 220 words, mostly table.
- **Structure:** a table, one row per image:

  | File | Format | Size | Headline | Alt text | Used for | Link |
  |---|---|---|---|---|---|---|

  Below the table, one line listing uses with no matching template size.
- **Voice notes:** headline is the exact text on the image. Alt text is 125 characters or fewer.

## 2. Template and fields

- **Purpose:** whoever re-renders the set can reproduce it.
- **Length:** 40 to 150 words.
- **Structure:** a table:

  | Template | Field | Value |
  |---|---|---|

  Fields as the adapter lists them: headline, label, logo variant, snippet, accent color.
- **Voice notes:** values are literal. A snippet field holds the real code.

## 3. Checks

- **Purpose:** shows each image passed the checks, or which failed and why.
- **Length:** 80 to 200 words, mostly table.
- **Structure:** a table, one row per image and check:

  | File | Check | Result | Measured |
  |---|---|---|---|

  Checks: headline fits, safe margin, contrast, logo clearance, file size, headline matches the item, snippet legible.
- **Voice notes:** results are pass or fail. "Measured" holds the number (contrast ratio, file size in KB).

## 4. Source of claims

- **Purpose:** shows each claim on an image traces to the item or a proof point.
- **Length:** 20 to 80 words.
- **Structure:** a table:

  | Text on the image | Where it comes from |
  |---|---|

- **Voice notes:** the source is the item paragraph or proof point id.

## Open decisions

- **Purpose:** what a person has to choose before the set is final.
- **Length:** 0 to 100 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
