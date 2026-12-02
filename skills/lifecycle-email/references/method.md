# Method detail

## Stage-to-sequence map

| Stage or moment | Goal behavior | Trigger | Exit | What blocks people |
|---|---|---|---|---|
| Onboarding Setup | Connect the product to their stack | Signup event | Setup milestone | Unclear first step, missing credentials |
| First Value | First working result | Setup milestone, or signup with no setup after a set time | First Value milestone | Setup finished but nothing happened, an error |
| Adoption | Second use in a new week | First Value milestone | Adoption milestone | The first project was a test with nothing to return to |
| Expansion | Invite a teammate or move to the fitting plan | Adoption milestone | Teammate accepted or plan changed | Not knowing the product does it, price uncertainty |
| Advocacy | Give feedback, a quote or a referral | Adoption milestone and positive signal | Reply or opt-out | Never asked |
| Quiet | Return to use | No activity in the quiet window | Any milestone event | Moved on, forgot, hit a problem |
| Credits ending | Choose a plan or let it end | Days before expiry (see `artemis:credits-program`) | Plan changed or expiry | Surprise at the end |

One sequence per row.

## Trigger, exit and suppression

| Rule | Definition |
|---|---|
| Trigger | A named event, fired once per person or account |
| Entry condition | Anything that must be true at trigger time, for example "no repository connected" |
| Exit event | The goal event; sending stops immediately |
| Suppression | A person in a higher-priority lifecycle sequence is held out; the priority order is stated |
| Frequency cap | Maximum emails per person per week across all lifecycle sequences, set by the person |
| Branch | At most two, each on behavior |

Priority order, highest first, unless the person sets another: transactional, credits ending, onboarding setup, first value, adoption, expansion, advocacy, quiet.

## Email anatomy

| Part | Rule |
|---|---|
| Sender | A named person with a reply-able address |
| Subject | Under 50 characters, says what is inside, no tricks |
| Preview text | One line that adds to the subject |
| Opening | The person's situation in one sentence, from `customerLanguage` |
| Body | 60 to 150 words, plain text friendly, one idea |
| Link | One link to a page that exists in `list_content` |
| Ask | One action, written as an instruction |
| Sign-off | The sender's name |

Commands and snippets are copied from the linked docs page. The email names the page.

## Measures

| Measure | Definition | Notes |
|---|---|---|
| Goal-event rate | People who fired the goal event within the window after the email | The measure that matters |
| Clicks | Unique link clicks | Link scanners inflate clicks; read with the goal-event rate |
| Replies | Replies received | Developers reply when the sender is a person |
| Unsubscribes | Opt-outs per email sent | Read per email |
| Spam complaints | Complaints per email sent | Read per email |
| Opens | Reported opens | Mail clients preload images, so opens overstate. Never used alone |

Targets and the read date come from the person.

## Compliance checklist (flag, do not draft)

- Sender identity and a physical address where the sender's region requires one.
- An unsubscribe path that works without logging in, and honored promptly.
- Consent basis for marketing email in regions that require it.
- Transactional emails limited to account, security and billing content.
- Suppression list shared across sequences.

## Push preparation

| Item | Value |
|---|---|
| Sequence name | The artifact title |
| Trigger | Event name exactly as the email tool receives it |
| Entry condition | Segment or filter |
| Exit event | Event name |
| Sender | Name and address |
| Emails | Subject, preview, body, send offset, branch condition |

If the trigger or exit event is not fired by the product, a task goes to the tracking plan owner and the decision recommends no while it is unfired.

## Decision payload

```json
{
  "type": "yes_no",
  "question": "Create and start the 'first preview' sequence in the email tool as drafted? It sends to everyone who signs up and has not created a preview.",
  "summary": "Four emails over nine days to segment seg_first_preview, ending when the first preview environment is ready. Payload: create_sequence 'first-preview', steps at day 0, 2, 5 and 9, subjects and bodies as in the artifact's sections 3 to 6.",
  "artifact_id": "art_lce_0278",
  "evidence_url": "https://example.com/research/setup-interviews",
  "recommend": "yes",
  "reason": "The goal event is already fired and every email links to an existing page.",
  "score": "26/30",
  "action": {
    "skill": "decisions",
    "params": {
      "mode": "adapter",
      "adapter": "email",
      "operation": "create_sequence",
      "payload": {
        "name": "first-preview",
        "audience_id": "seg_first_preview",
        "steps": [
          { "subject": "Your first preview is one command away", "body_html": "<p>Run <code>tidepool preview</code> in your repo.</p>", "body_text": "Run tidepool preview in your repo.", "delay_days": 0 },
          { "subject": "What a preview checks before it builds", "body_html": "<p>Three checks run first.</p>", "body_text": "Three checks run first.", "delay_days": 2 },
          { "subject": "When a preview fails to start", "body_html": "<p>The two causes we see most.</p>", "body_text": "The two causes we see most.", "delay_days": 5 },
          { "subject": "Previews for every pull request", "body_html": "<p>Turn on the GitHub check.</p>", "body_text": "Turn on the GitHub check.", "delay_days": 9 }
        ]
      }
    }
  }
}
```
