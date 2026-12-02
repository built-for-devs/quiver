# Example: Decision record for Lanternwork

> Match its specificity (verbatim answers, a call with no hedging, an observable expected outcome, a revisit task), not its decision, questions or dates.

One finished record, filled to `decision-record-template.md`, for an invented company: Lanternwork, a feature-flag service for mobile teams, eleven people, profitable.

## Title block

# Decision: hire a second support engineer or buy an AI triage tool

**Date:** 2026-10-06
**Decide by:** 2026-10-31
**Reversibility:** hard (a hire is hard to reverse; the tool is easy)
**Stakes:** medium

## Context

Support volume rose after the Android SDK 4.0 release, and the one support engineer is the bottleneck on enterprise renewals.

| Fact | Value | Source |
|---|---|---|
| Tickets per week | 210, up from 120 | Research entry "Support volume after SDK 4.0" |
| Share of tickets that are SDK setup questions | 46 percent | Research entry "Support volume after SDK 4.0" |
| Enterprise renewals in the next two quarters | 6 | Supplied by the person |
| Positioning | Feature flags that never block a release | Context, `positioningStatement` |

## Questions

Picked: the default five, plus Q36 and Q39 (money and focus commitment), and Q20 (does it create or remove work).

### What was our first instinct on this decision?
"Hire. A person can also fix the docs that cause the tickets."

### Why are we deciding anything at all? Does a decision actually need to be made here?
"Yes. Response time went from four hours to two days. Two enterprise accounts mentioned it."

### Is the right person making this decision?
"Me and Dana. Dana runs support and knows the ticket mix."

### How easily can we reverse the decision?
"The tool is month to month. A hire is a year, at least."

### A year from now, how will we feel about this?
"If we only bought the tool, the docs are still broken and we're paying to answer the same question forever."

### Is the return on effort worth it?
"Half the tickets are setup. If the docs fix half of those, that's a hundred tickets a week."

### What does saying yes displace?
"A hire displaces the second mobile engineer for two quarters."

### Will this decision make more work for people that don't have extra time for that work?
"The tool needs someone to tune it. That's Dana, who has no time."

## Decision

**Decide smaller: fix the SDK setup docs this month with Dana and one engineer, measure ticket volume, and decide the hire against the new number on 2026-11-30.**

## Rationale

The first instinct (hire) rested on the hire fixing the docs; Q36 showed the docs alone could remove about a hundred tickets a week, and Q39 showed a hire displaces the mobile engineer. Deciding smaller tests the cheaper fix first without closing the hire.

## Expected outcome

By 2026-11-30, SDK setup tickets fall below 50 a week and median first response is under eight hours.

## Revisit

**2026-11-30**: setup ticket count and median first response. Quiver task "Revisit decision: support hire or AI triage".

## Source

Questions adapted from [The 37signals Guide to Making Decisions](https://37signals.com/how-we-make-decisions)

## Open decisions

1. Which call on hire a second support engineer or buy an AI triage tool? Recommend: decide-smaller.
