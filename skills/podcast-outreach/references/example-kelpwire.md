# Example: Podcast outreach plan for Kelpwire

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

Kelpwire is a fully invented company: background job processing for Rails applications.

## Title block

# Podcast outreach plan: Rails team leads

Audience: rails-team-leads · 2026-11-27 · Guest: Bianca Moreau, co-founder and CTO · Owner: Bianca Moreau · 2 shows chosen · Quiver: https://app.quiver.example/artifacts/a_4d09ae

## 1. Shows

Candidates came from research entries and quotes (3 shows), competitor intel (1 show) and the person (1 show).

| Show | Host | Format and length | Audience evidence | Recent guests (last five) | Booking path | Published reach | Score |
|---|---|---|---|---|---|---|---|
| Rails Unplugged | Hector Ng | interview, 45 min | research entries 8 and 17; quote Q-40 | CTO of a payments API; founder of a deploy tool; two staff engineers; founder of a monitoring tool | guest form on the show page | not stated | 4.0 |
| The Queue Podcast | Imogen Frei | interview, 35 min | research entry 21; competitor intel: a competitor appeared on episode 212 | two founders of data tools; a principal engineer; CTO of a logistics API; a founder of a CI service | booking address on the show page | "ranked top 50 in Technology" on the show page, not independently checked | 3.8 |

## 2. Guest and angles

Bianca Moreau: co-founder and CTO. Credentials are from proof point PP-1 (founder of Kelpwire, per the about page) and her talk "Retries need a budget" (list_content record c_77).

| Angle | Listener problem | Story the guest tells | Proof point | Best for show |
|---|---|---|---|---|
| Retries need a budget | a retry storm takes down your own database | what the team changed after a customer's retries exhausted their connection pool | PP-4: connection pool exhaustion incident write-up, published | Rails Unplugged |
| Idempotency you can test | duplicate charges and emails from re-run jobs | how Kelpwire's test helper replays a job twice in CI | PP-2: open-source test helper, 640 stars on its repo page | The Queue Podcast |

## 3. Pitches

### Rails Unplugged

Subject: What a retry storm taught us about job queues

Hector, episode 188 with the payments CTO covered what happens when a queue backs up during a provider outage. We saw the same shape from the other side: a customer's retries exhausted their database connection pool in minutes. I wrote up what we changed, a retry budget per job class, and I gave a talk on it: kelpwire.example/talks/retries-need-a-budget. I would like to talk through the incident and the budget design for a regular-length episode. I can send the write-up first if useful. Bianca Moreau, co-founder and CTO, Kelpwire

Destination: guest form at railsunplugged.example/guests, pasted into the message field.

### The Queue Podcast

Subject: Testing that a job is safe to run twice

Imogen, episode 205 on exactly-once delivery ended on "you can't have it, so test for duplicates". We built a Rails test helper that runs every job twice in CI and fails on a changed result. It is open source with 640 stars: github.example/kelpwire/replay. I would like to talk about what duplicate-safe jobs look like in practice and where the helper still misses. Would a conversation of your usual 35 minutes work? Bianca Moreau, Kelpwire

Destination: booking address bookings@thequeue.example.

## 4. Follow-ups

### Rails Unplugged

Hector, one more detail that may help: the retry budget cut the customer's peak connection use by half in the first week, from their own dashboard screenshot, which I can share. Happy to fit the schedule you have. Earliest send: 7 days after the pitch is sent.

### The Queue Podcast

Imogen, adding one example for the episode: the helper caught a duplicate email in our own mailer jobs the week we added it. If a different angle suits the show better, I can offer one on job-class naming. Earliest send: 7 days after the pitch is sent.

## 5. Skipped shows

| Show | Score | Reason skipped |
|---|---|---|
| Ship It Slowly | 2.6 | B: invite only, no guest path on the page; A3: one research entry |
| Monolith Radio | 2.2 | F0: solo format with no outside guests |
| Staff Engineer Hour | 2.4 | A1: no evidence the audience listens; G2: guests are mostly engineering managers |

## 6. Tracking

| Show | Decision | Sent (link) | Follow-up earliest | Owner |
|---|---|---|---|---|
| Rails Unplugged | D1 pending | | | Bianca Moreau |
| The Queue Podcast | D2 pending | | | Bianca Moreau |

## Open decisions

1. The follow-up for Rails Unplugged cites a customer dashboard screenshot. Confirm the customer agreed to share it, or remove the line. Recommend: remove it unless consent is on file.
2. The Queue Podcast's "top 50" badge is unverified. Keep it out of the pitch. Recommend: keep it out.
