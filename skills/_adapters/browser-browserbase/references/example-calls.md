Responses show the documented shape with invented values.

Scripts use Node 18 or newer, `npm i playwright-core`, and `BROWSERBASE_API_KEY` in the environment. Save each script as an `.mjs` file.

## open

Creates a session with keepAlive, connects over CDP, navigates and returns the session id.

```bash
curl --request POST \
  --url https://api.browserbase.com/v1/sessions \
  --header 'Content-Type: application/json' \
  --header "X-BB-API-Key: $BROWSERBASE_API_KEY" \
  --data '{"keepAlive": true, "region": "us-east-1", "timeout": 600}'
```

```json
{
  "id": "bb_3f9a2c71e4d8",
  "status": "RUNNING",
  "createdAt": "2026-11-27T09:00:00.000Z",
  "updatedAt": "2026-11-27T09:00:00.000Z",
  "startedAt": "2026-11-27T09:00:00.000Z",
  "expiresAt": "2026-11-27T09:10:00.000Z",
  "projectId": "proj_8c1d5e20",
  "size": "regular",
  "proxyBytes": 0,
  "keepAlive": true,
  "region": "us-east-1",
  "connectUrl": "wss://connect.browserbase.com?sessionId=bb_3f9a2c71e4d8",
  "seleniumRemoteUrl": "http://connect.browserbase.com/webdriver",
  "signingKey": "sk_example_signing_key"
}
```

```javascript
import { chromium } from "playwright-core";

const key = process.env.BROWSERBASE_API_KEY;
const created = await fetch("https://api.browserbase.com/v1/sessions", {
  method: "POST",
  headers: { "Content-Type": "application/json", "X-BB-API-Key": key },
  body: JSON.stringify({ keepAlive: true, region: "us-east-1", timeout: 600 }),
});
const session = await created.json();
const browser = await chromium.connectOverCDP(session.connectUrl);
const page = browser.contexts()[0].pages()[0];
await page.goto("https://example.com", { waitUntil: "domcontentloaded" });
console.log(JSON.stringify({ session_id: session.id, url: page.url(), title: await page.title(), status: session.status }));
await browser.close();
```

```json
{ "session_id": "bb_3f9a2c71e4d8", "url": "https://example.com/", "title": "Example Domain", "status": "RUNNING" }
```

## read

Looks up the session's connectUrl, reconnects and returns the page content.

```bash
curl --request GET \
  --url https://api.browserbase.com/v1/sessions/bb_3f9a2c71e4d8 \
  --header "X-BB-API-Key: $BROWSERBASE_API_KEY"
```

```json
{
  "id": "bb_3f9a2c71e4d8",
  "status": "RUNNING",
  "createdAt": "2026-11-27T09:00:00.000Z",
  "updatedAt": "2026-11-27T09:00:20.000Z",
  "startedAt": "2026-11-27T09:00:00.000Z",
  "expiresAt": "2026-11-27T09:10:00.000Z",
  "projectId": "proj_8c1d5e20",
  "size": "regular",
  "proxyBytes": 1024,
  "keepAlive": true,
  "region": "us-east-1",
  "connectUrl": "wss://connect.browserbase.com?sessionId=bb_3f9a2c71e4d8",
  "seleniumRemoteUrl": "http://connect.browserbase.com/webdriver",
  "signingKey": "sk_example_signing_key"
}
```

```javascript
import { chromium } from "playwright-core";

const sessionId = "bb_3f9a2c71e4d8";
const res = await fetch(`https://api.browserbase.com/v1/sessions/${sessionId}`, {
  headers: { "X-BB-API-Key": process.env.BROWSERBASE_API_KEY },
});
const session = await res.json();
const browser = await chromium.connectOverCDP(session.connectUrl);
const page = browser.contexts()[0].pages()[0];
const content = await page.innerText("body");
console.log(JSON.stringify({ url: page.url(), title: await page.title(), content }));
await browser.close();
```

```json
{ "url": "https://example.com/", "title": "Example Domain", "content": "Example Domain\n\nThis domain is for use in illustrative examples in documents." }
```

## screenshot

Reconnects, saves a full-page PNG and reads its size from the PNG header.

```bash
curl --request GET \
  --url https://api.browserbase.com/v1/sessions/bb_3f9a2c71e4d8 \
  --header "X-BB-API-Key: $BROWSERBASE_API_KEY"
```

```json
{
  "id": "bb_3f9a2c71e4d8",
  "status": "RUNNING",
  "createdAt": "2026-11-27T09:00:00.000Z",
  "updatedAt": "2026-11-27T09:00:40.000Z",
  "startedAt": "2026-11-27T09:00:00.000Z",
  "expiresAt": "2026-11-27T09:10:00.000Z",
  "projectId": "proj_8c1d5e20",
  "proxyBytes": 2048,
  "keepAlive": true,
  "region": "us-east-1",
  "connectUrl": "wss://connect.browserbase.com?sessionId=bb_3f9a2c71e4d8"
}
```

```javascript
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const sessionId = "bb_3f9a2c71e4d8";
const res = await fetch(`https://api.browserbase.com/v1/sessions/${sessionId}`, {
  headers: { "X-BB-API-Key": process.env.BROWSERBASE_API_KEY },
});
const session = await res.json();
const browser = await chromium.connectOverCDP(session.connectUrl);
const page = browser.contexts()[0].pages()[0];
mkdirSync("./shots", { recursive: true });
const path = `./shots/${sessionId}.png`;
const buffer = await page.screenshot({ path, fullPage: true });
console.log(JSON.stringify({ file_path: path, width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) }));
await browser.close();
```

```json
{ "file_path": "./shots/bb_3f9a2c71e4d8.png", "width": 1280, "height": 1024 }
```

## act

Reconnects and clicks the element with the visible text "More information".

```bash
curl --request GET \
  --url https://api.browserbase.com/v1/sessions/bb_3f9a2c71e4d8 \
  --header "X-BB-API-Key: $BROWSERBASE_API_KEY"
```

```json
{
  "id": "bb_3f9a2c71e4d8",
  "status": "RUNNING",
  "createdAt": "2026-11-27T09:00:00.000Z",
  "updatedAt": "2026-11-27T09:01:00.000Z",
  "startedAt": "2026-11-27T09:00:00.000Z",
  "expiresAt": "2026-11-27T09:10:00.000Z",
  "projectId": "proj_8c1d5e20",
  "proxyBytes": 4096,
  "keepAlive": true,
  "region": "us-east-1",
  "connectUrl": "wss://connect.browserbase.com?sessionId=bb_3f9a2c71e4d8"
}
```

```javascript
import { chromium } from "playwright-core";

const sessionId = "bb_3f9a2c71e4d8";
const res = await fetch(`https://api.browserbase.com/v1/sessions/${sessionId}`, {
  headers: { "X-BB-API-Key": process.env.BROWSERBASE_API_KEY },
});
const session = await res.json();
const browser = await chromium.connectOverCDP(session.connectUrl);
const page = browser.contexts()[0].pages()[0];
await page.getByText("More information").first().click();
console.log(JSON.stringify({ ok: true, url: page.url(), title: await page.title() }));
await browser.close();
```

```json
{ "ok": true, "url": "https://www.iana.org/help/example-domains", "title": "Example Domains" }
```
