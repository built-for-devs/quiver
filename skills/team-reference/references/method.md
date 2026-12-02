# Method detail

## Row formats

**People:** name, role, pillar (community, education, feedback, GTM, partnerships, or "cross"), what they own, how to reach them (channel and handle, not a private number), time zone, `last confirmed`.

**Reviewers:** output type, primary reviewer, backup, how it is asked (a Quiver decision, a pull request, a message), `source` (stated or inferred), `last confirmed`.

**Tools and links:** tool, purpose, owner, link, access note, `last confirmed`.

**Channels:** name, purpose, who is in it, what posts there (for example the notification webhook).

**Connected adapters:** category, tool, who set it up, what depends on it.

**Scheduled jobs:** job, schedule, owner, where its output goes.

## Reviewer inference

Over the last 90 days, for decisions grouped by source skill's output type:

```
share = decisions the person answered / decisions answered for the type
```

A person is the inferred primary reviewer when `share >= 0.8` and the type has at least three answered decisions. The next person with the highest share is the inferred backup. With fewer than three decisions: "not enough decisions to infer".

Worked example: `blog-post` has 10 answered decisions, 9 by Dara Okafor and 1 by Ines Varga. Dara's share is 0.9: inferred primary reviewer. Ines is inferred backup.

## Stale rule

A row is stale when `last confirmed` is more than 90 days before the run date, or blank. A stale row stays in the table, marked "stale", and is listed under gaps.

## Access notes

Say where access is granted ("Ines Varga adds people in the analytics workspace settings") and never include a password, token or recovery code.
