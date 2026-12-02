# Method detail

## Thread types and their shape

| Thread type | Shape of the reply | Link |
|---|---|---|
| Question | Answer in two sentences, one example or command, one caveat | Docs page that goes further, if one exists |
| Recommendation request ("what do you use for X") | Disclose, say what the product does and does not do for that case, name what else fits when the product does not | Only if the poster asks for one |
| Complaint about the product | Acknowledge the specific problem, state the cause if known, state the fix or the limit | Issue or changelog entry, if one exists |
| Complaint about a competitor or the category | Do not pile on. Answer the underlying need, disclose, one fact from context | None |
| Show-and-tell | Respond to what they built, one specific observation | None |
| Off-topic | No reply | None |

## Disclosure lines

| Writer | First line |
|---|---|
| Employee, speaking for the company | "Disclosure: I work on Quillmark." (the product's name, from `positioningStatement`) |
| Founder | "Disclosure: I'm the founder of Quillmark." |
| Employee, personal view | "Disclosure: I work at Quillmark, so take this with that in mind." |

The line comes before the answer when the reply recommends the product, and before the first mention otherwise. Some communities require a specific format; a pasted rule overrides these lines.

## Link choice

Score each candidate from `list_content` on three questions: does it answer the asker's exact question (0 or 2), is it a docs page or guide rather than a landing or pricing page (0 or 1), is it current, meaning published or updated in the last 12 months (0 or 1). Take the highest score of 3 or more. Below 3, send no link.

## Platform notes

- Reddit: many subreddits restrict self-promotion; the person pastes the rules, and a rule against links removes the link.
- Hacker News: plain text only, no formatting beyond paragraphs, links fine. A reply that reads like marketing is flagged; keep to facts and say what the product does not do.
- Discord and Slack communities: shorter, conversational, no headings; code in a code block.
- Discourse and forums: longer answers are normal; headings are acceptable above 200 words.

## Claims table

| Claim | Source |
|---|---|
| Templates compile against a typed props interface | proofPoints: typed-props, docs page /guides/typed-props |

A claim with no row is cut.
