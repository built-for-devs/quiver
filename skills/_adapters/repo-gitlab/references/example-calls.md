Responses show the documented shape with invented values.

## read

Reads `content/blog/why-webhooks-fail.md` from the `main` branch of project `acme-dev/acme-site`. The project path and the file path are URL-encoded.

```bash
curl -s \
  -H "PRIVATE-TOKEN: $GITLAB_TOKEN" \
  "https://gitlab.com/api/v4/projects/acme-dev%2Facme-site/repository/files/content%2Fblog%2Fwhy-webhooks-fail.md?ref=main"
```

```json
{
  "file_name": "why-webhooks-fail.md",
  "file_path": "content/blog/why-webhooks-fail.md",
  "size": 29,
  "encoding": "base64",
  "content": "IyBXaHkgd2ViaG9va3MgZmFpbCBzaWxlbnRseQo=",
  "content_sha256": "b6a1c3f7e0d94a5d8c2f1e7b3a49d6c05f8e2b1a7d3c4e96f0a1b2c3d4e5f607",
  "ref": "main",
  "blob_id": "79f7bbd25901e8334750839545a9bd021f0e4c83",
  "commit_id": "d5a3ff139356ce33e37e73add446f16869741b50",
  "last_commit_id": "570e7b2abdd848b95f2f578043fc23bd6f6fd24d",
  "execute_filemode": false
}
```

```json
{
  "path": "content/blog/why-webhooks-fail.md",
  "ref": "main",
  "type": "file",
  "sha": "79f7bbd25901e8334750839545a9bd021f0e4c83",
  "content": "# Why webhooks fail silently\n",
  "entries": []
}
```

## diff

Compares `main` with `artemis/why-webhooks-fail`. The branch name is URL-encoded.

```bash
curl -s \
  -H "PRIVATE-TOKEN: $GITLAB_TOKEN" \
  "https://gitlab.com/api/v4/projects/acme-dev%2Facme-site/repository/compare?from=main&to=artemis%2Fwhy-webhooks-fail"
```

```json
{
  "commit": {
    "id": "8f3a1c2d4e5b6a7980f1e2d3c4b5a69788796a5b",
    "short_id": "8f3a1c2d",
    "title": "Add post: Why webhooks fail silently"
  },
  "commits": [
    {
      "id": "8f3a1c2d4e5b6a7980f1e2d3c4b5a69788796a5b",
      "short_id": "8f3a1c2d",
      "title": "Add post: Why webhooks fail silently"
    }
  ],
  "diffs": [
    {
      "old_path": "content/blog/why-webhooks-fail.md",
      "new_path": "content/blog/why-webhooks-fail.md",
      "new_file": true,
      "renamed_file": false,
      "deleted_file": false,
      "diff": "@@ -0,0 +1 @@\n+# Why webhooks fail silently\n"
    }
  ],
  "compare_timeout": false,
  "compare_same_ref": false,
  "web_url": "https://gitlab.com/acme-dev/acme-site/-/compare/main?to=artemis%2Fwhy-webhooks-fail"
}
```

```json
{
  "url": "https://gitlab.com/acme-dev/acme-site/-/compare/main?to=artemis%2Fwhy-webhooks-fail",
  "files": [
    {
      "path": "content/blog/why-webhooks-fail.md",
      "status": "added",
      "additions": 1,
      "deletions": 0,
      "patch": "@@ -0,0 +1 @@\n+# Why webhooks fail silently\n"
    }
  ]
}
```

## pr

Reads merge request 37 and its diffs. Two calls.

```bash
curl -s \
  -H "PRIVATE-TOKEN: $GITLAB_TOKEN" \
  "https://gitlab.com/api/v4/projects/acme-dev%2Facme-site/merge_requests/37"

curl -s \
  -H "PRIVATE-TOKEN: $GITLAB_TOKEN" \
  "https://gitlab.com/api/v4/projects/acme-dev%2Facme-site/merge_requests/37/diffs?per_page=100&page=1"
```

Response from the first call, trimmed to the fields the adapter reads:

```json
{
  "iid": 37,
  "title": "Add post: Why webhooks fail silently",
  "state": "opened",
  "author": { "username": "dana-ortiz" },
  "source_branch": "artemis/why-webhooks-fail",
  "target_branch": "main",
  "description": "Draft from Artemis, approved in decision d_41.",
  "web_url": "https://gitlab.com/acme-dev/acme-site/-/merge_requests/37",
  "merged_at": null
}
```

Response from the second call:

```json
[
  {
    "old_path": "content/blog/why-webhooks-fail.md",
    "new_path": "content/blog/why-webhooks-fail.md",
    "a_mode": "0",
    "b_mode": "100644",
    "diff": "@@ -0,0 +1 @@\n+# Why webhooks fail silently\n",
    "new_file": true,
    "renamed_file": false,
    "deleted_file": false,
    "collapsed": false,
    "too_large": false,
    "generated_file": false
  }
]
```

Interface return:

```json
{
  "number": 37,
  "title": "Add post: Why webhooks fail silently",
  "state": "open",
  "merged": false,
  "author": "dana-ortiz",
  "base": "main",
  "head": "artemis/why-webhooks-fail",
  "body": "Draft from Artemis, approved in decision d_41.",
  "url": "https://gitlab.com/acme-dev/acme-site/-/merge_requests/37",
  "files": [
    { "path": "content/blog/why-webhooks-fail.md", "status": "added", "additions": 1, "deletions": 0 }
  ]
}
```
