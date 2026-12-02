Responses show the documented shape with invented values.

Scripts use Node 18 or newer and `npm i playwright`, then `npx playwright install chromium`. Save each script as an `.mjs` file.

## Host process

Run once and leave running. It holds the browser that the four operations attach to.

```javascript
import { chromium } from "playwright";

const server = await chromium.launchServer({ headless: true, args: ["--remote-debugging-port=9222"] });
console.log(JSON.stringify({ wsEndpoint: server.wsEndpoint() }));
process.on("SIGINT", async () => {
  await server.close();
  process.exit(0);
});
```

```json
{ "wsEndpoint": "ws://127.0.0.1:41873/9f2c7b1e5a4d4c3f8a6e0d1b2c3a4f5e" }
```

## open

Attaches to the host process, opens a new page and navigates.

```javascript
import { chromium } from "playwright";

const port = 9222;
const browser = await chromium.connectOverCDP(`http://localhost:${port}`);
const context = browser.contexts()[0];
const page = await context.newPage();
const response = await page.goto("https://example.com", { waitUntil: "domcontentloaded", timeout: 30000 });
const index = context.pages().indexOf(page);
console.log(JSON.stringify({
  session_id: `${port}:${index}`,
  url: page.url(),
  title: await page.title(),
  status: response ? String(response.status()) : "unknown",
}));
await browser.close();
```

```json
{ "session_id": "9222:1", "url": "https://example.com/", "title": "Example Domain", "status": "200" }
```

## read

Attaches, takes the page from the session id and returns its visible text.

```javascript
import { chromium } from "playwright";

const [port, index] = "9222:1".split(":");
const browser = await chromium.connectOverCDP(`http://localhost:${port}`);
const page = browser.contexts()[0].pages()[Number(index)];
const content = await page.innerText("body");
console.log(JSON.stringify({ url: page.url(), title: await page.title(), content }));
await browser.close();
```

```json
{ "url": "https://example.com/", "title": "Example Domain", "content": "Example Domain\n\nThis domain is for use in illustrative examples in documents." }
```

## screenshot

Saves a full-page PNG and reads its size from the PNG header.

```javascript
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const [port, index] = "9222:1".split(":");
const browser = await chromium.connectOverCDP(`http://localhost:${port}`);
const page = browser.contexts()[0].pages()[Number(index)];
mkdirSync("./shots", { recursive: true });
const path = `./shots/session-${port}-${index}.png`;
const buffer = await page.screenshot({ path, fullPage: true });
console.log(JSON.stringify({ file_path: path, width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) }));
await browser.close();
```

```json
{ "file_path": "./shots/session-9222-1.png", "width": 1280, "height": 720 }
```

## act

Clicks the element with the visible text "More information".

```javascript
import { chromium } from "playwright";

const [port, index] = "9222:1".split(":");
const browser = await chromium.connectOverCDP(`http://localhost:${port}`);
const page = browser.contexts()[0].pages()[Number(index)];
await page.getByText("More information").first().click();
console.log(JSON.stringify({ ok: true, url: page.url(), title: await page.title() }));
await browser.close();
```

```json
{ "ok": true, "url": "https://www.iana.org/help/example-domains", "title": "Example Domains" }
```
