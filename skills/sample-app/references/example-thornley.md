# Example: Sample app for Thornley Auth

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Thornley Auth is an invented hosted authentication service with a Node SDK.

## Title block

# Sample app: thornley-express-starter

Audience: backend-engineers · 2026-11-24 · Owner: SDK team · thornley-example/starters, /express · Quiver: artifact spp-0009

## 1. Audience and first project

| Candidate | Job | Stack | Shows of the product | Chosen | Reason |
|---|---|---|---|---|---|
| Small API with a protected route | Protect one route | Node, Express | Session verification | yes | Research res-301: "first thing I do is lock a route" |
| Notes app with login | Login plus data | Next.js, Postgres | Sessions, UI | no | Needs a database and a UI the team would maintain |
| CLI sign-in | Device login | Node | Device flow | no | Research names web backends |

## 2. Scope

| In scope | Out of scope | Why |
|---|---|---|
| Verify a session on one route | Sign-up and login screens | Thornley hosts them |
| Return 401 without a session (the production concern: error handling) | Database | The core loop needs none |
| One smoke test | Deploy button | Maintenance cost |

## 3. Stack

| Choice | Value | Why | Skipped |
|---|---|---|---|
| Runtime | Node 20.6 or higher | `engines` in the SDK's package.json; `--env-file` needs 20.6 | Bun: audience research names Node |
| Framework | Express 4.19.2 | Used in the SDK's own examples | Fastify: not in the examples |
| Test runner | `node --test` | Built in | Jest: extra dependency |
| CI | GitHub Actions | The SDK repo uses it | None |

## 4. Files

```text
express/
  .env.example
  .gitignore
  package.json
  README.md
  src/auth.js
  src/server.js
  test/auth.test.js
  .github/workflows/ci.yml
```

### .env.example

```text
THORNLEY_SECRET_KEY=replace-with-your-secret-key
PORT=3000
```

### package.json

```json
{
  "name": "thornley-express-starter",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node --env-file=.env src/server.js",
    "test": "node --test"
  },
  "engines": {
    "node": ">=20.6"
  },
  "dependencies": {
    "@thornley/node": "2.3.1",
    "express": "4.19.2"
  }
}
```

### src/auth.js

```js
import { Thornley } from "@thornley/node";

const thornley = new Thornley({ secretKey: process.env.THORNLEY_SECRET_KEY });

export async function requireSession(req, res, next) {
  try {
    req.session = await thornley.sessions.verify(req.headers.cookie ?? "");
    next();
  } catch (error) {
    res.status(401).json({ error: "unauthorized" });
  }
}
```

### src/server.js

```js
import express from "express";
import { requireSession } from "./auth.js";

const app = express();

app.get("/me", requireSession, (req, res) => {
  res.json({ id: req.session.userId, email: req.session.email });
});

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  console.log(`listening on http://localhost:${port}`);
});
```

### test/auth.test.js

```js
import test from "node:test";
import assert from "node:assert/strict";

test("requireSession rejects a request with no cookie", async () => {
  const { requireSession } = await import("../src/auth.js");
  let status = 0;
  const res = {
    status(code) {
      status = code;
      return this;
    },
    json() {},
  };
  await requireSession({ headers: {} }, res, () => {});
  assert.equal(status, 401);
});
```

### .github/workflows/ci.yml

```yaml
name: ci
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm test
        env:
          THORNLEY_SECRET_KEY: placeholder-for-tests
```

The README follows the `readme-writer` shape and repeats section 5.

## 5. Run it

Put your sandbox secret key in `.env` after copying it.

```bash
npm install
cp .env.example .env
npm start
```

```text
listening on http://localhost:3000
```

## 6. Verification

Scratch directory, Node 20.11, sandbox key from `THORNLEY_SECRET_KEY` in the person's shell.

| Check | Command | Result | Evidence |
|---|---|---|---|
| Install | `npm install` | passed | 58 packages, exit 0 |
| Test | `npm test` | passed | 1 test, 1 pass |
| Start | `npm start` | passed | `listening on http://localhost:3000` |
| Production concern | `curl -i http://localhost:3000/me` | passed | `HTTP/1.1 401 Unauthorized` |
| Core loop with a session | `curl -i --cookie "thornley_session=$SESSION" http://localhost:3000/me` | not run | No sandbox session available |

## 7. Maintenance

| Product surface | Used in | Check by |
|---|---|---|
| `Thornley` constructor `secretKey` | src/auth.js | `code-examples` on each release |
| `thornley.sessions.verify` | src/auth.js | `code-examples` and test/auth.test.js |

## Open decisions

1. The core loop with a valid session was not run. Supply a sandbox session cookie, or accept the PR without it? Recommend: supply one; the decision recommends no without that run.
2. Add a Fastify variant as a second sample? Recommend: no; research names Express.
