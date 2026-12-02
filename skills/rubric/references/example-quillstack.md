# Example: launch-kit rubric for Quillstack

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Quillstack is an invented company: it generates API reference docs from OpenAPI files and hosts them, sold to API product teams. Its developer marketer, Ines Carvalho, ran `/artemis:rubric` for `launch-kit`, starting from the launch skill's shipped rubric. She cut two shipped dimensions (channel mix, visual assets: Quillstack launches in its changelog and newsletter only) and added "Migration path" from her answer to question 3: the launch she would never ship again told users about a breaking change in the fourth paragraph. Below is the file as saved to Quiver.

## Title block

```yaml
---
output_type: launch-kit
audience: api-product-teams
shipped: false
high: 8
low: 5
---
```

# Launch kit rubric

Workspace rubric for Quillstack, started from the launch shipped rubric, 2026-11-27.

## 1. Scoring instructions

Score each dimension 0 to 5 from the launch kit alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph.

## 2. Dimensions

### 1. Change first
**What's scored:** whether the announcement's first two sentences say what changed and for whom.

**Score guide:**
- 0 = The change is not stated in the first paragraph.
- 2 = The change is in the first paragraph but after company news or a scene-setting opener.
- 4 = The first two sentences state the change; who it is for comes in the third.
- 5 = The first two sentences state the change and the team it is for, with the feature's name as it appears in the product.

**Maps to:** First Impression.

### 2. Migration path
**What's scored:** whether a breaking or behaviour change is stated with what the reader must do and by when.

**Score guide:**
- 0 = A breaking change exists in the release notes and the kit doesn't mention it.
- 2 = The breaking change is mentioned below the third paragraph, or without the action needed.
- 4 = The change and the action are in the first three paragraphs; the deadline is missing.
- 5 = The change, the exact action (config key or command) and the date are in the first three paragraphs, linked to the upgrade guide.

**Maps to:** Adoption.

### 3. Runnable example
**What's scored:** whether the reader can try the change from the kit alone.

**Score guide:**
- 0 = No example, config or command.
- 2 = An example appears but uses a placeholder or a flag the kit never explains.
- 4 = The example runs as written; expected output isn't shown.
- 5 = The example runs as written against the public sample spec and shows the rendered result.

**Maps to:** First Value.

### 4. Claims match the release
**What's scored:** whether every capability claim matches the release notes and context `proofPoints`.

**Score guide:**
- 0 = A claim contradicts the release notes.
- 2 = A claim goes beyond the release notes ("works with every OpenAPI file").
- 4 = Every claim matches; one number has no source link.
- 5 = Every claim matches the release notes, and every number links to its source.

**Maps to:** Cross-cutting.

### 5. Channel fit
**What's scored:** whether the changelog entry and the newsletter section each fit their channel.

**Score guide:**
- 0 = The newsletter section is the changelog entry pasted.
- 2 = Both exist; one ignores its channel's length (changelog over 250 words, newsletter over 120).
- 4 = Both fit their length; the newsletter section lacks the single link.
- 5 = Changelog entry complete for an integrator, newsletter section under 120 words with one link to it.

**Maps to:** Discovery.

### 6. Voice
**What's scored:** whether the kit reads as Quillstack's `brandVoice`: plain, second person, numbers before adjectives.

**Score guide:**
- 0 = Marketing register throughout; adjectives carry the claims.
- 2 = Plain in the changelog, promotional in the newsletter.
- 4 = Plain throughout; one sentence leans on an adjective where a number exists.
- 5 = Plain, second person, every claim carried by a number, a command or a named capability.

**Maps to:** Cross-cutting.

## 3. Total

6 dimensions, 30 points.

## 4. Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- The first sentence names the change and the second shows it in a code block that runs as written.
- A breaking change is in the title and links to the upgrade guide.

## 5. Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Mentions a breaking change after the third paragraph.
- Names a customer without a signed approval in research.

## 6. Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on the example, weak on the migration path"), and which one dimension to fix first. When Migration path scores 2 or lower, name it first whatever else scores, because a missed breaking change costs support tickets.

## Open decisions

1. Should Channel fit apply when a launch skips the newsletter? Recommend: score it on the changelog only and say so in the shape paragraph.
2. Raise `high` to 9 for launches with a breaking change? Recommend: no; the sure-no line on breaking changes already routes those to a decision.

Score against the rubric rubric: 27/30 (9.0/10). Lowest: Journey mapping 4, because Voice and Claims are both Cross-cutting. Ines answered yes to "Save this as the workspace's rubric for launch-kit?" and it was saved as `Rubric: launch-kit` with `save_artifact(type: "rubric")`.
