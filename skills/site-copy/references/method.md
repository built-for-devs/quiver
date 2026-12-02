# Method detail

Framework detail `site-copy` loads when a step needs it.

## Page jobs

| Job | Page types | Primary call to action | Success measure |
|---|---|---|---|
| Convince to try | Homepage, product, feature | Start trial, install, read quickstart | Trial or install starts from the page |
| Compare | Alternative and versus pages | Start trial, see migration guide | Click to trial or migration guide |
| Price | Pricing | Choose a plan, talk to sales | Plan selections, sales contacts |
| Orient | About, docs landing | Go to the next page | Click-through to product or docs |
| Prove | Security, case study, benchmark | Read the detail, contact | Document opens, contacts |

A page with two jobs is split. The proposal states which two and what each page would do; the person decides.

## Hero rules

| Element | Rule |
|---|---|
| H1 | 12 words or fewer. Says what it is and for whom, or the outcome. Uses the audience's term for the thing. |
| Subhead | 30 words or fewer. Adds how it works or the strongest proof. |
| Primary call to action | A verb and an object. One per page. |
| Secondary call to action | A lower-commitment step (read the guide). Optional. |
| Alternates | Two, differing in claim or angle. The recommended version goes on the page. |

Test the H1: delete the product name; would a visitor still know whether the page is for them? If not, rewrite.

## Section rules

1. The heading is the question the visitor has, or the claim.
2. The first sentence is the answer.
3. Proof sits in the same section as the claim.
4. A developer-facing section shows what the developer will see: a command, a config line, a response, a screenshot description. Code samples are real and run as written.
5. Limits are stated where the visitor would hit them.
6. Numbers carry their period, sample and method, or link to where those are published.
7. Sections follow the visitor's order of doubt: what is it, does it work, what does it cost, what can go wrong.

## Answer-first FAQ

Format:

```
### Does Pinetar store my source code?

No. Pinetar stores build outputs and their input hashes, not source files. Outputs are encrypted at rest.
```

Rules:

- The heading is the question, in the visitor's words.
- The first sentence stands alone as a complete answer and the first answer is 60 words or fewer.
- Detail and links follow.
- Each question has a source: a research entry, a quote, a support thread, or an AI visibility prompt.
- No question that exists only to hold a keyword.

## AI visibility on the page

Applies when `aiVisibility` is present in context.

1. Read the latest run with `get_visibility_history`. Select prompts where the brand is absent or uncited and whose topic this page serves.
2. Add the answer to each as an FAQ entry or a section opening, in answer-first form.
3. Put a definitional sentence near the top where the page defines the product or a term.
4. State facts as text, not only in images or video.
5. Date statistics and link their method.
6. Where the page compares alternatives, use a table with named columns.

The skill does not record visibility results. That belongs to `ai-visibility`.

## Meta

| Element | Limit | Notes |
|---|---|---|
| Title | 60 characters | Subject first, in the visitor's words |
| Description | 155 characters | One factual sentence plus the call to action when it fits |
| Social title | 70 characters | May differ from the title |

Count characters after drafting.

## Claims ledger

Build it last, from the finished copy:

1. List every claim and number on the page, including the meta and FAQ.
2. For each, find the `proofPoints` entry or research entry.
3. Read the entry's allowed uses. `yes`, `no` or `restricted: <where>`.
4. For `no`, cut the claim or rewrite it to what the proof supports.
5. For `restricted` where the page is not allowed, treat as `no` and raise an open decision to extend the proof point's uses.

## PR carry-out (step: publish)

Runs only when the decision was answered yes.

1. Read the decision's params: artifact id, repository, path.
2. Read the artifact. Confirm the claims ledger has no `no` rows.
3. Using the `publish` adapter, open a pull request that changes only the named path. The copy is written in the file's existing format (MDX, HTML, JSON or the site's content model). If the format is unknown, stop and ask which file holds the page.
4. The PR title is `Update <page name> copy`. The body lists the claims ledger, the score and the artifact link.
5. Do not merge. Do not edit other files. Do not request reviewers unless the person named some.
6. Call `complete_decision(id, <PR url>)`. If the adapter fails twice, call `complete_decision(id, error: <message>)`.

## Consistency checks across pages

| Item | Check |
|---|---|
| Product and plan names | Exact form from the brand guidelines or published content |
| Prices | Equal to the pricing page |
| Numbers | Equal on every page where they appear |
| Links | Destinations exist in the site architecture |
| Claims | Same wording of the same claim everywhere |
