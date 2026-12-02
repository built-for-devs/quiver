# Example: Distribution kit for Lumenfold

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Lumenfold is an invented company: a command-line log search tool that indexes local and remote log files. Every figure below is invented for this example.

## Title block

# Distribution kit: grep is not search

Audience: on-call-engineers · https://lumenfold.example/blog/grep-is-not-search · 27 Nov 2026 · Owner: Wanjiru Adeyemi · Quiver: artifact/dst-2207 · 3 drafts

## 1. The post

| Field | Value |
|---|---|
| Title | grep is not search |
| Live URL | https://lumenfold.example/blog/grep-is-not-search |
| Published | 26 Nov 2026 |
| Campaign | grep-is-not-search |
| Evidence | R-52 (on-call interviews, 9 engineers) |

Finding: in the interviews, 7 of 9 on-call engineers said they re-run the same grep across a dozen hosts during an incident.

## 2. Channels

| Channel | Kept or skipped | Why | Account | Angle |
|---|---|---|---|---|
| LinkedIn | Kept | audience entry on-call-engineers lists LinkedIn as read daily; memory: Wanjiru posts from the company page | company page | finding-led |
| X | Kept | R-52: 6 of 9 follow incident write-ups on X | @lumenfold | question-led |
| r/devops | Kept | quote Q-77 cites the subreddit; rules not checked | Wanjiru Adeyemi, personal | story-led |
| Hacker News | Skipped | The post has no runnable demo, so a Show HN would fail its own rules | none | none |

## 3. Drafts

### LinkedIn (decision D-3101)

> 7 of the 9 on-call engineers we interviewed re-run the same grep across a dozen hosts during an incident.
>
> They know it is slow. They keep doing it because the alternative is to set up an index nobody has time for at 3 a.m.
>
> We wrote up what that costs and what a local index changes, with timings from a 40 GB log directory.
>
> https://lumenfold.example/blog/grep-is-not-search?utm_source=linkedin&utm_medium=social&utm_campaign=grep-is-not-search&utm_content=finding-led

118 words. Claims: R-52 (7 of 9), post benchmark table (40 GB). No disclosure line needed on a company page.

### X (decision D-3102)

> What do you do when you need the same log line across twelve hosts at 3 a.m.? Most people we asked run grep twelve times. We timed what that costs. https://lumenfold.example/blog/grep-is-not-search?utm_source=x&utm_medium=social&utm_campaign=grep-is-not-search&utm_content=question-led

236 characters before the link. Claims: R-52.

### r/devops (decision D-3103)

> I work at Lumenfold. We interviewed nine on-call engineers about incident searches, and seven said they re-run the same grep across many hosts. The pattern that stood out: nobody trusts a shared index during an incident because it is usually stale.
>
> If you've handled this differently (a central index, a per-host cache, something else), I'd like to hear what failed first. The write-up with our timings is here if it helps: https://lumenfold.example/blog/grep-is-not-search?utm_source=reddit&utm_medium=community&utm_campaign=grep-is-not-search&utm_content=story-led

88 words. Disclosure in the first sentence. Link in the last paragraph. Claims: R-52.

## 4. Links

| Channel | utm_source | utm_medium | utm_campaign | utm_content | Full URL |
|---|---|---|---|---|---|
| LinkedIn | linkedin | social | grep-is-not-search | finding-led | https://lumenfold.example/blog/grep-is-not-search?utm_source=linkedin&utm_medium=social&utm_campaign=grep-is-not-search&utm_content=finding-led |
| X | x | social | grep-is-not-search | question-led | https://lumenfold.example/blog/grep-is-not-search?utm_source=x&utm_medium=social&utm_campaign=grep-is-not-search&utm_content=question-led |
| r/devops | reddit | community | grep-is-not-search | story-led | https://lumenfold.example/blog/grep-is-not-search?utm_source=reddit&utm_medium=community&utm_campaign=grep-is-not-search&utm_content=story-led |

## 5. Skipped

- Hacker News: no runnable demo in the post, and the title alone would carry the post, with no draft to review.

## Open decisions

1. Post the r/devops draft before someone has read the subreddit's self-promotion rule? Recommend: no, Wanjiru checks the rule first; if links are barred, drop the last paragraph's URL.
2. Skipped: a newsletter blurb. Reason: the team has no newsletter slot for this audience; `artemis:newsletter` can take the post for its next issue.
