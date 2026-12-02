---
name: browser-playwright
description: "Adapter: Playwright local for the browser interface. Load when an Artemis skill needs browser and the workspace's integrations config names Playwright local. Not for direct use."
metadata:
  artemis-adapter-category: "browser"
  artemis-adapter-tool: "playwright"
  artemis-adapter-operations: "open, read, screenshot, act"
  artemis-adapter-connector: "Playwright Node library (npm package playwright) running Chromium on the host, no network base URL"
---

# Playwright adapter for browser

Load `artemis:conventions` first. A core skill calls this adapter; a person never runs it directly.

## Interface

Every adapter in the `browser` category implements the same operations with the same inputs and outputs, so a core skill never knows which tool is behind it.

| Operation | Inputs | Returns |
|---|---|---|
| `open` | `url` | `{ session_id, url, title, status }` |
| `read` | `session_id`, `format` (text, markdown or html; default markdown) | `{ url, title, content }` |
| `screenshot` | `session_id`, `full_page` (boolean, default false) | `{ file_path, width, height }` |
| `act` | `session_id`, `action` (click, type, select, scroll, wait), `target` (selector or visible text), `value` (optional) | `{ ok, url, title }` |

An operation the tool's API cannot do stays in the interface and returns `{ "error": "unsupported", "detail": "<reason>" }`; the calling skill then stops at that step and says what would unlock it.

## Field mapping

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.browser.playwright`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Playwright local is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `cdp_port` | Port of the host's long-lived Chromium process, for example `9222` | all operations |
| `headless` | `true` or `false` for the long-lived process | the host process start |
| `screenshot_dir` | Directory where screenshots are written | `screenshot` |
| `default_wait_until` | Value for `page.goto`'s `waitUntil` option (`load`, `domcontentloaded` or another accepted value) | `open` |

## Calls

Playwright is a library, not a hosted API: there is no base URL and no credential. Calls are Node scripts using the `playwright` package.

### Auth

None. The host needs `npm i playwright` and a browser installed with `npx playwright install chromium`.

### Session handling

Page state lives in a browser process, so the host keeps one long-lived Chromium process running and each operation attaches to it.

1. Host process, started once and left running:
   `const server = await chromium.launchServer({ headless, args: ["--remote-debugging-port=9222"] })`. `launchServer` returns a `BrowserServer`; its `wsEndpoint()` is the browser websocket url, and `close()` ends the process. The `wsPath` option defaults to an unguessable string, and the docs warn that anyone who knows the path can take control of the OS user, so the adapter keeps the default and never binds `host` to `0.0.0.0`.
2. Each operation attaches with `chromium.connectOverCDP("http://localhost:9222")`, which accepts an http url or a websocket endpoint and works with Chromium only, and reads `browser.contexts()[0]`.
3. `session_id` is `<cdp_port>:<page index>`, for example `9222:0`, where the index is the page's position in `context.pages()`. `open` creates the page with `context.newPage()` and returns its index.
4. Each operation ends with `browser.close()`, which the docs describe for a connected browser as clearing the contexts it created and disconnecting. Playwright's documentation does not state whether pages created by a disconnecting client stay open in the browser process. When a following operation finds no page at the session's index, it returns `{ "error": "session_ended", "detail": "no page at index" }`.

Docs: https://playwright.dev/docs/api/class-browsertype, https://playwright.dev/docs/api/class-browserserver, https://playwright.dev/docs/api/class-browser

### `open`

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

1. Attach as in Session handling and call `const page = await browser.contexts()[0].newPage()`.
2. `const response = await page.goto(url, { waitUntil, timeout })`. `goto` returns `null` or a `Response` and does not throw for an HTTP error status; read `response.status()` when a response is returned.
3. Return `session_id` = `"<port>:<index>"`, `url` = `page.url()`, `title` = `await page.title()`, `status` = the response status as a string, or `"unknown"` when `goto` returned `null`.

Docs: https://playwright.dev/docs/api/class-page

### `read`

1. Attach and take `browser.contexts()[0].pages()[index]` from the session id.
2. `format` html: `await page.content()`. Formats text and markdown: `await page.innerText("body")`. Playwright documents no markdown output, so markdown returns the same visible text.
3. Return `{ url: page.url(), title: await page.title(), content }`.

Docs: https://playwright.dev/docs/api/class-page

### `screenshot`

1. Attach and take the page.
2. `await page.screenshot({ path, fullPage })` with `path` inside `screenshot_dir` (type follows the extension, so use `.png`) and `fullPage` from `full_page` (default false). The call returns a Buffer.
3. Width and height: read them from the PNG header of the buffer (bytes 16 to 19 and 20 to 23, big-endian unsigned integers).
4. Return `{ file_path, width, height }`.

Docs: https://playwright.dev/docs/api/class-page

### `act`

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

Attach and take the page. Resolve `target`: a string that starts with `#`, `.` or `[`, or contains `>` or `=`, is a selector and goes to `page.locator(target).first()`; any other string is visible text and goes to `page.getByText(target).first()`. Then:

| `action` | Call |
|---|---|
| `click` | `locator.click()` |
| `type` | `locator.fill(value)`; `locator.pressSequentially(value)` when the page needs key events |
| `select` | `locator.selectOption(value)` |
| `scroll` | with a `target`, `locator.scrollIntoViewIfNeeded()`; without one, `page.mouse.wheel(0, Number(value))` |
| `wait` | with a `target`, `locator.waitFor({ state: "visible" })`; without one, wait `Number(value)` milliseconds with a timer in the Node script |

Return `{ ok: true, url: page.url(), title: await page.title() }`. When Playwright throws, return `ok: false` with the url and title and report the thrown message to the calling skill.

Docs: https://playwright.dev/docs/api/class-locator, https://playwright.dev/docs/api/class-mouse

## Rate limits

None. Playwright runs on the host and the documentation names no request limit (https://playwright.dev/docs/api/class-browsertype). The limits that apply are the target site's own; at a `429` response from a site, the adapter stops and reports it.

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **Connection refused on `cdp_port`:** the long-lived process is not running. Return `{ "error": "host_not_running", "detail": "start the Chromium process on the configured port" }`.
- **HTTP error status from a site:** `page.goto` does not throw for one; the status goes in `status` and the calling skill decides.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns session ids, page urls, titles, page content and screenshot file paths. It never copies cookies, local storage, or form values the person typed.
