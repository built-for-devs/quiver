# Method detail

## Formats

Sizes come from the template the images adapter lists. The table maps a use to the size most workspaces list for it; the adapter's list wins.

| Use | Common size (pixels) | Notes |
|---|---|---|
| Blog cover and link-preview card | 1200 x 630 | the Open Graph card size |
| Social square | 1080 x 1080 | feed posts |
| Wide social | 1600 x 900 | 16 to 9 posts |
| Changelog header | the template's size | |

When the template has no size for a use, report the use as not covered. Do not crop or stretch another render.

## Headline rules

- At most 8 words.
- Built by removing words from the item's title or main claim: first modifiers, then clauses. Keep the verb.
- No new claim, no figure outside the item or `proofPoints`, nothing from `wordsToAvoid`.
- Sentence case unless the brand guidelines say otherwise.

Example. Title: "Why your migration locks the table and how to stop it with a safe default". Headline: "Why your migration locks the table". Eight words are allowed; the clause "how to stop it with a safe default" is removed because it is the second claim.

## Snippet rules

- Real code from the item, not rewritten.
- At most 8 lines and 60 characters a line.
- Valid on its own. Check by reading it against the item; run it when the item's code is runnable.

## Contrast check

Text on its background must reach 4.5 to 1. The calculation, as defined by WCAG 2:

```python
def luminance(hex_color):
    r, g, b = (int(hex_color[i:i + 2], 16) / 255 for i in (0, 2, 4))

    def lin(c):
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)


def contrast(a, b):
    lighter, darker = sorted((luminance(a), luminance(b)), reverse=True)
    return (lighter + 0.05) / (darker + 0.05)


print(round(contrast("0B1F33", "FFFFFF"), 2))
```

Pass hex colors without the leading `#`. Use the colors in the template's fields, not colors sampled by eye.

## Check list

| Check | Pass when |
|---|---|
| Headline fits | no truncation, no overflow, no more than 3 lines |
| Safe margin | all text at least the template's margin from the edge |
| Contrast | at least 4.5 to 1 for text on its background |
| Logo clearance | the template's clearance zone is empty |
| File size | under 500 KB for PNG covers; the person can set another limit |
| Headline matches item | the claim on the image appears in the item |
| Snippet legible | readable at 600 pixels wide |

## Alt text

State the message in 125 characters or fewer: "Tidemark cover: Why your migration locks the table, with a short ALTER TABLE snippet." Leave out "image of" and "picture of". Name the product only when the image carries its logo.

## File names

`<slug>-<format>.png`, lowercase kebab-case: `why-your-migration-locks-the-table-cover.png`. Format words: cover, square, wide, header.
