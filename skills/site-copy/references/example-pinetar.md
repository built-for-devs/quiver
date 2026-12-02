# Example: Site copy for Pinetar

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Pinetar is an invented company: a remote build cache for CI. The page shown is its product page for the cache. Sources and figures are invented for this example.

## Title block

# Site copy: Remote cache

Path: /product/remote-cache · Audience: ci-owners · 2026-09-09 · Owner: Hana Okoye (content) · Page brief: artifacts/197 · Quiver: artifacts/203

## 1. Page job and visitor

The page convinces a CI owner to try the cache on one repository.

| Field | Value |
|---|---|
| Job | Convince a visitor to try |
| Primary call to action | Start a free trial |
| Visitor arrives from | Search "remote cache for CI" and the docs sidebar |
| Visitor's question, in their words | "Will this cut our build time without rewriting our pipeline?" (research/44) |
| Success measure | Trial starts from this page, per week, in analytics |

## 2. Meta

| Element | Text | Characters |
|---|---|---|
| Title | Remote cache for CI builds, no pipeline rewrite | 47 |
| Description | Pinetar caches build outputs across CI runs. Median build time fell from 14 to 6 minutes in our March benchmark. Try it on one repository. | 138 |
| Social title | Pinetar remote cache: faster CI without rewriting it | 52 |

## 3. Hero

| Element | Recommended | Alternate 1 | Alternate 2 |
|---|---|---|---|
| H1 | A remote cache for CI that you add in one step | Stop rebuilding what has not changed | CI builds in 6 minutes instead of 14 |
| Subhead | Pinetar stores build outputs between runs. Median build time fell from 14 to 6 minutes in our March benchmark of 38 repositories. | Pinetar skips unchanged work across CI runs, on every runner. | The March benchmark of 38 repositories, method published. |
| Primary call to action | Start a free trial | Try it on one repository | See the benchmark |
| Secondary call to action | Read the setup guide | Read the setup guide | Start a free trial |

## 4. Sections

### 1. What it changes in your pipeline

Add one line to your CI config. Pinetar stores each task's outputs, keyed by its inputs. Any other run on any runner downloads the output instead of rebuilding it.

```yaml
- uses: pinetar/cache@v2
  with:
    token: ${{ secrets.PINETAR_TOKEN }}
```

Proof: P-1, setup measured on 12 repositories at a median of 4 minutes. Link: Setup guide.

### 2. How much faster

Median build time fell from 14 to 6 minutes across 38 repositories in the March 2026 benchmark. The method, the repositories' sizes and the raw results are published.

Proof: P-2. Link: Benchmark method.

### 3. When it does not help

A repository whose tasks are all unique per commit sees little benefit. Pinetar shows the hit rate per task in the dashboard, so you can see it before you pay.

Proof: P-3 (hit-rate view). Link: Hit rate docs.

### 4. What it costs

Pricing is per runner-minute saved, billed monthly, with a cap you set. Link to the pricing page, which holds the figures.

Proof: pricing page. Link: Pricing.

## 5. Objections answered on this page

| Objection | Where it is answered | Answer on the page | Proof |
|---|---|---|---|
| "We cannot send build outputs to a third party." | FAQ 3 | Outputs are encrypted at rest with a key you hold; you can self-host the store | P-4 |
| "Our builds are already fast." | Section 3 | The hit-rate view shows whether the cache will help before you pay | P-3 |
| "It will change our pipeline." | Section 1 | One line in the config; removing it restores the old behavior | P-1 |

Open: the claim "no vendor lock-in" has no proof entry; task assigned to Hana Okoye.

## 6. FAQ

### Does Pinetar store my source code?

No. Pinetar stores build outputs and their input hashes, not source files. Outputs are encrypted at rest. Source: research/47.

### Does it work with self-hosted runners?

Yes. Any runner that can reach the store over HTTPS can read and write the cache. Source: support/2026-05-02.

### Can I run the store myself?

Yes. The store is a container image with the same API. Source: docs/self-host.

## 7. Closing call to action and links

Try the cache on one repository. If the hit rate is low, you will see it in the first day of runs.

| Link text | Destination | Why here |
|---|---|---|
| Setup guide | /docs/setup | The next step after the call to action |
| Benchmark method | /blog/march-benchmark | Backs the speed claim |
| Pricing | /pricing | The cost objection |

## 8. Claims ledger

| Claim or number | Where it appears | Proof point or research entry | Allowed on this page |
|---|---|---|---|
| Median build time 14 to 6 minutes, 38 repositories, March 2026 | Meta, hero, section 2 | P-2 | yes |
| Setup median 4 minutes on 12 repositories | Section 1 | P-1 | yes |
| Hit-rate view per task | Section 3 | P-3 | yes |
| Encrypted at rest with a customer-held key | FAQ 1, objections | P-4 | restricted: docs and security page |
| No vendor lock-in | removed | none | no |

## 9. Publishing

| Item | Value |
|---|---|
| Publish adapter | connected (GitHub repo) |
| Repository | pinetar/site |
| Path | content/product/remote-cache.mdx |
| Format | MDX with front matter fields title, description |
| Pull request | none; opened only when the decision is answered yes |

## Open decisions

1. Open a PR with the copy for /product/remote-cache in pinetar/site? Recommend: yes, score 8.4 of 10.
2. Evidence for "no vendor lock-in", owner Hana Okoye. Recommend: leave the claim out unless a proof point exists.
3. P-4 allows use on the security page; extend it to this page? Recommend: yes, owner Hana Okoye.
