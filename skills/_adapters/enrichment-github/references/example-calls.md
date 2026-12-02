# GitHub enrichment example calls

Responses show the documented shape with invented values. Set `GITHUB_TOKEN` in the environment.

## email_or_domain_to_profile

### With an email

Searches public emails, then reads the matching user.

```bash
curl -s -G "https://api.github.com/search/users" \
  --data-urlencode "q=ana@tidemark.example in:email type:user" \
  --data-urlencode "per_page=5" \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2022-11-28"

curl -s "https://api.github.com/users/anaruiz" \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2022-11-28"
```

Search response:

```json
{
  "total_count": 1,
  "incomplete_results": false,
  "items": [
    {
      "login": "anaruiz",
      "id": 4081123,
      "type": "User",
      "html_url": "https://github.com/anaruiz",
      "score": 1
    }
  ]
}
```

User response:

```json
{
  "login": "anaruiz",
  "id": 4081123,
  "html_url": "https://github.com/anaruiz",
  "type": "User",
  "name": "Ana Ruiz",
  "company": "@tidemark",
  "blog": "https://tidemark.example",
  "location": "Lisbon, Portugal",
  "email": "ana@tidemark.example",
  "bio": "Platform engineer",
  "twitter_username": "anaruiz"
}
```

Interface return:

```json
{
  "kind": "person",
  "name": "Ana Ruiz",
  "title": null,
  "company": "tidemark",
  "domain": "tidemark.example",
  "location": "Lisbon, Portugal",
  "links": {
    "github": "https://github.com/anaruiz",
    "website": "https://tidemark.example",
    "x": "https://x.com/anaruiz"
  },
  "source": "github",
  "confidence": "high"
}
```

### With a domain

Searches organizations by name, then keeps the one whose website matches the domain.

```bash
curl -s -G "https://api.github.com/search/users" \
  --data-urlencode "q=tidemark in:login in:name type:org" \
  --data-urlencode "per_page=5" \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2022-11-28"

curl -s "https://api.github.com/orgs/tidemark" \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2022-11-28"
```

Search response:

```json
{
  "total_count": 1,
  "incomplete_results": false,
  "items": [
    {
      "login": "tidemark",
      "id": 9120441,
      "type": "Organization",
      "html_url": "https://github.com/tidemark",
      "score": 1
    }
  ]
}
```

Organization response:

```json
{
  "login": "tidemark",
  "name": "Tidemark",
  "blog": "https://www.tidemark.example",
  "location": "Lisbon, Portugal",
  "email": null,
  "description": "Webhook delivery you can see",
  "html_url": "https://github.com/tidemark",
  "public_repos": 18,
  "followers": 640,
  "twitter_username": "tidemarkhq"
}
```

Interface return:

```json
{
  "kind": "company",
  "name": "Tidemark",
  "title": null,
  "company": "Tidemark",
  "domain": "tidemark.example",
  "location": "Lisbon, Portugal",
  "links": {
    "github": "https://github.com/tidemark",
    "website": "https://www.tidemark.example",
    "x": "https://x.com/tidemarkhq"
  },
  "source": "github",
  "confidence": "high"
}
```

### No match

A search with `total_count` of 0, or a user whose public email differs from the input, returns an empty result:

```json
{}
```
