---
output_type: image-brief
audience: any
shipped: true
high: 8
low: 5
---

# Image brief rubric

Shipped default. A workspace saves this with `/artemis:rubric` and edits it from there. The saved copy in Quiver wins over this file.

Score each dimension 0 to 5 from the deliverable alone. Add up the total. For routing, the score out of 10 is `total / max * 10`, compared against `high` and `low` above. Then write the shape paragraph. Dimensions come from the method in `SKILL.md`: choosing an approach, the prompt formula, the workflows by image type, optimization and the common mistakes.

## Dimensions

### 1. Approach fit
**What's scored:** the production approach suits the image: generation for original heroes and scenes, design tools for templated and brand-exact work, real screenshots for product UI, designers for logos.

**Score guide:**
- 0 = one approach for every image, or AI generation of product UI
- 2 = approaches chosen without reasons
- 4 = approach and reason for each image
- 5 = plus the rejected options and why, and a template route when the image repeats

**Maps to:** First Impression.

### 2. Specs
**What's scored:** exact dimensions, aspect ratio, format and safe zone per placement.

**Score guide:**
- 0 = no sizes
- 2 = sizes for some placements, no safe zones
- 4 = sizes and ratios for all, safe zones for banners
- 5 = plus the check date for platform specs and display-size notes

**Maps to:** Discovery.

### 3. Prompt quality
**What's scored:** prompts follow subject, setting, style, lighting, composition and technical detail, with aspect ratio and style direction.

**Score guide:**
- 0 = a vague phrase ("a business image")
- 2 = subject and style only
- 4 = all six parts and an aspect ratio
- 5 = plus reference images where the tool takes them and one stated variation to try

**Maps to:** Cross-cutting.

### 4. Text in images
**What's scored:** text is short, legible at display size, in the brand's voice, and added by overlay when longer than a short headline.

**Score guide:**
- 0 = long text left to a generation model
- 2 = text specified without a legibility check
- 4 = short text from voice fields, overlay for the rest
- 5 = plus a display-size check recorded in the review table

**Maps to:** First Impression.

### 5. Brand fit
**What's scored:** colors, type, logo placement and visual style come from the workspace's brand guidelines and files.

**Score guide:**
- 0 = no brand reference
- 2 = brand named in general terms
- 4 = colors and type cited from the guidelines
- 5 = plus the logo placed from files and a statement of what to do when the guidelines have a gap

**Maps to:** Cross-cutting.

### 6. Optimization and delivery
**What's scored:** format with fallback, file size, explicit dimensions, lazy loading, alt text and preview tags.

**Score guide:**
- 0 = none
- 2 = format or size only
- 4 = format, size, dimensions and alt text
- 5 = plus exact OG and Twitter card HTML, lazy loading and a runnable compression command

**Maps to:** Adoption.

### 7. Truthfulness and review
**What's scored:** images do not show interfaces, results or customers that do not exist; a review table checks each image.

**Score guide:**
- 0 = invented UI or claims in an image
- 2 = no review step
- 4 = a review table with checks
- 5 = every check passed or has a stated exception, and the files are linked

**Maps to:** Cross-cutting.

## Total

7 dimensions, 35 points.

## Sure yes

Any one of these present means the output is good enough to move on whatever the total:

- Every image has dimensions, an approach with a reason, a prompt or a screenshot list, and alt text.
- Product UI appears only as real screenshots in every image that shows it.

## Sure no

Any one of these present means the output is an automatic low:

- Uses a word from `wordsToAvoid`.
- States a figure, customer or quote not in context, research or a cited source.
- Plans an AI-generated product interface or logo.
- Quotes a model price or model ID without the date it was checked.

## Shape

Write two to four sentences naming where the strengths and the gaps cluster (for example, "strong on specs, weak on brand fit"), and which one dimension to fix first.
