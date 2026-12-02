# Video summary template

The skeleton every watch-video summary fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do). Transcript mode fills the title block, metadata, TL;DR and transcript only.

## Title block

- **Purpose:** the reader knows which video, at which depth, and when it was watched.
- **Length:** 10 to 30 words.
- **Structure:** `# Summary: <title>`, then one line: source URL or file, duration, watched date, mode.
- **Voice notes:** values only.

## 1. Metadata

- **Purpose:** enough to find and cite the video.
- **Length:** 4 to 7 lines.
- **Structure:** uploader or channel, upload date, chapters (or "none"), transcript source (platform, MLX-Whisper, whisper.cpp), word count.
- **Voice notes:** the transcript source is always stated.

## 2. TL;DR

- **Purpose:** what the video shows or argues, in one read.
- **Length:** 40 to 100 words.
- **Structure:** two to four sentences.
- **Voice notes:** what is in the video, not an opinion of it.

## 3. Key moments (visual and multimodal)

- **Purpose:** the reader can jump to what matters.
- **Length:** 3 to 15 bullets.
- **Structure:** `<hh:mm:ss>: <one line of what is on screen and said>`.
- **Voice notes:** every moment backed by a frame or the transcript at that time.

## 4. Action items flagged

- **Purpose:** items to turn into Quiver tasks.
- **Length:** 0 to 8 bullets.
- **Structure:** `<item> [timestamp]`.
- **Voice notes:** "none" when none.

## 5. Decisions flagged

- **Purpose:** routing to `decide`.
- **Length:** 0 to 5 bullets.
- **Structure:** `<decision> [timestamp]`.
- **Voice notes:** a decision made or raised in the video, not one the summary invents.

## 6. Quotes worth keeping

- **Purpose:** verbatim lines to cite in posts, talks and research.
- **Length:** 0 to 8 bullets.
- **Structure:** `"<verbatim>" [timestamp]`.
- **Voice notes:** verbatim from the transcript, always with a timestamp.

## 7. Open questions

- **Purpose:** what the video raised and did not answer.
- **Length:** 0 to 5 bullets.
- **Structure:** bullets.
- **Voice notes:** questions, not critique.

## 8. Multimodal observations (multimodal only)

- **Purpose:** delivery, pacing, visual style and audio, for brand audits, ad reviews and talk reviews.
- **Length:** 4 to 8 bullets.
- **Structure:** bold label, then the observation with a timestamp where it applies.
- **Voice notes:** observable facts; the use case decides which labels appear.

## 9. Transcript (transcript mode, or linked)

- **Purpose:** the full words for search and citation.
- **Length:** the transcript.
- **Structure:** cleaned paragraphs; over 100,000 characters it is its own artifact (output type `video-transcript`, `video-transcript-template.md`) and this section holds its link.
- **Voice notes:** no edits beyond caption cleanup.
