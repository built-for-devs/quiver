# Example: Docs review for Tidewire

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Tidewire is an invented CLI that relays webhooks to a developer's local machine.

## Title block

# Docs review: Forward webhooks to localhost

Audience: backend-engineers · 2026-11-24 · docs/guides/forward-webhooks.md · Quiver: artifact rev-0031

## 1. Verdict

Not ready. One Must fix: the command in step 3 fails as written (rule: any Must fix means Not ready). The most expensive finding is `docs/guides/forward-webhooks.md:41`, where `--forward 3000` is rejected by the CLI.

| Category | Must fix | Should fix | Nit |
|---|---|---|---|
| Structure | 0 | 2 | 0 |
| Style | 0 | 1 | 3 |
| Consistency | 0 | 1 | 0 |
| Code | 1 | 1 | 0 |
| Total | 1 | 5 | 3 |

## 2. Doc profile

| Item | Value |
|---|---|
| Path | docs/guides/forward-webhooks.md |
| Doc type | how-to |
| The reader's task | Receive a provider's webhook on localhost:3000 |
| Repo style guide | docs/STYLE.md (second person, no "simply") |
| Words | 780 |
| Code blocks | 6 |
| Source checked | tidewire/cli at tag 2.4.0 |

## 3. Findings

### Structure

| Location | Severity | Found | Replace with | Why |
|---|---|---|---|---|
| line 9 | Should fix | Prerequisites appear after step 1 | Move "You need Node 20 and a Tidewire account" above step 1 | Reader installs before learning the Node floor; `package.json` engines is `>=20` |
| line 33 | Should fix | Step 2 says "install and log in" | Split: "2. Install the CLI." "3. Log in." | One action per step |

### Style

| Location | Severity | Found | Replace with | Why |
|---|---|---|---|---|
| line 14 | Should fix | "Simply run" | "Run" | docs/STYLE.md rule 4; dismissive word |
| lines 22, 47, 63 | Nit | "here" as link text (3) | "the Tidewire dashboard" at line 22; "the signing guide" at lines 47 and 63 | Link text names the destination |

### Consistency

| Location | Severity | Found | Replace with | Why |
|---|---|---|---|---|
| lines 18, 39, 55 | Should fix | "token", "secret" and "API key" for one credential | "API key" at all three | The flag is `--api-key` (`src/cli/auth.ts:12`) |

### Code

| Location | Severity | Found | Replace with | Why |
|---|---|---|---|---|
| line 41 | Must fix | `tidewire listen --forward 3000` | `tidewire listen --port 3000 --forward http://localhost:3000/hooks` | `--forward` takes a URL; `src/cli/listen.ts:58` rejects a bare port |
| line 44 | Should fix | No expected output after the command | Add: `Listening on https://hooks.tidewire.example/r/ab12cd34, forwarding to http://localhost:3000/hooks` | Output string in `src/cli/listen.ts:91` |

## 4. Term table

| Term variants | Where | Source of truth | Recommended |
|---|---|---|---|
| "token", "secret", "API key" | lines 18, 39, 55 | `--api-key` in `src/cli/auth.ts:12` | API key |

## 5. Code blocks checked

| Block | Lines | Language tag | Confirmed against | Result | Not run |
|---|---|---|---|---|---|
| install | 28 to 30 | bash | `package.json` name `tidewire` | confirmed | not run: installs software |
| login | 35 to 37 | bash | `src/cli/auth.ts:12` | confirmed | not run: needs a live account |
| listen | 41 to 43 | bash | `src/cli/listen.ts:58` | wrong | not run: opens a public relay |
| handler | 52 to 64 | javascript | `examples/express/server.js` | confirmed | not run: needs the relay |
| curl test | 68 to 70 | bash | `src/cli/send.ts:20` | unconfirmed: flag `--event` not found | not run: sends a request |
| output | 74 to 76 | text | none | unconfirmed | not applicable |

## Open decisions

1. Rename the credential to "API key" in the other four guides that use "token"? Recommend: yes, one pass, owner docs.
2. Add `--event` to the CLI's `send` command or remove the curl test block? Recommend: remove the block; the flag does not exist at 2.4.0.
