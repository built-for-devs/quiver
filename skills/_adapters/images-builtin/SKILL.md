---
name: images-builtin
description: "Adapter: the built-in renderer for the images interface. Load when an Artemis skill needs images and the workspace's integrations config names builtin. Not for direct use."
metadata:
  artemis-adapter-category: "images"
  artemis-adapter-tool: "builtin"
  artemis-adapter-operations: "render_from_template"
  artemis-adapter-connector: "Headless Chromium through the Playwright Node library, run on the host; templates from the workspace's integrations config in Quiver"
---

# Built-in adapter for images

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `images` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it. An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill stops at that step and says what would unlock it.

| Operation | Inputs | Returns |
|---|---|---|
| `render_from_template` | `template` (name; when omitted the call returns the template catalog), `size` (name from the template's sizes), `fields` (object), `output_path` | with a template: `{ file_path, width, height, bytes }`; without: `{ templates: [{ name, sizes: [{ name, width, height }], fields: [{ name, type, max_chars }] }] }` |

Return shapes are JSON objects. Timestamps are ISO 8601 UTC strings. `limit` defaults come from the config key `default_limit`, else 50.

The renderer calls no external service. It turns an HTML template into a PNG with headless Chromium on the host that runs the skill. It needs Node, the `playwright` package and the Chromium browser binary on that host.

## Field mapping

The templates live in Quiver, in the workspace's integrations config under `integrations.images.builtin`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "The image renderer is enabled but has no template. Run `/artemis:onboarding` to add one."

| Config key | Holds | Used by |
|---|---|---|
| `templates` | List of templates. Each has `name`, `sizes` (list of `{ name, width, height }` in pixels), `fields` (list of `{ name, type, max_chars, required }`, with `type` one of `text`, `code`, `image_url`), `margin_px` (the safe margin the calling skill checks text against) and `html` (a complete HTML document with a `{{field_name}}` placeholder for each field) | all calls |
| `fonts` | Optional list of font file urls or `font-face` rules the templates rely on; they belong in the template's `html` | rendering |

An `image_url` field takes an `https` or `data:` url, and the template's `html` places it in an `img` or a CSS `background-image`. A template that loads any other external resource is rejected at load time.

## Calls

### Setup

The host installs the library and the browser once:

```bash
npm i -D playwright
npx playwright install chromium
```

Docs: https://playwright.dev/docs/library

### `render_from_template` without `template`

Return the catalog from `integrations.images.builtin.templates`: for each template, its `name`, its `sizes` (`name`, `width`, `height`) and its `fields` (`name`, `type`, `max_chars`). Make no browser call. When the config has no template, return `{ "templates": [] }`; the calling skill stops and says to add a brand template.

### `render_from_template` with `template`

1. Find the template by `name` in the config. Find `size` in the template's `sizes`. When either is missing, return `{ "error": "not_found", "detail": "<template or size name>" }`.
2. Validate `fields`: every field with `required: true` is present; no field is outside the template's list; no value is longer than the field's `max_chars`. On a violation return `{ "error": "invalid_field", "detail": "<field name and reason>" }`. The adapter never truncates a value: the calling skill shortens the text and calls again.
3. Escape each `text` and `code` value for HTML (`&`, `<`, `>`, `"`, `'`) and replace each `{{field_name}}` in `html` with it. A `code` value keeps its line breaks. An `image_url` value is placed as given after the check in step 2.
4. Launch Chromium with `chromium.launch()`. Playwright runs browsers headless by default. Create a page with `browser.newPage()`.
   Docs: https://playwright.dev/docs/api/class-browsertype#browser-type-launch
5. `await page.setViewportSize({ width, height })` with the size's pixels. Set the viewport before loading content.
   Docs: https://playwright.dev/docs/api/class-page#page-set-viewport-size
6. `await page.setContent(html, { waitUntil: 'load' })`, then `await page.evaluate(() => document.fonts.ready)` so web fonts finish loading before the capture. `waitUntil` defaults to `load`; Playwright discourages `networkidle`.
   Docs: https://playwright.dev/docs/api/class-page#page-set-content
7. Check overflow with `page.evaluate`: when `document.documentElement.scrollWidth` or `scrollHeight` is larger than the viewport, return `{ "error": "overflow", "detail": "content is <w> by <h> in a <width> by <height> frame" }` without writing a file.
8. `await page.screenshot({ path: output_path, type: 'png', scale: 'css', animations: 'disabled' })`. `scale: 'css'` gives one pixel per CSS pixel, so the file is exactly `width` by `height`; the default, `device`, depends on the device scale factor. `path` saves the file and infers the type from the extension; relative paths resolve against the working directory.
   Docs: https://playwright.dev/docs/api/class-page#page-screenshot
9. Close the browser. Return `{ file_path, width, height, bytes }` where `bytes` is the file size from the file system.

`output_path` ends in `.png`. The adapter creates no directory; the caller names an existing one.

## Rate limits

None. The renderer runs on the host. The cost is local: one Chromium launch per call, which the adapter reuses across the sizes of one request.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures"). The renderer has no credentials; the case occurs only when loading templates from Quiver.
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one. The renderer has no limit.
- **Not found:** return an empty result, never a guessed one. An unknown template or size returns the `not_found` error above.

Tool-specific errors: `invalid_field`, `overflow` and `not_found` as above. A missing Playwright package or Chromium binary returns `{ "error": "unsupported", "detail": "Playwright or Chromium is not installed on this host. Run: npm i -D playwright, then npx playwright install chromium" }`.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns a file path, pixel size and byte count. It never copies field values into logs, and it loads no page that is not the template's own html.
