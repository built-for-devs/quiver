# Method detail

## The concept map

One row per concept the alternative's users already hold.

| Alternative term | Product term | Relationship | Source |
|---|---|---|---|

Relationship is one of:

- `same`: same meaning, same behaviour. Say only the names differ.
- `different`: a comparable concept that behaves differently. State the difference in one sentence, because this is where migrations break.
- `none`: no equivalent. The row moves to "does not carry over".

Rules: the product term must appear in the product's docs or repo; the alternative term must appear in its docs or a competitor record. A concept that the two products split differently (one resource on one side, two on the other) gets one row per product concept and a note.

## The parity check

Before writing steps, list the capabilities the audience uses on the alternative (from research entries and quotes). For each: carried over, carried over with a difference, or not carried over. The parity check feeds the concept map and the "does not carry over" table. If more than a third of the capabilities fall under "not carried over", say so to the person before drafting: a guide will not fix a poor fit, and the decision may be to not publish.

## Cutover patterns

| Pattern | Use when | Risk to name |
|---|---|---|
| Dual-run, then switch | The product can run beside the alternative on the same input | Cost of running both; duplicate outputs |
| Replay, then switch | The product can ingest history | Replay time; ordering |
| Direct cutover | Neither can run beside the other | Rollback loses writes made after cutover |

Choose the first pattern the product supports. State the one risk in the cutover section.

## Rollback

A rollback section answers three questions: which step undoes the cutover, what data written after cutover is lost or must be exported, and how to confirm the old setup is serving again. Each is a step with a command or a named action.

## Sourcing statements about the alternative

Each statement about the alternative: cite a competitor record, a research entry or a documentation URL, with the date the source was read. Write behaviour, not judgement ("exports as CSV only" is a behaviour; "limited export" is a judgement).

## Checking commands

When the `repo` adapter is connected, run `--help` equivalents from the CLI source or read the command definitions, and compare each command's flags with the guide. A flag that is not in the source does not appear in the guide.
