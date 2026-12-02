# Method detail

Loaded by `feedback-route` when a step needs the ticket anatomy, the public-tracker rule or the duplicate search.

## Ticket anatomy

| Part | What goes in it | Does not go in it |
|---|---|---|
| Title | The problem in six to twelve words | The developer's proposed fix; a version number; "feature request" |
| Problem | What the developer is trying to do and what stops them, in the audience's words | Blame, speculation about cause |
| Who is affected | Voice count, role mix, company bands, stacks (only if not identifying) | Names, emails, company names |
| Evidence | Up to three quotes, each at most 40 words, within the credit rule, with a link when the source is public | Quotes from `credit: no` voices; private links |
| Impact | What the developer cannot do or does slowly, with the severity from the record | Revenue figures not in the record |
| Workaround | What developers do instead | Instructions the team would give |
| What we do not know | Open questions: versions, frequency, whether the cause is shared | Guesses stated as facts |
| Link to record | The Quiver research entry URL | |
| Acceptance | One to three observable outcomes | "Works better", "is fixed" |

The developer's proposed fix, if any, goes under Evidence or a line "Suggested by a developer: ...", never in the title or acceptance.

## Public-tracker rule

When the tracker is publicly readable:

- No names, handles, company names or company bands finer than "small team" or "large team".
- Quotes only from voices marked `credit: ok`, and only text that was already public.
- Stack details only when the problem needs them ("Node 20 with undici"), and never combined with a company band.
- The Link to record line is omitted (the research entry is private); the record id is kept in the private comment or label instead.
- Counts are stated as "reported by 3 developers".

When the tracker is private, names stay out by default and the company band and stack are fine.

## Duplicate search

1. Search by the title's nouns and the failing behaviour: "Retry-After", "429", "retry".
2. Search by any error text in the record.
3. Open the top three results. An issue matches when fixing it would fix this problem. A near-match (same area, different cause) is linked as "related" in the body of a new ticket.
4. Closed issues: a closed issue with a fix shipped suggests a regression; link it and say so under "What we do not know". A closed issue marked as declined: link it and ask in the ticket whether the decision still holds.

## Priority

The skill does not set priority. It writes severity and voice count in the body, and sets the tracker's priority field only when the mapping defines a rule (for example `blocks` with 3 or more voices maps to the tracker's highest priority name). The mapping names the rule; the skill does not invent one.

## Worked example

Record RE-512: "mosswire run prints secret values to stderr when the wrapped process crashes", 3 voices, 2 independent companies, blocks 2. Tracker: a private Linear team. Search "stderr secrets crash" finds no match. Title: "Process crash prints resolved environment to stderr". Acceptance: "When the wrapped process exits non-zero, no secret value appears in stderr or the log, and variable names may." Labels from the mapping: `feedback`, `security`. Issue created, URL read back, each record on the slug updated with `product_note: "feedback; status: routed; ticket: <issue URL>; theme: run-prints-secrets-on-crash"`, decision completed with the URL.
