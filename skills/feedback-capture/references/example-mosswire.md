# Example: Feedback record for Mosswire

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Mosswire is an invented command-line secrets manager that injects secrets into a process at start. It sells to backend and platform developers. The record below came from a batch of 5 meetings and 14 public issues read on 27 Nov 2026. In the same batch, 6 other statements were merged into existing records and 3 stayed new.

## Title block

# `mosswire run` prints secret values to stderr when the wrapped process crashes

Type: bug · Severity: blocks · Voices: 3 · Status: new · Audience: platform-engineers · First seen 12 Nov 2026, last seen 25 Nov 2026 · Quiver: quiver.example/research/RE-512

## 1. Problem

Developers run `mosswire run -- ./server` in CI and on laptops. When the wrapped process crashes with a non-zero exit, `mosswire` prints the resolved environment to stderr for debugging, and CI logs keep it. Two teams rotated keys after finding values in build logs.

## 2. What they asked for

"Never print values. Print the names only." (voice 1, issue #408)

## 3. Voices

| # | Role | Company band | Stack | Audience | Source | Date | Severity | Credit |
|---|---|---|---|---|---|---|---|---|
| 1 | Platform engineer | 51 to 200 | Go, GitHub Actions | platform-engineers | github.example/mosswire/cli/issues/408 | 12 Nov | blocks | ok |
| 2 | Staff engineer | 11 to 50 | Node, CircleCI | platform-engineers | Meeting mtg-2026-11-19-b07 | 19 Nov | blocks | anonymous |
| 3 | Backend developer | 1 to 10 | Python, local only | backend-developers | github.example/mosswire/cli/issues/431 | 25 Nov | slows | anonymous |

Voices 1 and 2 hit it independently at different companies. Voice 3 reported it from a laptop and did not rotate keys.

## 4. Evidence

> "After a failed deploy step our CI log had every secret in plain text. We rotated 14 keys." (voice 1, issue #408)

> "We turned `mosswire run` off in CI because of the crash output." (voice 2, from notes, meeting mtg-2026-11-19-b07)

Workaround: voice 2 wraps the command in a script that redirects stderr to a file with restricted permissions. Voice 1 sets `MOSSWIRE_DEBUG=0`, which does not stop the print on crash.

## 5. Routing

| Test | Met | Basis |
|---|---|---|
| Two or more distinct voices | yes | 3 voices, 2 independent companies |
| Blocks one voice | yes | Voices 1 and 2 stopped using `mosswire run` in CI |
| Matches an active hypothesis | no | No entry about secret handling in `activeHypotheses` |

Route: decision D1 raised to route to the tracker. The security owner, Ayo Mensah, is named on the decision because the type involves secrets.

## Open decisions

1. D1 | yes_no | Route "`mosswire run` prints secret values to stderr when the wrapped process crashes" (3 voices, blocks 2) to the tracker as a ticket? Recommend: yes, because two teams rotated keys and the fix is a single output change.
