# Treg enrichment example calls

Responses show the documented shape with invented values. Set `TREG_TOKEN` in the environment; add `TREG_ORG` when the token is a personal sign-in.

## email_or_domain_to_profile

### With an email

Calls Hunter's Email Enrichment through Treg.

```bash
curl -s -G "https://treg.to/call/hunter/people/find" \
  --data-urlencode "email=ana@tidemark.example" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "X-Treg-Org: $TREG_ORG" \
  -D -
```

Response (the `X-Treg-Cost-Micro` header reports the cost of the call):

```json
{
  "data": {
    "name": { "fullName": "Ana Ruiz", "givenName": "Ana", "familyName": "Ruiz" },
    "email": "ana@tidemark.example",
    "location": "Lisbon, Portugal",
    "employment": {
      "domain": "tidemark.example",
      "name": "Tidemark",
      "title": "Head of Platform",
      "role": "engineering",
      "seniority": "senior"
    },
    "linkedin": { "handle": "in/anaruiz" },
    "twitter": { "handle": "anaruiz" }
  },
  "meta": { "email": "ana@tidemark.example" }
}
```

Interface return:

```json
{
  "kind": "person",
  "name": "Ana Ruiz",
  "title": "Head of Platform",
  "company": "Tidemark",
  "domain": "tidemark.example",
  "location": "Lisbon, Portugal",
  "links": {
    "linkedin": "https://www.linkedin.com/in/anaruiz",
    "x": "https://x.com/anaruiz"
  },
  "source": "treg:hunter",
  "confidence": "medium"
}
```

### With a domain

Calls Hunter's Company Enrichment through Treg.

```bash
curl -s -G "https://treg.to/call/hunter/companies/find" \
  --data-urlencode "domain=tidemark.example" \
  -H "X-Treg-Token: $TREG_TOKEN" \
  -H "X-Treg-Org: $TREG_ORG" \
  -D -
```

Response:

```json
{
  "data": {
    "name": "Tidemark",
    "legalName": "Tidemark Labs Ltd",
    "domain": "tidemark.example",
    "description": "Webhook delivery you can see",
    "foundedYear": 2022,
    "location": "Lisbon, Portugal",
    "linkedin": { "handle": "company/tidemark" },
    "twitter": { "handle": "tidemarkhq" },
    "metrics": { "employees": "11-50" }
  },
  "meta": { "domain": "tidemark.example" }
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
    "website": "https://tidemark.example",
    "linkedin": "https://www.linkedin.com/company/tidemark",
    "x": "https://x.com/tidemarkhq"
  },
  "source": "treg:hunter",
  "confidence": "medium"
}
```

### No information

Hunter answers 404 when it has nothing for the address or domain. The adapter returns an empty result:

```json
{}
```
