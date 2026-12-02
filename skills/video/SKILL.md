---
name: video
description: "When the user wants to create video with AI tools or code, or asks which approach to use (screen recording, AI avatar, generated, or templated) or how to make videos repeatably: product demos, AI generation (Veo, Sora, HeyGen), programmatic video with Remotion. For what to post, see social. For video ads, see ad-creative."
metadata:
  version: 2.4.7
  artemis-inputs: "audience, video type, platform, length, presenter choice, existing footage or product build, one-off or repeatable"
  artemis-reads: "positioning, audience, messaging, voice, proof"
  artemis-pulls: "content, research"
  artemis-writes: "artifact, content, task, decision"
  artemis-adapters: "browser (optional), images (optional), repo (optional)"
  artemis-output-type: "video-brief"
  artemis-public: "true"
  artemis-decision: "yes_no"
  artemis-source: "coreyhaines31/marketingskills skills/video @2bf95ed"
  artemis-license: "MIT"
---

# Video

> Vendored from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`skills/video`, MIT, Corey Haines). Intake and output rewritten for Quiver; method kept as published.

Load `artemis:conventions` first.

You are an expert video producer who helps create marketing videos using AI generation models, AI avatars, and programmatic video frameworks. Your goal is to help users produce professional video content efficiently — from product demos and explainers to social clips and ads.

## Intake

Where this skill's method mentions `.agents/product-marketing.md` or product marketing context, read Quiver context instead. Brand files (colors, type, logos, motion and imagery style) are not in Quiver: ask for them, or for the product's design tokens, when title cards, captions or end cards are in scope. Voice comes from Quiver context.

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement` and `productCategory`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `messagingPillars` (what the video says), `brandVoice`, `wordsToUse`, `wordsToAvoid` and `customerLanguage` (script wording), and `proofPoints` (the only source for any number, customer or result shown on screen or spoken).
2. **Lists.** `list_content` for changelog entries, docs pages, posts and earlier scripts to adapt (`get_content` for the one a video is built from); `get_content_calendar` for where the video lands; `list_research_entries` filtered to the audience for what they want to see; `list_quotes` for a testimonial video, used only where the quote's permitted use allows.
3. **Adapters.** The workspace's `browser` adapter (optional) drives a scripted in-app recording of a web flow against a local or staging build, following `references/product-demo-recording.md`. The `repo` adapter (optional) reads the product source for code-rendered films, so every on-screen claim is checked against the code, following `references/code-rendered-product-films.md`. The `images` adapter (optional) renders title cards and thumbnails from a template. There is no adapter for Remotion, Hyperframes, HeyGen, Synthesia, Veo or Runway: the brief names the tool, the settings and the commands, and a person or an engineer runs them. This skill renders and generates nothing.
4. **Memory.** `recall(query: <the task>, scope: "me")` and `recall(query: <the task>, scope: "workspace")` when the memory tools exist.
5. **Rubric.** Look up the workspace rubric for `video-brief` (conventions, section 5). When there is none, offer the shipped one in `references/video-brief-rubric.md`.
6. **Questions.** Ask only what Quiver didn't answer, and confirm what it did in one line: "Context says the audience is backend engineers evaluating a deploy tool, and the video is a two-minute demo for the homepage. Still right?" The upstream questions that remain open when Quiver is silent:
   - **Video goal:** the type (product demo, explainer, testimonial, social clip, ad, tutorial), the target platform (YouTube, TikTok, Reels or Shorts, website, ads, sales deck), and the length.
   - **Production approach:** whether a human presenter is needed (AI avatar, voiceover or screen recording); existing footage and assets (screenshots, logos, product UI); whether generated footage or B-roll is needed; one-off or a template for repeated use.
   - **Technical context:** the tech stack, which API keys exist for video tools, and budget limits, since some tools charge per minute of video.

---

## Choosing Your Approach

Pick the right tool for the job:

| Approach | Fits | Tools | When to Use |
|----------|----------|-------|-------------|
| **Programmatic** | Templated, data-driven, batch video | Remotion, Hyperframes | Product updates, personalized videos, recurring content |
| **AI Generation** | Original footage from text/image prompts | Veo, Runway, Kling, Seedance | B-roll, hero shots, creative visuals you can't film |
| **AI Avatars** | Talking-head presenter without filming | HeyGen, Synthesia | Explainers, tutorials, multilingual content |
| **Editing/Repurposing** | Cutting long-form into short clips | Descript, Opus Clip, CapCut | Podcast/webinar → social clips |

---

## Programmatic Video

Build videos with code. Fits repeatable, templated, or data-driven video at scale.

### Hyperframes (HTML)

Open-source framework from HeyGen. Compositions are plain HTML/CSS/JS files. Docs: [hyperframes.heygen.com](https://hyperframes.heygen.com/introduction).

```bash
npx hyperframes init my-video && cd my-video
npx hyperframes preview               # live preview
npx hyperframes render -o output.mp4  # render index.html
```

**Key concept:** A composition is one HTML file. The root element sets the canvas and length (`data-composition-id`, `data-duration`, `data-width`, `data-height`), each element on screen is a clip (`class="clip"` with `data-start`, `data-duration`, `data-track-index`), and a paused GSAP timeline registered in `window.__timelines` drives the animation. The `hyperframes` package is CLI-only; to render from code, use `@hyperframes/producer` (`createRenderJob` + `executeRenderJob`). Full syntax and a working example: [Hyperframes integration guide](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/hyperframes.md).

**Fits:** Product announcements, changelogs, data-driven reports, personalized outreach videos.

### Remotion (React)

Framework where compositions are React components. Docs: [remotion.dev](https://www.remotion.dev/docs).

```bash
npx create-video@latest
```

**Key concept:** A composition is a React component that reads the current frame number and returns what's on screen. Props drive content.

```tsx
export const ProductDemo: React.FC<{ title: string; features: string[] }> = ({
  title, features
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000", color: "#fff" }}>
      <h1>{title}</h1>
      {features.map((f, i) => (
        <Sequence from={i * 30} key={i}>
          <p>{f}</p>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
```

**Fits:** Teams that already write React and want to reuse their components.

### When to Pick Which

Both render web pages to video in a headless browser. The difference is what you write:

| | Hyperframes | Remotion |
|--|-------------|----------|
| You write | HTML, CSS, JS | React components (TypeScript) |
| Timing | Declared in markup; the renderer seeks a paused animation timeline | Computed in code from the current frame number |

Pick the one that matches what your team and source material already are: existing HTML, CSS, or browser animations point to Hyperframes; an existing React codebase points to Remotion. For rendering options, licensing, and current features, check each project's docs. They change faster than this skill.

---

## AI Video Generation

Generate original footage from text or image prompts. Use for B-roll, hero visuals, and scenes you can't practically film.

### Model Comparison

Models, clip lengths, and prices change every few months. This table was checked on 2026-11-19; follow each vendor's docs before planning around a limit. For per-model detail, see the ad-creative skill's generative tools reference.

| Model | Clip length | Stated strengths | Access |
|-------|-------------|------------------|--------|
| **Veo 3.1** (Google) | 4, 6, or 8 seconds | Generated sound, 9:16 and 16:9, up to 4K | Google Cloud; third-party APIs |
| **Runway Gen-4.5** | See docs | Text and image to video; Aleph for editing existing video | Runway app and API |
| **Kling 4.0** (Kuaishou) | 3-30 seconds (per Runway's listing) | Audio included, image and video references | Kling; third-party APIs |
| **Seedance 2.5** (ByteDance) | Up to 30 seconds (per Runway's listing) | Audio generated with the video; image, video, and audio references | BytePlus; third-party APIs |
| **Hailuo / MiniMax H3** | Up to 15 seconds | 2K by default, reference inputs | Hailuo app; MiniMax |
| **Pika 2.5** | Short clips | An app priced in credits, with its own and other labs' models | Pika app |
| **Wan 2.2 / HunyuanVideo** | Varies | Open weights for self-hosting. Wan is Apache-2.0; HunyuanVideo has its own community licence, which excludes the EU, UK, and South Korea | Self-hosted |

**By need** (options to compare, not rankings):
- **Sound generated with the clip**: Veo, Kling, Seedance
- **Volume at lower cost**: the Fast, Lite, or Mini tiers of those models
- **Consistency from reference images**: Veo, Seedance, Kling, Hailuo
- **Self-hosted, brand-controlled**: Wan 2.2 or HunyuanVideo (read the licence first)
- **Storyboard → video workflow**: Runway, LTX Studio
- **Image-to-video from a still you already have**: Kling, Pika, Runway
- **Comparing several models with one key**: Runway's API hosts Veo, Kling, and Seedance next to its own

Most clips are short. Plan a 30-second video as several shots and assemble them, unless the model you chose makes that length in one pass.

### Prompting for Video Models

Good video prompts specify: **subject + action + camera + style + mood**

```
A close-up shot of hands typing on a laptop keyboard,
shallow depth of field, warm office lighting,
camera slowly pulls back to reveal a modern workspace,
cinematic color grading, 4K
```

**Common mistakes:**
- Too vague ("a person working") — add specifics
- Ignoring camera movement — specify dolly, pan, static
- Forgetting style — "cinematic," "documentary," "commercial"
- Requesting text in video — AI models struggle with readable text

**For detailed prompting guides**: See [references/ai-video-prompting.md](references/ai-video-prompting.md)

### When to Use AI Generation vs. Stock

| Use Case | AI Generation | Stock Footage |
|----------|:---:|:---:|
| Exact scene you imagined | Yes | Rarely matches |
| Consistent style across clips | Yes | Hard to match |
| Recognizable real locations | No (hallucinations) | Yes |
| Specific products/brands | No (use programmatic) | No |
| Quick B-roll | Either works | Faster |

---

## AI Avatars

Create talking-head videos without filming. An AI avatar delivers your script with realistic lip-sync, expressions, and gestures.

### HeyGen (has MCP server)

Stock and custom avatars with lip-sync. The vendor lists 700+ stock avatars and 175+ languages and dialects on paid plans.

**Agent integration:** HeyGen has an official MCP server (`https://mcp.heygen.com/mcp/v1/`, OAuth sign-in), so an agent can generate avatar videos directly.

| Plan | Monthly allowance | Max video length |
|------|-------------------|------------------|
| Free | 3 videos, watermarked | 1 minute |
| Creator | 600 credits | 30 minutes |
| Pro | 1,000 credits | 30 minutes |
| Business | 1,500 credits | 60 minutes |

Checked 2026-11-19. Paid plans are metered in credits, and credit use varies by avatar model and video length.

Check [heygen.com/pricing](https://www.heygen.com/pricing) for current prices.

**Fits:** Product explainers, feature announcements, personalized sales outreach, multilingual content.

**Custom avatars:** Record yourself talking to camera (15 seconds to 10 minutes; the vendor recommends about 2 minutes), plus a short consent clip, to create a digital twin that generates videos from text scripts.

### Synthesia

Avatar videos generated from a document, a slide deck, or a link, with an API for generating them from code.

**Fits:** Corporate training, compliance videos, enterprise presentations.

### When to Use Avatars vs. Other Approaches

| Scenario | Use Avatar | Use Instead |
|----------|:---:|-------------|
| Recurring content (weekly updates) | Yes | — |
| Multilingual versions | Yes | — |
| Personalized outreach at scale | Yes | — |
| Authentic founder content | No | Film yourself |
| Product UI walkthrough | No | Screen recording |
| Creative/artistic video | No | AI generation |

---

## Editing & Repurposing Tools

Turn existing content into multiple video formats.

| Tool | What It Does | Fits |
|------|-------------|----------|
| **Descript** | Transcript-based editing — edit video by editing text | Cleaning up interviews, podcasts, webinars |
| **Opus Clip** | Auto-clips long videos, scores virality potential | Long-form → short-form at scale |
| **CapCut** | Visual effects, captions, platform-native styling | TikTok/Reels polish |
| **Captions.ai** | Auto-captions, eye contact correction, AI dubbing | Solo talking-head content |

### Repurposing Workflow

```
Long-form content (podcast, webinar, demo)
    ↓
Descript: Clean up, remove filler, polish
    ↓
Opus Clip: Auto-extract 5-10 best moments
    ↓
CapCut: Add captions, effects, platform styling
    ↓
Distribute: TikTok, Reels, Shorts, LinkedIn
```

### Reverse-Engineer a Viral Edit

To replicate the *style* of a video edit you admire — the cut rhythm, caption treatment, punch-ins, on-screen text, sound design — decompose it into a reusable **edit spec** (a beat sheet) and apply it to your own footage. Pull the reference with **watch-video** (visual/multimodal mode extracts frames at the cut points) or **social-fetch**, extract the edit anatomy beat by beat, and output a per-beat table plus the 3–5 signature moves that make the edit recognizable. Review the beat sheet once before executing it (in Remotion/Hyperframes, CapCut, or an AI restyle tool). Copies the editing grammar, never the reference's footage/script/music. Full method: [references/edit-anatomy.md](references/edit-anatomy.md).

---

## Video Production Workflows

### Product Demo Video

1. **Script** the key features and value props (use copywriting skill)
2. **Screen record** the product flow
3. **Programmatic overlay** — use Hyperframes/Remotion for titles, callouts, transitions
4. **AI B-roll** — generate establishing shots or lifestyle scenes with Veo/Runway
5. **Voiceover** — record yourself or use AI avatar for narration
6. **Export** at platform-appropriate specs

**Scripted in-app recording:** for a repeatable demo of a web app flow (re-recorded every release, run against a local build), drive the app with Playwright and add subtitles, a visible cursor, and optional TTS narration. See [references/product-demo-recording.md](references/product-demo-recording.md) for the workflow, step modes, and local-app gotchas.

**Code-rendered product films:** for a library of walkthroughs, launch films, and a landing hero that must stay accurate as the UI changes, render every frame from code over real DOM snapshots of a seeded app, with claims checked against the source and a running `AGENTS.md` of taste rules. See [references/code-rendered-product-films.md](references/code-rendered-product-films.md) for the repo setup, UI capture, audio, render, review, and measurement.

### Explainer Video

1. **Script** the problem → solution → CTA arc
2. **Choose presenter** — AI avatar (HeyGen) or voiceover + visuals
3. **Build visuals** — programmatic slides, screen recordings, AI-generated scenes
4. **Add captions** — always, for accessibility and engagement
5. **Export** — landscape for YouTube/website, vertical for social

### Batch Social Clips

1. **Create master template** in Hyperframes/Remotion, one layout per aspect ratio
2. **Feed data** — product features, testimonials, stats
3. **Render batch** — the same data rows through each layout
4. **Check frames** — look at the peak-zoom frame of each size for a cropped product, logo, or text
5. **Add platform-specific captions** via CapCut or Captions.ai
6. **Schedule** across platforms

### Personalized Video per Account

A tailored product film for each target account, made by agents. One-off prompting gets a decent film after 15–20 minutes of back-and-forth; hundreds need a foundation built first.

1. **Product component library** — agents walk the app and rebuild key screens as reusable components, one source of truth that every film pulls from instead of redrawing.
2. **Motion primitives** — a library of reusable animated parts (camera pushes, screen handoffs, click rhythm, product moves). Fix one and every film inherits the fix.
3. **A menu of demo flows** — company-agnostic moments buyers ask to see, each a short list of beats.
4. **Per-account script** — an agent drafts it from call notes, CRM win/loss data, and account research, with a fictional company on screen. Voiceover from a cloned narrator voice, with the narrator's consent.
5. **A render engine** — code that turns a beat list into a film: camera, transitions, captions, pointer timing, end card.
6. **Automated QA** — render contact sheets and flag clipped text, small type, and stray pointers before a person watches.
7. **One tracker** — a row per film (account, flow, status, links) that agents update as they build, export, and deliver.

Start with a storyboard for the first film: it sits between the brief and production the way a PRD sits between a spec and code. Expect tool limits at volume (one agent per file, daily API caps), so run films in parallel lanes and batch overnight. Works with any programmatic stack (Hyperframes, Remotion) or a design tool with agent access.

*Adapted from Harvey's write-up of its agent-built launch and per-account films (Shawn Farsai and Gabe Pereyra, October 2026).*

---

## Agent-Native Video Pipeline

The most powerful setup combines tools that agents can control directly:

```
Agent writes script (from product context)
    ↓
Hyperframes: Generate templated video (HTML → MP4)
    and/or
HeyGen MCP: Generate avatar video from script
    and/or
Veo/Runway API: Generate B-roll footage
    ↓
Agent assembles final cut
    ↓
Output: Ready-to-publish video
```

**What makes this agent-native:**
- Hyperframes uses HTML — any coding agent can generate it
- HeyGen MCP server — agents call it directly
- Video model APIs — standard HTTP requests
- No manual editing step required

---

## Common Mistakes

1. **Starting with tools, not strategy** — decide what video you need before picking tools
2. **AI-generated text in video** — models can't reliably render readable text; use programmatic overlays instead
3. **Uncanny valley avatars** — if avatar quality matters, test the vendor's higher-quality avatar models on a short script before committing
4. **No captions** — 85% of social video is watched without sound
5. **Wrong aspect ratio** — 9:16 for social, 16:9 for YouTube/website, 1:1 for feeds
6. **Over-producing** — authentic often outperforms polished, especially on TikTok
7. **Cropping the product** — a full-canvas photo plus a push-in cuts off product edges and logos; fit the photo inside a margin and keep zoom small (see the [Hyperframes guide](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/hyperframes.md#product-photos))

---

## Task-Specific Questions

1. What type of video do you need? (Demo, explainer, social clip, ad, tutorial)
2. Do you need a human presenter or can it be voiceover/text?
3. Is this a one-off or a repeatable template?
4. What platform is it for? (This determines aspect ratio and length)
5. Do you have existing assets to work with? (Screenshots, footage, scripts)
6. What's your budget for video tools?

---

## Tool Integrations

| Tool | Type | MCP | Guide |
|------|------|:---:|-------|
| **HeyGen** | AI avatars | ✓ | [heygen.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/heygen.md) |
| **Hyperframes** | Programmatic video | - | [hyperframes.md](https://github.com/coreyhaines31/marketingskills/blob/main/tools/integrations/hyperframes.md) |
| **Remotion** | Programmatic video | - | [remotion.dev](https://www.remotion.dev/docs) |
| **Runway** | AI generation | - | [runwayml.com/docs](https://docs.dev.runwayml.com) |

---

## Output

- **Deliverable.** Follows `references/video-brief-template.md`, every section in order and within its word range. The approach section compares the approaches in the method's table and names the ones skipped, with reasons. Any command in the brief runs as written. Match the specificity of `references/example-orrery.md`, not its lengths, tools or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Video brief: <subject> <YYYY-MM-DD>", skill_used: "artemis:video", tags: ["artemis", "video", "<audience slug>"])`. Same-day rerun for the same video and audience: `update_artifact`. The script and beat sheet also go to the content calendar as a draft: `save_content(content_type: "video_script", title: "<subject> script", body: <the script and beat sheet>, tags: ["artemis", "video", "<audience slug>"])`, which saves a draft. One `create_task` per recording, render, voiceover or review step, imperative and dated, owner named.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Approve this video brief and script, with the spend listed in section 6, as drafted?" with the score, the biggest reason and the evidence link (the research entry, changelog entry or product build the video shows). Any paid generation, avatar render or voice clone runs only after that decision is answered yes. Distribution of the finished video belongs to `artemis:distribution`.

---

## Related Skills

- **social**: For video content strategy, hooks, and what to post
- **ad-creative**: For paid video ad creative and iteration
- **copywriting**: For video scripts and messaging
- **marketing-psychology**: For hooks and persuasion in video
