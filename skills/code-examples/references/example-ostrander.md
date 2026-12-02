# Example: Code examples for Ostrander

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Ostrander is an invented managed vector search service with Python and TypeScript clients.

## Title block

# Code examples: Ostrander 2.1.0

Audience: ml-engineers · 2026-11-24 · Owner: SDK team · ostrander-example/ostrander, /examples · Quiver: artifact cex-0023

## 1. Summary

Target version 2.1.0; examples pin 2.0.3.

| Status | Examples |
|---|---|
| Current | 1 |
| Stale | 1 |
| Broken | 1 |
| Unverified | 2 |
| New proposed | 1 |

## 2. Inventory

| Example | Language | Pinned | Concept | Status | Evidence | Not run because |
|---|---|---|---|---|---|---|
| examples/python/quickstart.py | Python | ostrander==2.0.3 | create index, search | Broken | `TypeError: search() got an unexpected keyword argument 'top_k'` | |
| examples/python/filters.py | Python | ostrander==2.0.3 | metadata filter | Current | Ran with `OSTRANDER_API_KEY`; printed 2 matches | |
| examples/ts/quickstart.ts | TypeScript | @ostrander/client@2.0.3 | create index, search | Stale | Warning `api_url is deprecated, use base_url`, changelog 2.1.0 | |
| examples/ts/delete.ts | TypeScript | @ostrander/client@2.0.3 | delete index | Unverified | `deleteIndex` exists, `src/index.ts:77` | deletes data |
| docs/quickstart.md:20 | Python | none | copy of quickstart.py | Unverified | Differs from quickstart.py by 4 lines | rendered page not checked: no browser adapter |

## 3. Fixes

### examples/python/quickstart.py (Broken)

Cause: `top_k` was renamed to `limit` in 2.1.0 (`ostrander/index.py:112`).

```diff
--- a/examples/python/quickstart.py
+++ b/examples/python/quickstart.py
@@ -9 +9 @@
-results = index.search(query="red running shoes", top_k=3)
+results = index.search(query="red running shoes", limit=3)
```

```diff
--- a/examples/python/requirements.txt
+++ b/examples/python/requirements.txt
@@ -1 +1 @@
-ostrander==2.0.3
+ostrander==2.1.0
```

### examples/ts/quickstart.ts (Stale)

Cause: `apiUrl` renamed `baseUrl`; the old name warns (changelog 2.1.0).

```diff
--- a/examples/ts/quickstart.ts
+++ b/examples/ts/quickstart.ts
@@ -4 +4 @@
-const client = new Client({ apiKey: process.env.OSTRANDER_API_KEY, apiUrl: "https://api.ostrander.example" });
+const client = new Client({ apiKey: process.env.OSTRANDER_API_KEY, baseUrl: "https://api.ostrander.example" });
```

## 4. New examples

### Batch upsert (Added in 2.1.0; stage First Value)

File: `examples/python/batch_upsert.py`. Run: `python examples/python/batch_upsert.py`. Expected output:

```text
a 1.0
b 0.714
```

```python
import os

from ostrander import Client

client = Client(api_key=os.environ["OSTRANDER_API_KEY"])
index = client.create_index(name="batch-demo", dimension=3)

index.upsert_batch(
    [
        {"id": "a", "vector": [0.1, 0.2, 0.3]},
        {"id": "b", "vector": [0.3, 0.2, 0.1]},
    ]
)

for match in index.search(vector=[0.1, 0.2, 0.3], limit=2):
    print(match.id, round(match.score, 3))

client.delete_index("batch-demo")
```

## 5. Not verified

| Item | Reason | What would unlock it |
|---|---|---|
| examples/ts/delete.ts | Deletes data | A sandbox project the run may delete from |
| docs/quickstart.md rendered page | No browser adapter connected | Connect a browser adapter (Browserbase or Playwright local) |

## Open decisions

1. Include `docs/quickstart.md` code from `examples/python/quickstart.py` instead of keeping a copy? Recommend: yes, so the two cannot differ.
2. Add a CI job that runs every example in a sandbox project on each release tag? Recommend: yes, owner SDK team.
3. `upsert_batch` also has a TypeScript form. Write that example in this pass? Recommend: yes, as the second new example.
