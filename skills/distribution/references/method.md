# Method detail

## Channel formats

| Channel | Shape | Length | Link |
|---|---|---|---|
| LinkedIn | First line states the finding. Two to four short paragraphs. One concrete detail from the post. No hashtag block. | 80 to 220 words | In the last line |
| X | One post that carries the finding alone; an optional two-post thread with the link in the second | 240 characters per post | In the last post |
| Community thread (Reddit, Discord, a forum) | Answers a question the thread asks, or shares what was learned. Affiliation stated in the first two sentences. No link in the first paragraph | 60 to 200 words | Last line, only if the community's rules allow it |
| Hacker News | Title only: the post's title, unedited. No draft body | the post's title | The post's URL |
| Newsletter blurb | Two sentences and the link, for a newsletter the team writes or sponsors | 30 to 60 words | After the second sentence |

When the audience entry or research names another channel, write it to the closest shape above and say which.

## The UTM rule

| Parameter | Value |
|---|---|
| `utm_source` | the channel: `linkedin`, `x`, `reddit`, `hn`, `newsletter` |
| `utm_medium` | `social`, `community`, `email` or `referral` |
| `utm_campaign` | the campaign slug from `list_campaigns`, else the post slug |
| `utm_content` | the angle of the draft, e.g. `finding-led`, `story-led`, `question-led` |

Lowercase, hyphens only. Build URLs with a library rather than by hand so ampersands and encoding are right:

```
python3 -c "from urllib.parse import urlencode; print('https://lumenfold.example/blog/grep-is-not-search?' + urlencode({'utm_source': 'linkedin', 'utm_medium': 'social', 'utm_campaign': 'grep-is-not-search', 'utm_content': 'finding-led'}))"
```

This prints `https://lumenfold.example/blog/grep-is-not-search?utm_source=linkedin&utm_medium=social&utm_campaign=grep-is-not-search&utm_content=finding-led`. Replace the base URL and values with the post's.

## Angles

Three ways to carry the finding. Use a different one per channel.

- **Finding-led:** state the result first.
- **Story-led:** the moment the team met the problem, from the post's own text.
- **Question-led:** the question the reader asks, in `customerLanguage`.

## Community rules

Read the community's own rules before drafting, from a research entry or the person. When no rule is on record, say "rules not checked" in the plan and have the poster check them. A community that prohibits links or self-promotion gets a draft with no link, a decision with no `action`, and a note.

## Who posts

A founder or engineer's account performs differently from a company account and reads differently. Ask once (or read memory) which account posts each channel, and write that account's first person. Never write as a named person without them having approved the voice in memory.
