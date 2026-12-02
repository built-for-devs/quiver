# Dev Trace enrichment example calls

Real runs of Dev Trace at commit `c7b4bcd`, made with no vendor keys in the environment and no `GITHUB_TOKEN`, on 2026-12-02. The outputs below are what the engine printed, unedited. The addresses are a public role mailbox and the README's own non-existent example, so no private person is looked up.

## email_or_domain_to_profile

### With an email, free layers: a role mailbox

```bash
env -u HUNTER_API_KEY -u TABSTACK_API_KEY -u SIXTYFOUR_API_KEY -u DEV_TRACE_ALLOW_DEEP \
  node "$DEV_TRACE_DIR/scripts/dev-trace.mjs" support@github.com --max-depth 2 --no-bio --pretty
```

The run reached the network (DNS, Gravatar, the github.com homepage, GitHub's user search). Output:

```json
{
  "meta": {
    "email": "support@github.com",
    "depths_run": [
      0,
      1,
      2
    ],
    "match_status": "probable",
    "generated_at": "2026-12-02T01:50:18.856Z",
    "validation": {
      "syntax": true,
      "mx": true,
      "disposable": false
    }
  },
  "profile": {
    "name": {
      "value": "GitHub Pages themes",
      "confidence": 0.8,
      "sources": [
        "github"
      ],
      "conflict": {
        "value": "github",
        "sources": [
          "gravatar"
        ]
      }
    },
    "avatar": {
      "value": "https://2.gravatar.com/avatar/1c939d069387dc23bf4d3c19babd3b32cc05e079801ce2d8e2417a839b77e8ce",
      "confidence": 0.8,
      "sources": [
        "gravatar"
      ],
      "conflict": null
    },
    "company_name": {
      "value": "GitHub",
      "confidence": 0.5,
      "sources": [
        "domain"
      ],
      "conflict": null
    },
    "company_description": {
      "value": "Join the world&#39;s most widely adopted, AI-powered developer platform where millions of developers, businesses, and the largest open source community build software that advances humanity.",
      "confidence": 0.5,
      "sources": [
        "domain"
      ],
      "conflict": null
    },
    "company_domain": {
      "value": "github.com",
      "confidence": 0.9,
      "sources": [
        "domain"
      ],
      "conflict": null
    },
    "github_login": {
      "value": "pages-themes",
      "confidence": 0.85,
      "sources": [
        "github"
      ],
      "conflict": null
    },
    "social_github": {
      "value": "https://github.com/pages-themes",
      "confidence": 0.9,
      "sources": [
        "github"
      ],
      "conflict": null
    },
    "website": {
      "value": "https://pages.github.com",
      "confidence": 0.6,
      "sources": [
        "github"
      ],
      "conflict": null
    },
    "github_public_repos": {
      "value": 14,
      "confidence": 0.9,
      "sources": [
        "github"
      ],
      "conflict": null
    },
    "github_followers": {
      "value": 776,
      "confidence": 0.9,
      "sources": [
        "github"
      ],
      "conflict": null
    }
  }
}
```

What it shows: the address is a role mailbox, so the GitHub account that lists it (`pages-themes`, a GitHub Pages organization) and the Gravatar name are not the company. `name` also carries a `conflict` between the two. The adapter maps this as a company and drops the account-matched fields, keeping the homepage's company fields with their envelopes:

```json
{
  "kind": "company",
  "name": "GitHub",
  "title": null,
  "company": "GitHub",
  "domain": "github.com",
  "location": null,
  "links": {},
  "source": "dev-trace",
  "confidence": "medium",
  "fields": {
    "name": {
      "value": "GitHub",
      "confidence": 0.5,
      "sources": [
        "domain"
      ],
      "conflict": null
    },
    "company": {
      "value": "GitHub",
      "confidence": 0.5,
      "sources": [
        "domain"
      ],
      "conflict": null
    },
    "domain": {
      "value": "github.com",
      "confidence": 0.9,
      "sources": [
        "domain"
      ],
      "conflict": null
    }
  },
  "match_status": "probable",
  "depths_run": [
    0,
    1,
    2
  ],
  "errors": []
}
```

`company_description` is not an interface field, so it is not returned. The homepage fields carry confidence 0.5 from one source (`domain`); `artemis:enrich` labels them single source.

### With an email that matches nothing

The README's own no-match example: the domain does not exist, so no source matches and no key is used.

```bash
env -u HUNTER_API_KEY -u TABSTACK_API_KEY -u SIXTYFOUR_API_KEY -u DEV_TRACE_ALLOW_DEEP \
  node "$DEV_TRACE_DIR/scripts/dev-trace.mjs" no-such-person@example.invalid --max-depth 2 --no-bio --pretty
```

Output:

```json
{
  "meta": {
    "email": "no-such-person@example.invalid",
    "depths_run": [
      0,
      1,
      2
    ],
    "match_status": "unverified_candidates",
    "errors": [
      "domain: fetch failed"
    ],
    "generated_at": "2026-12-02T01:50:20.593Z",
    "validation": {
      "syntax": true,
      "mx": false,
      "disposable": false
    }
  },
  "profile": {}
}
```

The adapter returns:

```json
{
  "match_status": "unverified_candidates",
  "depths_run": [
    0,
    1,
    2
  ],
  "errors": [
    "domain: fetch failed"
  ]
}
```

with no interface fields: an empty `profile` is an empty result, never a guess.

### With a domain

Dev Trace takes an email address only. The adapter returns, without running the engine:

```json
{ "error": "unsupported", "detail": "Dev Trace looks up an email address, not a domain. Use enrichment-github (free) or enrichment-treg for a domain." }
```

### Paid layers

Not shown: no vendor key was used for these examples. With `HUNTER_API_KEY` passed, Dev Trace adds `meta.verification` (Hunter's status, result and score) and, at depth 4, `role`, `seniority`, `social_linkedin` and `social_twitter`; the adapter maps `role` to `title` and the two links to `links.linkedin` and `links.x`, each with its envelope.
