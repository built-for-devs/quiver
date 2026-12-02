---
name: browser-browserbase
description: "Adapter: Browserbase for the browser interface. Load when an Artemis skill needs browser and the workspace's integrations config names Browserbase. Not for direct use."
metadata:
  artemis-adapter-category: "browser"
  artemis-adapter-tool: "browserbase"
  artemis-adapter-operations: "open, read, screenshot, act"
  artemis-adapter-connector: "Browserbase Sessions REST API (https://api.browserbase.com/v1) plus a Playwright client connected over CDP to the session's connectUrl"
---

# Browserbase adapter for browser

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

The mapping between the interface's fields and this tool's fields lives in Quiver, in the workspace's integrations config under `integrations.browser.browserbase`, filled in by `/artemis:onboarding`. Read it before the first call. Never hard-code a workspace's field names here.

When the mapping is missing, stop and say: "Browserbase is connected but not mapped. Run `/artemis:onboarding` to map its fields."

| Config key | Holds | Used by |
|---|---|---|
| `project_id` | Browserbase project id, optional; the API infers it from the key when omitted | `open` |
| `region` | One of `us-west-2`, `us-east-1`, `eu-central-1`, `ap-southeast-1` | `open` |
| `session_timeout_seconds` | Session duration in seconds, 60 to 21600 | `open` |
| `screenshot_dir` | Directory where screenshots are written | `screenshot` |
| `default_wait_until` | `load`, `domcontentloaded` or another value Playwright's `page.goto` accepts | `open` |

## Calls

The adapter creates and reads sessions through the REST API and drives the page with a Playwright client (`playwright-core`, Node) connected to the session. The `session_id` the interface uses is the Browserbase session `id`.

### Auth

Send the API key in the `X-BB-API-Key` header, with `Content-Type: application/json` on requests that have a body. The examples use `$BROWSERBASE_API_KEY`; the key is never stored in config. The project is inferred from the key.

Docs: https://docs.browserbase.com/reference/api/create-a-session

### `open`

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

1. `POST https://api.browserbase.com/v1/sessions`. All body fields are optional. The adapter sends `keepAlive: true` (the docs say it keeps the session alive after disconnects and requires the Hobby plan or above), so that the following operations can reconnect, plus `region`, `timeout` (from `session_timeout_seconds`) and `projectId` when the config sets them. Success is `201 Created`.
2. The response carries `id`, `status` (`PENDING`, `RUNNING`, `ERROR`, `TIMED_OUT` or `COMPLETED`) and `connectUrl` (a WebSocket URL).
3. Connect a Playwright client with `chromium.connectOverCDP(connectUrl)`, take the session's default context and first page (`browser.contexts()[0].pages()[0]`) and call `page.goto(url, { waitUntil })`.
4. Return `session_id` = `id`, `url` = `page.url()`, `title` = `await page.title()`, `status` = the session `status`.
5. Disconnect with `browser.close()`; the session keeps running because of `keepAlive`.
6. To end a session, `POST https://api.browserbase.com/v1/sessions/{id}` with body `{ "status": "REQUEST_RELEASE" }`; the response is `200` with the Session object. The calling skill releases the session when its work is done.

Docs: https://docs.browserbase.com/reference/api/create-a-session, https://docs.browserbase.com/reference/api/update-a-session, https://docs.browserbase.com/introduction/playwright

### `read`

1. `GET https://api.browserbase.com/v1/sessions/{id}` (query `includeLabels` optional, default false). The response includes `status` and `connectUrl`. When `status` is not `RUNNING`, return `{ "error": "session_ended", "detail": "<status>" }`.
2. Connect with `chromium.connectOverCDP(connectUrl)` and take `browser.contexts()[0].pages()[0]`.
3. `format` html: `await page.content()`. Formats text and markdown: `await page.innerText("body")`. Neither Browserbase's nor Playwright's documentation describes a markdown output, so the adapter does not convert; markdown returns the same visible text.
4. Return `{ url: page.url(), title: await page.title(), content }`, then `browser.close()` to disconnect.

Docs: https://docs.browserbase.com/reference/api/get-a-session, https://playwright.dev/docs/api/class-page

### `screenshot`

1. Reconnect as in `read`.
2. `await page.screenshot({ path, fullPage })` with `path` inside `screenshot_dir` and `fullPage` from `full_page`. The call returns a Buffer; the file type follows the extension. Use a `.png` path.
3. Width and height: read them from the PNG header of the buffer (bytes 16 to 19 and 20 to 23, big-endian unsigned integers).
4. Return `{ file_path, width, height }`.

Docs: https://playwright.dev/docs/api/class-page

### `act`

Run only on a decision answered yes or by the calling skill's declared carry-out; the calling skill completes the decision.

Reconnect as in `read`. Resolve `target`: a string that starts with `#`, `.` or `[`, or contains `>` or `=`, is a selector and goes to `page.locator(target).first()`; any other string is visible text and goes to `page.getByText(target).first()`. Then:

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

Two limits apply: concurrent browsers and session creations per 60-second period. By plan: Free 3 concurrent and 5 creations per minute; Developer 25 and 25; Startup 100 and 50; Scale 250+ and 150+. Either limit returns `429`. The 429 response carries `x-ratelimit-limit`, `x-ratelimit-remaining`, `x-ratelimit-reset` (seconds to reset) and `retry-after` (seconds to wait). At the limit the adapter stops, reports the limit and reads `retry-after`; it does not retry in a loop. The documentation names no limit for the other session endpoints.

Docs: https://docs.browserbase.com/guides/concurrency-rate-limits

## Errors

- **401 or 403:** stop. Say which service refused and that its connection needs to be renewed. In the agent this pauses the job (spec, "Auth failures").
- **429 or a documented limit:** stop the current operation and report the limit. The agent's carry-out backs off; a session reports the limit and the reset time when the tool gives one.
- **Not found:** return an empty result, never a guessed one.
- **Session status `ERROR`, `TIMED_OUT` or `COMPLETED`:** the session has ended. Return `{ "error": "session_ended", "detail": "<status>" }`; the calling skill opens a new session.
- **429 headers:** report `retry-after` and `x-ratelimit-reset` to the calling skill.

## Data handling

Return ids and the fields the interface names. Never copy a contact record, an email body or any other payload into an artifact, a log or memory unless the calling skill's deliverable needs that field.

This category returns session ids, page urls, titles, page content and screenshot file paths. It never copies `connectUrl`, `signingKey`, cookies or form values the person typed.
