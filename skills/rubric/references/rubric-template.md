# Rubric template

The skeleton of every rubric this skill writes. It is the file format of `skills/_template/references/deliverable-rubric.md`; scorers parse it, so the headings and their order are fixed. Each section has **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells a scorer which output type, audience and thresholds this rubric is for.
- **Length:** 20 to 60 words.
- **Structure:** YAML frontmatter with exactly `output_type`, `audience`, `shipped`, `high`, `low`; then `# <Deliverable> rubric`; then one line naming where the rubric came from ("Workspace rubric for <workspace>, started from the <skill> shipped rubric, <YYYY-MM-DD>.").
- **Voice notes:** `output_type` equals the skill's `artemis-output-type`; `shipped: false` for a workspace rubric.

## 1. Scoring instructions

- **Purpose:** tells the scorer how to compute the total and the routing score.
- **Length:** 30 to 70 words.
- **Structure:** one paragraph: score each dimension 0 to 5 from the output alone, add the total, the routing score is `total / max * 10` compared with `high` and `low`, then write the shape paragraph.
- **Voice notes:** copy the template's paragraph; change nothing but the deliverable name.

## 2. Dimensions

- **Purpose:** the scorer judges each property of the output the same way every time.
- **Length:** 80 to 160 words per dimension; four to eight dimensions.
- **Structure:** `## Dimensions`, then per dimension:

  `### <n>. <Name>`
  `**What's scored:** <the property>.`
  `**Score guide:**` with four lines `- 0 =`, `- 2 =`, `- 4 =`, `- 5 =`
  `**Maps to:** <journey stage, AARRR stage or Cross-cutting>.`

- **Voice notes:** every level describes what a reader sees in the output; no "good", "strong", "clear" without a concrete description.

## 3. Total

- **Purpose:** gives the scorer the maximum.
- **Length:** 5 to 15 words.
- **Structure:** `## Total`, then `<n> dimensions, <max> points.`
- **Voice notes:** none beyond the numbers.

## 4. Sure yes

- **Purpose:** lines that move an output on whatever the total.
- **Length:** 20 to 80 words.
- **Structure:** `## Sure yes`, the lead line "Any one of these present means the output is good enough to move on whatever the total:", then two to four bullets.
- **Voice notes:** each bullet checkable in the output alone.

## 5. Sure no

- **Purpose:** lines that make an output an automatic low.
- **Length:** 25 to 90 words.
- **Structure:** `## Sure no`, the lead line "Any one of these present means the output is an automatic low:", then the two standard bullets ("Uses a word from `wordsToAvoid`." and "States a figure, customer or quote not in context, research or a cited source.") and one or two specific to the output type.
- **Voice notes:** never drop the two standard bullets.

## 6. Shape

- **Purpose:** tells the scorer what summary paragraph to write.
- **Length:** 30 to 70 words.
- **Structure:** `## Shape`, then the instruction: two to four sentences naming where strengths and gaps cluster and which one dimension to fix first, with any output-specific pairing to look for.
- **Voice notes:** an instruction to the scorer, not a description of a score.

## Open decisions

- **Purpose:** what the person still has to settle before the rubric is saved. Shown in the session, not saved in the rubric file.
- **Length:** 0 to 100 words.
- **Structure:** a numbered list, one decision per line, each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
