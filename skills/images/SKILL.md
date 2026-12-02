---
name: images
description: "When the person wants cover images, social images or link-preview cards made from the brand template for a post, launch or page. Also use when they say 'make a cover image', 'og image for this post', 'social image for the launch', 'image set for this article', 'cover for the changelog', or casually 'need an image for this post'. For brand rules, see brand-guidelines. For illustrations or video, this skill does not apply."
metadata:
  artemis-inputs: "the content item or artifact the images are for, formats (optional), headline override (optional)"
  artemis-reads: "positioning, voice, proof"
  artemis-pulls: "content, artifacts"
  artemis-writes: "artifact, decision"
  artemis-adapters: "images"
  artemis-output-type: "image-set"
  artemis-public: "false"
  artemis-decision: "none"
---

# Images

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: `positioningStatement` and `messagingPillars` (what a headline may claim), `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints` (any figure on an image must be one).
2. **The item.** `get_content` for the post, changelog entry or page the images are for (title, summary, body, type). For an artifact that isn't a content record, `get_artifact`. `list_content` when the person names the item loosely ("the webhooks post").
3. **Brand rules.** `list_artifacts` for the workspace's `brand-guidelines` artifact (tag `brand-guidelines`): colors, type, logo clearance, rules for code images. When none exists, the template's own fields and rules from the images adapter are the brand rules, and the coverage line says so.
4. **Adapter.** The workspace's `images` adapter: it lists the brand templates, their sizes and fields, and renders from a template. When it returns no template, stop at method step 2 and say: "This step needs a brand template in the images adapter. Add one (logo, colors, type, headline field) and run again."
5. **Memory.** `recall(query: "images and covers", scope: "me")` and `recall(query: "images and covers", scope: "workspace")` when the memory tools exist.
6. **Rubric.** `get_rubric(output_type: "image-set")`. When the workspace has none, offer the shipped one in `references/image-set-rubric.md`.
7. **Questions.** Ask only what the item and the adapter don't answer: which formats, and whether the headline should differ from the title. Confirm what the item says: "The post is titled 'Why your migration locks the table'. Use that as the headline?"

## Method

Load `references/method.md` for the format list, headline rules, the contrast check and alt text rules.

1. **Read the item.** Pull the title, the one claim the piece makes, and any code that shows the point. The image says what the item says and nothing more.
2. **List what the template can do.** Call the adapter for the template names, sizes and fields. The formats offered are the template's sizes; add none the template lacks. For each requested use (blog cover, link-preview card, social square, wide social), pick the size the template lists for it. A use with no matching size is reported as not covered.
3. **Write the headline.** At most 8 words, taken from the item's title or claim with words removed, never added. It must be true on its own: no figure that isn't in `proofPoints` or the item; no word from `wordsToAvoid`; prefer `wordsToUse`. When the title is longer than the field fits, cut by removing modifiers, then clauses, and keep the verb.
4. **Pick the supporting element.** Template options are a logo, a category label, and optionally a code snippet. A snippet is real code from the item: at most 8 lines, at most 60 characters a line, and it must run or be valid on its own.
5. **Render each size** through the adapter with the template name and fields. Name the files `<slug>-<format>.png`, where the slug is the item's slug in lowercase kebab-case.
6. **Check each render.** Open it and run the checks in method.md: headline fits with no truncation or overflow, text sits inside the safe margin, contrast of text on its background is at least 4.5 to 1, logo clearance follows the template, file size is under the limit, the headline matches the item's claim, any snippet is legible at the smallest display size. A failing check gets one fix and one re-render; a second failure is recorded in the Checks table as failed.
7. **Write alt text** for each image: what the image says, in 125 characters or fewer, no "image of".
8. **Save the set** as one artifact with the file links, headline, alt text and checks.

## Output

- **Deliverable.** Follows `references/image-set-template.md`, every section in order and within its word range. Match the specificity of `references/example-tidemark.md`, not its sizes, lengths or headline.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Image set: <item title> <YYYY-MM-DD>", skill_used: "artemis:images", tags: ["artemis", "images", "<item slug>"])`. A same-day rerun for the same item uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** No decision when the score is at or above the high line and every check passed. Otherwise one `answer` decision naming the lowest dimension: "The Tidemark set scored 6 of 10 and the 1080 square failed the contrast check. Which background color from the brand guidelines should the square use?" Nothing is posted: the person attaches the images to the content record.

```json
{
  "type": "answer",
  "question": "The Tidemark set scored 6 of 10 and the 1080 square failed the contrast check. Which background color from the brand guidelines should the square use?",
  "summary": "Headline text on the lime accent measures 2.9 to 1. The guidelines list two darker accents.",
  "artifact_id": "a_90be41",
  "evidence_url": "https://app.quiver.example/artifacts/a_17c3d0",
  "recommend": "the dark navy accent",
  "reason": "It is the only listed accent that passes 4.5 to 1 with white text.",
  "score": 6,
  "action": { "skill": "images", "params": { "step": "rerender", "item": "why-your-migration-locks-the-table", "format": "social-square" } }
}
```

End the run with the artifact link, a coverage line (template used, brand guidelines found or not, formats not covered), the score and the decision when there is one.

## Pitfalls

- A headline that says more than the post. Cut words; never add claims.
- A figure on an image that is not a proof point.
- Code in an image that has a typo or doesn't run. Paste it from the post.
- Light text on a light accent color. Run the contrast check, not an eye test.
- Sizes the template doesn't list, produced by stretching an existing render.
- No alt text. Every image gets it.
- Faces, screenshots of customer data, or customer logos with no consent record.

## Related

- `artemis:brand-guidelines`: where the colors, type and logo rules come from.
- `artemis:content-draft`: the post the images are made for.
- `artemis:distribution`: per-channel drafts that use the social sizes.
- `artemis:launch`: launch posts that need a full set.
