# Video transcript template

The skeleton for a transcript too long to sit in the summary, output type `video-transcript`. When the cleaned transcript is longer than 100,000 characters, `watch-video` saves it as its own artifact in this shape. The summary links it from section 9, and the transcript links the summary from its title block, added by the `update_artifact` call that adds the summary's `url`. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** the reader knows which video the words come from and where its summary is.
- **Length:** 10 to 40 words.
- **Structure:** `# Transcript: <title>`, then one line: source URL or file, duration, transcript source (platform captions, Whisper), watched date, and the summary artifact's `url`, from the `update_artifact` call that adds it.
- **Voice notes:** values only.

## Full transcript

- **Purpose:** the full words, for search and citation by timestamp.
- **Length:** the transcript.
- **Structure:** cleaned paragraphs, each opening with its start timestamp in `[hh:mm:ss]` form; speaker names where the source gives them.
- **Voice notes:** no edits beyond caption cleanup. Gaps the source dropped are marked `[inaudible hh:mm:ss to hh:mm:ss]`, never filled.
