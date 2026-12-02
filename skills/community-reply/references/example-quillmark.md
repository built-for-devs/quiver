# Example: Community reply for Quillmark

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Quillmark is an invented SDK for typed transactional email templates. Its audience is backend engineers at product companies.

## Title block

# Community reply: How do you keep email templates type-safe when marketing edits the copy?

Platform: Reddit r/node · https://www.reddit.com/r/node/comments/1abcd23/typesafe_email_templates/ · poster u/pgmigrate · Writer: Jonas Weil, developer advocate · 2026-12-02 · Quiver: art_90d3be · Rubric score: 26/30 (8.7 of 10)

## 1. Thread read

The poster's templates are HTML strings in a database. Marketing edits them. A renamed variable broke order confirmation emails twice.

| Field | Value |
|---|---|
| Question in the asker's words | "How do you keep email templates type-safe when marketing edits the copy and we only find out in production?" |
| Thread type | Question, with a recommendation request in the last line |
| What they already tried | A regex check for unknown `{{vars}}` in CI |
| Replies so far (count and gist) | 4. Two say "use React Email", one says "snapshot tests", one says "don't let marketing edit HTML" |
| Community rules pasted | Self-promotion allowed if disclosed; no tracking links |
| Reply decision | Reply with a link. The question has a concrete answer and none of the four replies covers the split between copy and variables. |

## 2. Draft reply

> Disclosure: I work on Quillmark, which does this, so weigh it accordingly.
>
> The split that fixes it is separating what marketing edits (copy strings) from what engineers own (the variables and layout). Copy lives in a keyed file, the template is code with a typed props interface, and the build fails when a copy string references a variable the props do not declare. Your regex check catches unknown names but not a renamed prop that still exists with a different meaning, and a typed interface catches that at compile time.
>
> You can do this without Quillmark: React Email plus a copy JSON and a `tsc` step in CI gets most of it. Where Quillmark differs is that the copy editor shows marketing the declared variables, so they cannot type one that is not there. The guide walks through the CI step: https://quillmark.example/guides/typed-props

## 3. Claims and link

| Claim | Source |
|---|---|
| The build fails when copy references an undeclared variable | docs: /guides/typed-props, "Build check" |
| The copy editor lists only declared variables | proofPoints: editor-declared-vars |
| React Email plus a copy file and `tsc` covers most of the case | competitiveLandscape: "React Email: typed components, no copy editor" |

| Candidate link | Answers the question | Docs or guide | Current | Score | Chosen |
|---|---|---|---|---|---|
| /guides/typed-props | 2 | 1 | 1 | 4 | yes |
| /pricing | 0 | 0 | 1 | 1 | no |
| /blog/why-we-built-quillmark | 0 | 0 | 0 | 0 | no |

## 4. Skipped options

| Option | Reason skipped |
|---|---|
| Agree with "don't let marketing edit HTML" | Already said in the thread; it adds nothing and the poster has said that option is closed |
| Mention the 38% drop in template incidents | Not in proofPoints; the only figure on file is for teams of more than 20 engineers and the poster did not say their size |
| Link the migration guide from the homegrown-templates case | The poster did not ask about migrating |

## Open decisions

1. Post this reply to the r/node thread as drafted? Recommend: yes. The thread has 4 replies and none addresses the split between copy and variables.
2. Jonas posts it from his own account, since the disclosure says "I work on Quillmark". Recommend: yes.
