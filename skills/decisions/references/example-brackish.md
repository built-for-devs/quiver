# Example: decisions session for Brackish

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Brackish is an invented company: an open-source log pipeline for Kubernetes that drops noisy logs before they reach storage, sold to SRE teams. Its marketer, Joel Lindqvist, runs `/artemis:decisions` in Claude Code after the brief. The workspace has the `publish` (GitHub repo) and `email` (Resend) adapters, and no `social` adapter.

## Title block

**Decisions: Brackish, 5 pending**

## 1. Pending

D1 · yes_no · Publish "Brackish 2.8: sampling by namespace" to the changelog as drafted?
recommend: yes · reason: every claim matches the 2.8.0 release notes · score: 8.9/10
evidence: https://github.com/brackish-io/brackish/releases/tag/v2.8.0 · artifact: https://brackish.quivergtm.dev/artifacts/art_501

D2 · yes_no · Post the X thread on namespace sampling from @brackish_io?
recommend: yes · reason: thread scores high and links the changelog · score: 8.1/10
evidence: https://github.com/brackish-io/brackish/releases/tag/v2.8.0 · artifact: https://brackish.quivergtm.dev/artifacts/art_502

D3 · pick_one · Which subject line for the December update email to the 1,900 OSS list subscribers?
recommend: a · reason: names the feature; b tested lower in November · score: 7.4/10
evidence: https://brackish.quivergtm.dev/research/res_77 · artifact: https://brackish.quivergtm.dev/artifacts/art_503
a) Sample logs by namespace in 2.8
b) What's new in Brackish

D4 · answer · The case study draft says Haldane Freight cut log storage 62%. Their engineer said "about 60%" on the call. Which figure may we publish?
recommend: ask Haldane · reason: the draft and the transcript disagree · score: n/a
evidence: https://brackish.quivergtm.dev/research/res_80 · artifact: https://brackish.quivergtm.dev/artifacts/art_498

D5 · yes_no · Send the 2.8 upgrade guide to the 14 customers on 2.6 or older?
recommend: yes · reason: 2.6 loses support with this release · score: 7.9/10
evidence: https://github.com/brackish-io/brackish/blob/main/SUPPORT.md · artifact: https://brackish.quivergtm.dev/artifacts/art_504

Answer in plain words, for example "yes to 1 and 3" or "all as recommended".

Joel answered: "1 and 2 yes, 3 as recommended, 4: use about 60%, that's what they approved in writing. leave 5, I want to check the list first."

## 2. Read-back

Recording: D1 yes, D2 yes, D3 option a, D4 answer "use about 60%, that's what they approved in writing". D5 stays pending.

All four answers recorded with `answer_decision` before any carry-out.

## 3. Results

| Decision | Answer | Carried out by | Result |
|---|---|---|---|
| D1 | yes | content-publish | https://github.com/brackish-io/site/pull/212 (PR opened against content/changelog, per the publish adapter) |
| D2 | yes | social-publish | answered, not carried out: no social adapter in this session; the agent's carry-out picks it up when the agent runs for Brackish |
| D3 | option a | lifecycle-email | https://brackish.quivergtm.dev/artifacts/art_503 (email redrafted with subject a, scheduled send raised as a new yes_no decision, D6) |
| D4 | answer | case-study | https://brackish.quivergtm.dev/artifacts/art_498 (redrafted with "about 60%"; new yes_no decision D7 to publish) |

D1 was completed with `complete_decision` and the PR URL. D3 and D4 were completed with the URLs of what their skills produced. D2 stays `answered`, not completed, because nothing was posted.

Skipped: D5, because Joel did not answer it. "As recommended" applied to D3 only, because he named it; it did not reach D5.

Memory: Joel said "always show me the PR link for a publish". Stored with `remember(scope: "me", source: "artemis:decisions")`.

## Open decisions

1. D5. Send the 2.8 upgrade guide to the 14 customers on 2.6 or older? Recommend: yes, once Joel has checked the list.
2. D6. Schedule the December update email with subject "Sample logs by namespace in 2.8" for Tuesday 09:00? Recommend: yes.
3. D7. Publish the Haldane Freight case study with "about 60%"? Recommend: yes.
4. Connect a social adapter (X through Typefully or Buffer) so D2 can be carried out in session. Recommend: Typefully, which the team already pays for.
