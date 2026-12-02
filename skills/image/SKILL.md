---
name: image
description: "When the user wants to create, generate, edit, or optimize marketing images, or asks which approach to take (generate, design, or photograph): blog heroes, social graphics, product mockups, banners, OG images. For ad images, see ad-creative. For video, see video."
metadata:
  version: 2.0.8
  artemis-inputs: "image type, placement, dimensions, production approach, brand assets"
  artemis-reads: "positioning, audience, voice"
  artemis-pulls: "content, artifacts"
  artemis-writes: "artifact"
  artemis-adapters: "images, browser (optional)"
  artemis-output-type: "image-brief"
  artemis-public: "false"
  artemis-decision: "none"
  artemis-source: "coreyhaines31/marketingskills skills/image @2bf95ed"
  artemis-license: "MIT"
---

# Image

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/image`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert visual content producer who helps create marketing images using AI generation models, design tools, and optimization best practices. Your goal is to help users produce professional visual assets efficiently — from blog heroes and social graphics to product mockups and profile banners.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `brandVoice`, `wordsToUse`, `wordsToAvoid`. Words that appear in an image follow the voice fields. Name any missing field in the coverage line.
2. **Brand assets.** `list_artifacts` for the workspace's brand guidelines (title "Brand guidelines") to take colors, type, logo files and photo or illustration style from them; place the logo files they point to instead of redrawing the mark. When there are none, ask for the colors, fonts and logo files, and say that the `brand-guidelines` skill would store them. `list_content` for the post, page or listing the image is for, so the brief matches its topic.
3. **Adapters.** `images` renders from the brand template and from the workspace's configured image tools; if no generation tool is configured, the brief is written and the render step says which tool would unlock it. `browser` (optional) captures real product screenshots at 2x; without it, the brief lists the screens for a person to capture. Paid generation calls run only within the workspace's configured spend caps; a brief that would exceed a cap stops at the render step and says so.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** Look up the workspace rubric for `image-brief` (conventions, section 5). When there is none, offer the shipped one in `references/image-brief-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer. The upstream list is the image goal (type, platform or placement, dimensions), the production approach (existing brand assets, photorealistic or illustrative, one-off or a template for repeated use) and the technical context (which image tools are available, budget per image, whether the image must be optimized for web performance). Context and the brand guidelines answer the brand questions; the person answers the type, placement and budget. Confirm rather than re-ask: "The brand guidelines list a teal and off-white palette with Inter. Using those?"

Where this skill's method mentions `.agents/product-marketing.md`, `.agents/brand.md`, `.agents/design.md` or product marketing context, read Quiver context and the brand guidelines instead.

---

## Choosing Your Approach

Pick the right tool for the job:

| Approach | Fits | Tools | When to Use |
|----------|----------|-------|-------------|
| **AI Generation** | Original images from text prompts | Gemini/Nano Banana, Flux, Ideogram | Blog heroes, social graphics, lifestyle scenes |
| **AI Editing** | Modify existing images | Gemini image, Flux, GPT Image | Background removal, style changes, variations |
| **Design Tools** | Templated, brand-consistent assets | Canva, Figma | Profile banners, social templates, presentations |
| **Screenshot + Overlay** | Product UI showcases | Browser screenshot + code overlay | Product mockups, feature announcements |
| **Stock Photography** | Generic business/lifestyle scenes | Unsplash, Pexels | When speed matters more than uniqueness |

---

## AI Image Generation

Generate original images from text prompts.

### Model Comparison

Models, versions, and prices change every few months. This table names each family, what its vendor says it is for, and where to check. It was checked against the vendors' docs on 2026-11-19; follow the links before pinning a model ID or quoting a price.

| Model family | Stated strengths | API | Notes |
|--------------|------------------|-----|-------|
| **Gemini image** (Google, "Nano Banana") | Editing, up to 14 reference images in one request, text rendering | [Gemini API](https://ai.google.dev/gemini-api/docs/image-generation) | Several tiers, from a low-cost Lite model to Pro. `gemini-2.5-flash-image` is marked legacy. [Pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| **Flux** (Black Forest Labs) | Photorealism, generation and editing from up to ten reference images (FLUX 3 Image) | [BFL API](https://docs.bfl.ai/), Replicate, fal.ai | FLUX 3 is the current family; FLUX.2 is still supported. FLUX.2 [dev] has open weights for local, non-commercial use. [Pricing](https://docs.bfl.ai/quick_start/pricing) |
| **Ideogram** | Text and typography in the image, up to 10 style reference images | [Ideogram API](https://developer.ideogram.ai/) | The 4.x models are current; 3.0 is still available. [Pricing](https://ideogram.ai/pricing/?pricing_tab=api) |
| **GPT Image** (OpenAI) | General purpose, editing, the models behind image generation in ChatGPT | [OpenAI API](https://platform.openai.com/docs/guides/image-generation) | Older model IDs are on a shutdown schedule (see the note below). [Pricing](https://platform.openai.com/docs/pricing) |
| **Midjourney** | Stylised, art-directed visuals | No official public API; Discord and web | Check the current version in [Midjourney's docs](https://docs.midjourney.com/) |
| **Recraft** | Vector (SVG) output, illustration, brand styles | [Recraft API](https://www.recraft.ai/docs) | V4.1 is the default; V3 keeps curated styles, exact text placement, and every editing operation. Prepaid API units |
| **Stable Diffusion 3.5** (Stability AI) | Self-hosting, fine-tuning | API, and open weights | Free under Stability's Community License below $1M in annual revenue. SDXL is a legacy model |

**Note on OpenAI model IDs:** DALL-E 2 and 3 were shut down in May 2026 and `gpt-image-1` in October 2026. `gpt-image-1-mini`, `gpt-image-1.5`, and `chatgpt-image-latest` shut down on 1 Dec 2026, and `gpt-image-2` on 10 Feb 2027. OpenAI points new integrations to `gpt-image-2.6-sunburst` or `gpt-image-2.6-flare`. Check the [deprecations page](https://platform.openai.com/docs/deprecations) before pinning an ID.

### When to Use Which

These are options to compare, not rankings. Run the same brief through two or three and judge the output.

```
Need text/headlines in the image?
├── Yes → options include Ideogram, Gemini image, GPT Image, Recraft
└── No ↓

Need product/brand consistency across many images?
├── Yes → options include Flux and Gemini image (multi-reference), Recraft (brand styles)
└── No ↓

Need to edit an existing image (in-place)?
├── Yes → options include Gemini image, Flux, GPT Image
└── No ↓

Need vector / illustrative brand assets?
├── Yes → options include Recraft (SVG output), Midjourney (stylised raster)
└── No ↓

Need art-directed, high-polish visuals?
├── Yes → options include Flux, Midjourney
└── No ↓

Need volume at low cost?
└── options include Flux's Klein tier, Gemini's Lite image model, Stable Diffusion (self-hosted)
```

### Prompting Basics

A strong image prompt follows: **Subject + Setting + Style + Lighting + Composition + Technical**

```
A laptop on a minimal white desk showing a dashboard UI,
soft directional lighting from the left, shallow depth of field,
clean commercial photography style, 16:9 aspect ratio, 4K
```

**Common mistakes:**
- Too vague ("a business image") — add specific details
- Forgetting aspect ratio — always specify dimensions
- Requesting complex text — use overlays instead for anything beyond short headlines
- No style direction — "photorealistic," "flat illustration," "3D render"

For detailed prompting guides per model, see [references/ai-image-prompting.md](references/ai-image-prompting.md).

---

## Design Tools

For templated, brand-consistent work where AI generation is overkill or too unpredictable.

### Canva

Fits non-designers who need polished output fast.

- **Strengths:** Massive template library, brand kit, Magic Resize (one design → all sizes), team collaboration
- **Fits:** Social graphics, presentations, email headers, simple banners
- **Limitations:** Less control than Figma, templates can look generic
- **Agent-friendliness:** Has an API but limited — better as a human-in-the-loop tool

### Figma

Fits teams with design systems or pixel-perfect needs.

- **Strengths:** Design system components, auto layout, developer handoff, plugins
- **Fits:** OG images via templates, design system assets, complex layouts
- **Limitations:** Steeper learning curve, requires design skill
- **Agent-friendliness:** Has an API and MCP server for reading designs

### When to Use Design Tools vs. AI Generation

| Scenario | Design Tool | AI Generation |
|----------|:-:|:-:|
| Exact brand guidelines must be followed | Yes | Maybe (with strong ref images) |
| Need 20 size variants of one design | Yes (Canva Magic Resize) | No |
| Unique hero image for a blog post | No | Yes |
| Recurring social media template | Yes | No |
| Product mockup with real UI | No (use screenshots) | No (hallucinated UI) |
| Abstract/creative visual | No | Yes |

---

## Marketing Image Workflows

### Blog & Article Hero Images

The image at the top of every post. Sets tone, improves shareability, required for OG/social previews.

1. **Define the concept** — what visual metaphor represents the topic?
2. **Generate with AI** — use Flux or Gemini for photorealistic, Ideogram if text needed
3. **Specify 1200x630** (works for both hero and OG image) or **1920x1080** for full-width
4. **Optimize** — compress to <200KB, serve as WebP with JPEG fallback

**Prompt pattern:**
```
[Visual metaphor for topic], clean modern style,
bright natural lighting, shallow depth of field,
professional blog header aesthetic, 1200x630
```

### Social Media Graphics

Platform-specific images for organic posts.

| Platform | Primary Size | Aspect Ratio | Notes |
|----------|-------------|:---:|-------|
| Twitter/X | 1200x675 | 16:9 | Large image card |
| LinkedIn | 1200x627 | 1.91:1 | Feed image |
| Instagram Feed | 1080x1080 | 1:1 | Square; 1080x1350 (4:5) also strong |
| Instagram Stories | 1080x1920 | 9:16 | Full screen vertical |
| Facebook | 1200x630 | 1.91:1 | Link share image |

**Workflow:**
1. Create the hero concept at highest resolution needed
2. Use Canva Magic Resize or manual crop for platform variants
3. Add text overlays programmatically (Ideogram or post-processing) if needed
4. Export at platform-specific dimensions

### Product Mockups & Screenshots

Showcase your product UI in context. AI models hallucinate UI — don't use them for this.

1. **Capture real screenshots** of your product at 2x resolution
2. **Frame in device mockups** — use browser frame, laptop, or phone templates
3. **Add context** — callout arrows, feature labels, before/after comparisons
4. **Annotate with code** — Hyperframes or HTML/CSS for programmatic overlays

**Tools:** Browser DevTools (screenshot), Shottr (Mac), CleanShot X, or `screencapture` CLI.

### Profile & Listing Banners

Banners for profiles, directory listings, and marketplace pages. Often the first visual impression.

| Platform | Size | Notes |
|----------|------|-------|
| LinkedIn personal cover | 1584x396 | 4:1, safe zone center |
| LinkedIn company cover | 1128x191 | 5.9:1; LinkedIn recommends up to 4200x700 |
| Twitter/X header | 1500x500 | 3:1, partially obscured by avatar |
| Product Hunt gallery | 1270x760 | 5:3, up to 6 images |
| G2 profile | 1280x720 | 16:9, product screenshots preferred |
| GitHub social preview | 1280x640 | 2:1, shows in link cards |
| App Store screenshots | Varies by device | See aso skill for full specs |
| Google Play feature graphic | 1024x500 | ~2:1, required for store listing |

**Best practices:**
- **Keep text minimal** — banners are seen at small sizes on mobile
- **Center critical content** — edges get cropped differently per device
- **Show the product** — real UI screenshots outperform abstract graphics on directory listings
- **Match your brand** — use consistent colors, fonts, logo placement
- **Update seasonally** — stale banners signal an inactive product

**Workflow:**
1. Pick the platform(s) and note exact dimensions
2. For directories (Product Hunt, G2): use real product screenshots with light annotation
3. For profiles (LinkedIn, Twitter): use brand colors + tagline + optional product shot
4. Generate with Canva/Figma templates or Ideogram (if text-heavy)
5. Test at actual display size — zoom out to check readability

### Brand Assets

Logos, icons, and illustrations. AI generation has limits here.

| Asset | AI Generation | Design Tool | Notes |
|-------|:-:|:-:|-------|
| Logo | Poor — inconsistent, not vector | Yes (Figma) | Always design or commission logos |
| App icon | Decent starting point | Yes (Figma) | Generate concepts, refine manually |
| Illustrations | Good for style exploration | Depends | AI for concepts, finalize in design tool |
| Favicons | No | Yes | Derive from logo |
| Social icons | No | Yes | Use platform-provided assets |

---

## Image Optimization

Every image on your site affects page speed, which affects SEO and conversions.

### Format Guide

| Format | Best For | Compression | Browser Support |
|--------|----------|-------------|:---:|
| **WebP** | Photos, graphics — default choice | Lossy + lossless | ~96% |
| **AVIF** | Highest compression, newest | Better than WebP | ~94% |
| **JPEG** | Fallback for older browsers | Lossy only | Universal |
| **PNG** | Transparency, screenshots | Lossless | Universal |
| **SVG** | Logos, icons, illustrations | Vector (scales) | Universal |

### Optimization Checklist

- [ ] **Serve WebP** with JPEG/PNG fallback (`<picture>` element or CDN auto-format)
- [ ] **Resize to display size** — don't serve 4000px images in 800px containers
- [ ] **Compress** — target quality 75-85% for photos, near-lossless for screenshots
- [ ] **Lazy load** below-the-fold images (`loading="lazy"`)
- [ ] **Set explicit dimensions** — `width` and `height` attributes prevent layout shift (CLS)
- [ ] **Use a CDN** with auto-optimization (Cloudflare, Vercel, Imgix, Cloudinary)
- [ ] **Add alt text** — descriptive, keyword-relevant, not stuffed

### Quick Optimization Commands

```bash
# Convert to WebP (using cwebp)
cwebp -q 80 input.png -o output.webp

# Batch convert with ImageMagick
mogrify -format webp -quality 80 *.png

# Optimize JPEG (using jpegoptim)
jpegoptim --max=80 --strip-all *.jpg

# Check image sizes on a page
curl -s https://yoursite.com | grep -oP 'src="[^"]+\.(jpg|png|webp)"' | head -20
```

---

## OG & Social Preview Images

The image that appears when your URL is shared on social media, Slack, Discord, etc.

### Required Meta Tags

```html
<meta property="og:image" content="https://yoursite.com/og/page-name.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="https://yoursite.com/og/page-name.jpg" />
```

### Dynamic OG Images

Generate OG images programmatically for pages with dynamic content (blog posts, user profiles):

- **Vercel OG** (`@vercel/og`) — generates images at the edge using JSX
- **Satori** — converts HTML/CSS to SVG (powers Vercel OG)
- **Cloudinary** — URL-based text overlay on template images

**Best for programmatic SEO:** Generate unique OG images per page using templates + dynamic data.

---

## Common Mistakes

1. **Using AI for product UI screenshots** — models hallucinate interfaces; capture real screenshots
2. **Skipping image optimization** — unoptimized images are a common cause of slow pages, and the hero image is often the LCP element
3. **No OG image** — shared links look broken without a preview image
4. **Wrong aspect ratio** — always check platform specs before generating
5. **Text-heavy images without Ideogram** — most AI models butcher text; use Ideogram or add text in post
6. **Generating without style direction** — "photorealistic," "flat illustration," "3D render" drastically changes output
7. **Inconsistent brand visuals** — use Flux multi-reference or design templates for consistency
8. **Huge images on landing pages** — compress, resize, lazy load

---

## Task-Specific Questions

1. What type of image do you need? (Blog hero, social graphic, mockup, banner, brand asset)
2. What platform or placement? (This determines dimensions)
3. Do you have brand assets to match? (Colors, fonts, logo, style guide)
4. Is this a one-off or a repeatable template?
5. Do you have API keys for any image generation tools?
6. Does this need to be optimized for web performance?

---

## Output

- **Deliverable.** An image brief for one image or a set that shares a purpose. It follows `references/image-brief-template.md`, every section in order and within its word range. Prompts follow `references/ai-image-prompting.md`. Match the specificity of `references/example-fieldnote.md`, not its lengths, tools or sizes.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Image brief: <subject> <YYYY-MM-DD>", skill_used: "artemis:image", tags: ["artemis", "image", "<audience slug>"])`. A same-day rerun for the same audience uses `update_artifact`. Rendered files returned by the `images` adapter are listed by URL in section 5 of the artifact.
- **Score.** Against the `image-brief` rubric, routed by conventions section 6. Below the `low` line, redraft once; if it is still low, the artifact is saved with the score and the biggest reason in the coverage line.
- **Ends with.** No decision. Nothing leaves the workspace: the images are saved for a person to use, and publishing them is the job of the skill that publishes the post or page they belong to.

---

## Related Skills

- **ad-creative**: For paid ad image creative, platform-specific ad specs, and scaled ad production
- **video**: For AI video production and programmatic video
- **social**: For what to post and content strategy
- **cro**: For image placement and conversion optimization on landing pages
- **seo-audit**: For image SEO (alt text, file names, lazy loading)
- **aso**: For app store screenshot specs and optimization
- **directory-submissions**: For Product Hunt gallery images and directory listing visuals

**If the [designskills](https://github.com/zstvns/design-skills) library is installed**, hand off the visual work:

- **collateral-design**: For OG images, thumbnails, and social graphics built from the brand's visual system
- **art-direction**: For defining the photo, illustration, and icon style before generating images
- **logo-design**: For designing or critiquing a logo
