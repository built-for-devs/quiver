# Example: Video brief for Orrery

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Orrery is an invented company: a local mock server that serves an API from its OpenAPI file. The dashboard and CLI shown here are invented.

## Title block

# Video brief: 90-second homepage demo

Audience: backend-engineer · product demo · homepage and YouTube · 16:9 · 90 seconds · 2026-11-24 · Owner: Efua Mensimah (devrel) · Quiver: artifact `Video brief: 90-second homepage demo 2026-11-24`

## 1. Goal

One job: show that an engineer goes from an OpenAPI file to a running mock in under two minutes of their own time.

| Item | Value |
|---|---|
| What the viewer should do after | Run `npx orrery start` on their own spec (the command shown on the end card) |
| The one message | Your frontend can build against the API before the backend exists. |
| Where it is published | Homepage hero and the YouTube channel |
| How success is measured | Plays past 60 seconds; clicks on the end-card link, from the analytics range after publication |

## 2. Approach

| Approach | Fits this video because | Skipped because | Tool |
|---|---|---|---|
| Scripted screen recording | The product is a CLI plus a web dashboard; the viewer must see the real UI | n/a | Playwright against a local build |
| Programmatic overlay | Titles, callouts and captions must be readable and editable per release | n/a | Hyperframes; the team's marketing site is HTML already |
| AI generation | Generates no UI and cannot render readable text | Product and text are the whole video | None |
| AI avatar | A presenter adds nothing to a CLI demo | The audience wants the product on screen | None |

Repeatable: yes. The recording script is re-run each release, so the beat sheet is stored with the script.

## 3. Script and beat sheet

| Scene | Seconds | Visual | Voiceover or caption | On-screen text | Source |
|---|---|---|---|---|---|
| 1 Hook | 6 | Terminal: an empty folder and a `petstore.yaml` file | "Your backend isn't ready. Your frontend can start anyway." | None | Message, section 1 |
| 2 Start | 12 | Terminal: `npx orrery start petstore.yaml`; the server prints its port | "One command reads your OpenAPI file and serves it." | `npx orrery start petstore.yaml` | Claim 1 |
| 3 Dashboard | 14 | Browser: dashboard listing 18 routes | "Every route in the spec is now live." | "18 routes from the spec" | Claim 2 |
| 4 Call it | 14 | Terminal: `curl` against `/pets`; JSON appears | "Responses come from the examples in your file." | None | Claim 3 |
| 5 Change it | 14 | Dashboard: edit a response; the next `curl` shows the change | "Change a response and the next call sees it." | None | Claim 4 |
| 6 Simulate failure | 12 | Dashboard: set `/pets` to return 503 half the time | "Test your retry logic against a failing route." | "Fail 50% of calls" | Claim 5 |
| 7 Frontend | 10 | Split screen: app calling the mock | "Your app doesn't know the difference." | None | Message |
| 8 End card | 8 | Title card with the command and the docs URL | "Try it on your own spec." | `npx orrery start your-spec.yaml` | Section 1 |

## 4. Assets and production steps

| Step | Tool or command | Input | Output | Owner | Due |
|---|---|---|---|---|---|
| Seed the demo state | Reset script from `product-demo-recording.md` | `petstore.yaml`, local build | Clean state | Kwame Adjei (engineering) | 2026-12-01 |
| Record the flow | Playwright script, one step per scene | Script in this brief | `demo.webm` | Kwame Adjei | 2026-12-03 |
| Record voiceover | Efua reads the script | Section 3 | `vo.wav` | Efua Mensimah | 2026-12-04 |
| Build overlays and render | Hyperframes project | `demo.webm`, `vo.wav` | `demo.mp4` | Kwame Adjei | 2026-12-08 |

Local-app gotchas to check: the dashboard's `Secure` cookie is rejected over HTTP, and the recording overlay breaks under the dashboard's strict CSP; both are listed in the reference with the fix.

## 5. Claims and rights

| Item | Claim or asset | Source or consent | Status |
|---|---|---|---|
| Claim 1 | One command serves the spec | Recorded run on build 0.9.4 | Confirmed |
| Claim 2 | 18 routes appear for `petstore.yaml` | Dashboard count in the recording | Confirmed |
| Claim 5 | Fail rate setting is available | Docs page `/docs/failures` | Open: confirm it ships in 0.9.4 |
| Voiceover | Efua's own voice | Efua, in the thread of 2026-11-24 | Confirmed |
| Music | None | n/a | n/a |

## 6. Spend

| Item | Unit | Price source | Amount |
|---|---|---|---|
| Playwright recording | Local run | Open source, no charge | 0 |
| Hyperframes render | Local run | License page not read | Not estimated |

Total: not estimated. The engineer reads the Hyperframes license page for commercial use first.

## 7. Quality checks and delivery

- Captions on, burned in for the homepage hero.
- 16:9 for the homepage and YouTube; no vertical cut in this brief.
- Check the frame at the largest zoom in scene 3 for a cropped dashboard edge.
- Terminal text is legible at 1080p on a phone.
- Export H.264 MP4; thumbnail from scene 3.

## Open decisions

1. Confirm the fail-rate setting ships in build 0.9.4. Recommend: confirm before recording scene 6; otherwise cut it and lengthen scene 5.
2. Skip a vertical cut. Recommend: skip, because the audience watches this on desktop.
