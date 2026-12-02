Responses show the documented shape with invented values.

## open_pr_to_repo_path

Creates the branch `artemis/why-webhooks-fail`, commits one file to it and opens a draft pull request against `main`. Four calls, run in order.

```bash
BASE_SHA=$(curl -s \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2026-03-10" \
  https://api.github.com/repos/acme-dev/acme-site/git/ref/heads/main | python3 -c 'import json,sys; print(json.load(sys.stdin)["object"]["sha"])')

curl -s -X POST \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2026-03-10" \
  https://api.github.com/repos/acme-dev/acme-site/git/refs \
  -d "{\"ref\": \"refs/heads/artemis/why-webhooks-fail\", \"sha\": \"$BASE_SHA\"}"

curl -s -X PUT \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2026-03-10" \
  https://api.github.com/repos/acme-dev/acme-site/contents/content/blog/why-webhooks-fail.md \
  -d '{"message": "Add post: Why webhooks fail silently", "content": "IyBXaHkgd2ViaG9va3MgZmFpbCBzaWxlbnRseQo=", "branch": "artemis/why-webhooks-fail"}'

curl -s -X POST \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2026-03-10" \
  https://api.github.com/repos/acme-dev/acme-site/pulls \
  -d '{"title": "Add post: Why webhooks fail silently", "head": "artemis/why-webhooks-fail", "base": "main", "body": "Draft from Artemis, approved in decision d_41.", "draft": true}'
```

Response from the final call, trimmed to the fields the adapter reads:

```json
{
  "number": 214,
  "html_url": "https://github.com/acme-dev/acme-site/pull/214",
  "state": "open",
  "draft": true,
  "title": "Add post: Why webhooks fail silently",
  "head": { "ref": "artemis/why-webhooks-fail" },
  "base": { "ref": "main" }
}
```

Interface return:

```json
{
  "pr_number": 214,
  "url": "https://github.com/acme-dev/acme-site/pull/214",
  "branch": "artemis/why-webhooks-fail"
}
```

## create_cms_entry

GitHub has no CMS entries, so the adapter makes no call.

```json
{
  "error": "unsupported",
  "detail": "GitHub has no CMS entries; use open_pr_to_repo_path to commit the content as a file"
}
```
