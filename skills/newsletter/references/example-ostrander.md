# Example: Newsletter for Ostrander

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Ostrander is an invented company: a monitoring API for scheduled jobs, with check-in pings and missed-run alerts. Every figure below is invented for this example.

## Title block

# Newsletter: issue 15

Audience: platform-engineers · 29 Oct to 26 Nov 2026 · list: platform-engineers-main · 27 Nov 2026 · Owner: Lucía Brandt · Quiver: content/ost-0302

## 1. Issue plan

| Slot | Item | Type | Source | Why it is in |
|---|---|---|---|---|
| lead | Your cron job succeeded and did nothing | post | content/ost-0288 | The reader can add a result check to a job in five minutes |
| item-1 | Grace periods for jobs that run long | launch | artifact/ost-launch-41 | New in the period; the audience entry lists long jobs as the top complaint |
| item-2 | Reading a missed-run alert | post | content/ost-0295 | A procedure for the on-call reader |
| signal-1 | A question we got: do pings count against the plan? | signal | quote Q-140 | Asked by three trial users; the answer is in the pricing docs |

| Left out | Source | Failed test |
|---|---|---|
| Ostrander at a conference in Lisbon | content/ost-0291 | Relevant: the audience entry lists no events |
| Dashboard dark mode | changelog 0.31 | Next step: nothing for the reader to do |

## 2. Subject and preview

| Option | Subject | Characters | Preview text | Recommended |
|---|---|---|---|---|
| A | Your cron job passed and did nothing | 36 | Exit code 0 is not a result. One check fixes it | yes |
| B | How to know a job ran for real | 30 | Three checks, from cheapest to strongest | no |
| C | Cron success, defined | 21 | What a ping should prove | no |

Option A names the lead's finding in the reader's words.

## 3. The issue

**Your cron job passed and did nothing**

A job can exit with code 0 after processing zero rows, and a check-in ping will report success. Teams we talk to find this when a downstream report is empty. The fix is a result check: the job sends its ping only when it has done work, and includes the count. In a Python job that is one line before the ping call. The post shows it for three kinds of job (export, sync, cleanup) and what to alert on for each. [Add the result check](https://ostrander.example/blog/cron-did-nothing?utm_source=newsletter&utm_medium=email&utm_campaign=newsletter-15&utm_content=lead)

**Grace periods for jobs that run long**

A job that sometimes takes 40 minutes and usually takes 4 used to page you at minute 10. You can set a grace period per job. Open the job's settings and set it above your longest normal run. [Set a grace period](https://ostrander.example/docs/grace-periods?utm_source=newsletter&utm_medium=email&utm_campaign=newsletter-15&utm_content=item-1)

**Reading a missed-run alert**

The alert tells you which job missed, when it last pinged and what it was expecting. The post walks the first three things to check, in the order that rules out the most causes. [Read the walkthrough](https://ostrander.example/blog/missed-run-alert?utm_source=newsletter&utm_medium=email&utm_campaign=newsletter-15&utm_content=item-2)

**A question we got**

"Do pings count against my plan?" No: check-in pings are not metered; only active monitors are, per the pricing page. [See what is metered](https://ostrander.example/pricing?utm_source=newsletter&utm_medium=email&utm_campaign=newsletter-15&utm_content=signal-1)

Lucía

## 4. Links

| Slot | utm_source | utm_medium | utm_campaign | utm_content | Full URL |
|---|---|---|---|---|---|
| lead | newsletter | email | newsletter-15 | lead | https://ostrander.example/blog/cron-did-nothing?utm_source=newsletter&utm_medium=email&utm_campaign=newsletter-15&utm_content=lead |
| item-1 | newsletter | email | newsletter-15 | item-1 | https://ostrander.example/docs/grace-periods?utm_source=newsletter&utm_medium=email&utm_campaign=newsletter-15&utm_content=item-1 |
| item-2 | newsletter | email | newsletter-15 | item-2 | https://ostrander.example/blog/missed-run-alert?utm_source=newsletter&utm_medium=email&utm_campaign=newsletter-15&utm_content=item-2 |
| signal-1 | newsletter | email | newsletter-15 | signal-1 | https://ostrander.example/pricing?utm_source=newsletter&utm_medium=email&utm_campaign=newsletter-15&utm_content=signal-1 |

## 5. Sources

| Claim | Source | Slot |
|---|---|---|
| A job can exit 0 after processing zero rows | content/ost-0288 | lead |
| Grace period is set per job | docs /grace-periods, PP-14 | item-1 |
| Check-in pings are not metered; active monitors are | pricing page, Q-140 | signal-1 |

## Open decisions

1. Push issue 15 to the email tool as a draft for platform-engineers-main? Recommend: yes. A second decision then asks to send it, with the subscriber count read from the list.
2. Skipped: the Lisbon conference item. Reason: the audience entry lists no events, and the item had no next step for the reader.
