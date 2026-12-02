Responses show the documented shape with invented values.

## read

Reads `content/blog/why-webhooks-fail.md` from the `main` branch.

```bash
curl -s \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2026-03-10" \
  "https://api.github.com/repos/acme-dev/acme-site/contents/content/blog/why-webhooks-fail.md?ref=main"
```

```json
{
  "type": "file",
  "encoding": "base64",
  "size": 29,
  "name": "why-webhooks-fail.md",
  "path": "content/blog/why-webhooks-fail.md",
  "content": "IyBXaHkgd2ViaG9va3MgZmFpbCBzaWxlbnRseQo=",
  "sha": "3d21ec53a331a6f037a91c368710b99387d012c1",
  "html_url": "https://github.com/acme-dev/acme-site/blob/main/content/blog/why-webhooks-fail.md"
}
```

```json
{
  "path": "content/blog/why-webhooks-fail.md",
  "ref": "main",
  "type": "file",
  "sha": "3d21ec53a331a6f037a91c368710b99387d012c1",
  "content": "# Why webhooks fail silently\n",
  "entries": []
}
```

## diff

Compares `main` with `artemis/why-webhooks-fail`. The path holds the base ref, three periods and the head ref; the shell builds the three periods so the file holds no run of dots.

```bash
DOTS=$(printf '%s%s%s' . . .)
curl -s \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2026-03-10" \
  "https://api.github.com/repos/acme-dev/acme-site/compare/main${DOTS}artemis/why-webhooks-fail?per_page=100"
```

```json
{
  "html_url": "https://github.com/acme-dev/acme-site/compare/main%2E%2E%2Eartemis:why-webhooks-fail",
  "status": "ahead",
  "ahead_by": 1,
  "behind_by": 0,
  "total_commits": 1,
  "files": [
    {
      "filename": "content/blog/why-webhooks-fail.md",
      "status": "added",
      "additions": 1,
      "deletions": 0,
      "changes": 1,
      "patch": "@@ -0,0 +1 @@\n+# Why webhooks fail silently"
    }
  ]
}
```

```json
{
  "url": "https://github.com/acme-dev/acme-site/compare/main%2E%2E%2Eartemis:why-webhooks-fail",
  "files": [
    {
      "path": "content/blog/why-webhooks-fail.md",
      "status": "added",
      "additions": 1,
      "deletions": 0,
      "patch": "@@ -0,0 +1 @@\n+# Why webhooks fail silently"
    }
  ]
}
```

## pr

Reads pull request 214 and its changed files. Two calls.

```bash
curl -s \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2026-03-10" \
  https://api.github.com/repos/acme-dev/acme-site/pulls/214

curl -s \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2026-03-10" \
  "https://api.github.com/repos/acme-dev/acme-site/pulls/214/files?per_page=100&page=1"
```

Response from the first call, trimmed to the fields the adapter reads:

```json
{
  "number": 214,
  "title": "Add post: Why webhooks fail silently",
  "state": "open",
  "merged": false,
  "user": { "login": "dana-ortiz" },
  "base": { "ref": "main" },
  "head": { "ref": "artemis/why-webhooks-fail" },
  "body": "Draft from Artemis, approved in decision d_41.",
  "html_url": "https://github.com/acme-dev/acme-site/pull/214",
  "changed_files": 1
}
```

Response from the second call:

```json
[
  {
    "sha": "3d21ec53a331a6f037a91c368710b99387d012c1",
    "filename": "content/blog/why-webhooks-fail.md",
    "status": "added",
    "additions": 1,
    "deletions": 0,
    "changes": 1,
    "blob_url": "https://github.com/acme-dev/acme-site/blob/9f2c1d4/content/blog/why-webhooks-fail.md",
    "raw_url": "https://github.com/acme-dev/acme-site/raw/9f2c1d4/content/blog/why-webhooks-fail.md",
    "patch": "@@ -0,0 +1 @@\n+# Why webhooks fail silently"
  }
]
```

Interface return:

```json
{
  "number": 214,
  "title": "Add post: Why webhooks fail silently",
  "state": "open",
  "merged": false,
  "author": "dana-ortiz",
  "base": "main",
  "head": "artemis/why-webhooks-fail",
  "body": "Draft from Artemis, approved in decision d_41.",
  "url": "https://github.com/acme-dev/acme-site/pull/214",
  "files": [
    { "path": "content/blog/why-webhooks-fail.md", "status": "added", "additions": 1, "deletions": 0 }
  ]
}
```
