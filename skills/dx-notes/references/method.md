# Method detail

## Redaction list

| Type | Examples | Replace with |
|---|---|---|
| API key or token | strings that match a key format, `Authorization` header values | `<REDACTED:key>` |
| Password or secret | `password=`, `secret=`, connection strings with credentials | `<REDACTED:secret>` |
| Cookie or session | `Set-Cookie`, `Cookie` header values | `<REDACTED:cookie>` |
| Email address | any address not at the team's own domain | `<REDACTED:email>` |
| Customer or person name | account names in output | `<REDACTED:name>` |
| Internal host or IP | private hostnames, addresses in private ranges | `<REDACTED:host>` |

The Redactions table lists type and location only: "key, Evidence block, line 3".

## Severity scale

| Severity | Meaning |
|---|---|
| Blocker | The work cannot continue without help that no public page gives |
| Slow | The work continues but loses more than two minutes or needs a retry |
| Rough | Noticed; no measurable cost |

## Types

| Type | Use when |
|---|---|
| Bug | The product does not do what its docs or its own messages say |
| Docs gap | The answer exists nowhere or is wrong in the docs |
| Confusing error | The message does not say what to do or what went wrong |
| Missing capability | The task cannot be done and the docs do not say so |
| Slowness | It works and takes longer than a person waits without feedback |
| Inconsistency | Two surfaces use different names or behaviours for one thing |

## Title formula

`<where>: <what happens> when <doing what>`, at most 80 characters.

| Weak | Strong |
|---|---|
| Confusing error | `calloway run`: hangs 90s with no output when cache key contains a slash |
| Docs wrong | Quickstart: `--region` flag rejected, CLI expects `--zone` |

## Ticket body

```text
What happened
<one or two sentences, the observed behaviour, with the exact message in a code block>

What was expected
<one sentence, tied to what the docs or the message said>

Steps to reproduce
1. <command or action>
2. <command or action>

Environment
Product <version>, runtime <version>, OS <name and version>

Evidence
<the command and the failing output, redacted>

Impact
<who hits it, at which journey stage, what it costs in minutes or blocked work>

Suggested direction (optional)
<one line>
```

## Duplicate search queries

Query one: the exact error text in quotes. Query two: the command name and two key nouns without quotes. Report both queries and the result count in the Duplicate check table.
