# Method detail

## The seven stages

| Stage | Start event | Stop event | Walk it by | Look for |
|---|---|---|---|---|
| Discovery | The walker types the first search, using the audience's own words from `customerLanguage` | The walker reaches the product's site and can say what it claims to do | Search the problem phrase in a search engine, then open the first three results that are not the product's own; follow the first one that leads to the product | Whether the product appears; what the result promises against what the page delivers; dead links; results that answer with a competitor |
| First Impression | The product's home page or docs landing finishes loading | The walker states in one sentence what it is and who it is for, from the page alone | Read the first screen only, then the nav labels; try to find pricing and docs in under 30 seconds | A first screen with no noun for the product; no code or screenshot; the audience not named; login wall before any content |
| Onboarding Setup | The walker clicks the primary call to action | Credentials, environment and any install are ready: the product says "ready" or the walker holds the key and a working client | Sign up, verify, create the first project, install the SDK or CLI, set the key | Verification delays; forms asking for what is not needed yet; keys shown once with no copy control; install commands that differ between pages; version prerequisites stated late |
| First Value | Setup stop event | The first real outcome for the audience: a processed job, a received event, a rendered page, a successful call, as defined in the walker brief | Follow the quickstart exactly as written, then the product's own first-run guide if it differs | Code that does not run as pasted; missing output; steps that assume an unstated tool; a success state that is not visible |
| Adoption | First Value stop event | A second task done in a project shaped like a real one: a second feature, an error handled, the key moved to an environment variable | Use docs and reference only; pick the task from the audience's second job in research | Docs that cover features but not tasks; no error reference; guidance that only works in a toy project; unclear production steps |
| Expansion | Adoption stop event | The walker can state what the next tier costs, what the limits are and how a teammate is added | Reach limits, usage, billing, team settings and the pricing page. Stop at the checkout page | Limits that are unlabelled; units that need arithmetic; no way to see usage; team invite blocked by plan with no explanation |
| Advocacy | Expansion stop event | The walker has found where to give feedback, where to ask questions, and how to show the work to someone else | Look for community links, status page, changelog, shareable output, badges, referral or example gallery. Stop at any post control | Dead community links; no changelog; nothing shareable; support reachable only through a form |

## Clock rules

- Times are wall clock from the browser adapter's step timestamps, in mm:ss.
- Waits count, including email delivery and builds.
- A stopped stage reports the time to the stop, marked `stopped`.
- A seeded stage reports its own time, marked `seeded`, and is left out of the total.
- Total time to first value is Onboarding Setup start to First Value stop, unseeded only.

## Severity scale

| Severity | Meaning | Points |
|---|---|---|
| Blocker | The walker cannot continue without help that no public page gives | 3 |
| Slow | The walker continues but loses more than two minutes or retries | 2 |
| Rough | The walker notices it; no measurable cost | 1 |

## Ranking rule

Sort entries by severity points descending, then by stage order ascending, then by minutes lost descending. Group entries with the same cause before sorting and sum their minutes. Take the top five groups. An example: two Slow entries in Onboarding Setup with the same cause (the key appears once and cannot be copied) become one group of 4 points and are ranked above a single Slow entry in Adoption.

## Worked example of a claim check

Proof point: "First job processed in under 5 minutes." Start event: click on "Start free". Stop event: the dashboard shows the first job as `completed`. Measured: 17:52. The finding states both numbers, the events, and the entries that account for the difference (verification wait 02:05, import error 04:40).
