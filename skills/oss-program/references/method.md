# Method detail

## Modes

| Mode | What it is | Typical goal | Needs |
|---|---|---|---|
| Steward | The company's own open-source projects run as projects, not as marketing | Trust, contributions, integrations | An owner who triages, a response-time commitment |
| Support | Money, engineer time, infrastructure or credits for projects the product depends on or works with | Supply-chain safety, goodwill earned by use | Budget, a way to pay, an engineer who can contribute |
| Participate | Taking part in projects and events the audience already uses | Credibility in the audience's own spaces | A contributor with time and standing |

## Support-selection scoring

Score each candidate project from 0 to 2 on five columns. Add them. Ties go to the higher "Criticality" score.

| Column | 0 | 1 | 2 | Evidence from |
|---|---|---|---|---|
| Criticality | Not in the product | Used in tooling or tests | Direct production dependency | Manifests and lockfiles in product repos |
| Health risk | Many maintainers, steady releases | One or two maintainers | One maintainer, or no release inside the activity window | Repository contributors and releases |
| Audience overlap | Not used by the audience | Some | The audience uses it directly | Research entries |
| Openness | States it does not take sponsorship | No stated policy | Funding file or stated invitation | Funding file, README |
| Our ability | No one on staff can contribute | One person can | Several can and one is named | Team input |

A project with a stated "no sponsorship" policy is excluded, whatever it scores. Record the exclusion.

Capacity rule: the number of supported projects is limited by the budget the person gave and the engineer hours they set, divided by what each form of support costs. Both inputs are the person's.

## Forms of support, in the order a maintainer usually prefers

1. Money, paid through the maintainer's stated channel, in the amount the person sets.
2. Engineer time: fixes, reviews and triage on the project's own terms.
3. Infrastructure or credits: build minutes, hosting, or a program from `artemis:credits-program`.
4. Promotion, only when the maintainers ask for it.

## Contribution-file checklist for the company's own repos

| File or setting | What must be in it |
|---|---|
| CONTRIBUTING | How to set up, run tests, propose a change, what a good pull request contains, who reviews |
| Issue templates | Bug and feature forms that ask for version, reproduction and expected result |
| Pull request template | What changed, why, how it was tested |
| CODE_OF_CONDUCT | The code adopted, who enforces it and how to report |
| SECURITY | How to report privately, what response to expect |
| Governance | Who decides, how someone becomes a maintainer |
| Sign-off | DCO or CLA, flagged for counsel |
| Labels | A good-first-issue label with real issues behind it |
| Response time | A commitment the owner can keep, stated in CONTRIBUTING |

The skill compares the repository to this list with the `repo` adapter and writes a proposal only for the gaps.

## First-contact skeleton

1. Who is writing and who they work for.
2. What the company uses the project for, specifically.
3. What the company offers, in one sentence, with no condition attached.
4. That no reply is expected and how to decline.
5. One contact.

No logos, no quotes requested, no "partnership".

## Decision payloads

```json
{
  "type": "yes_no",
  "question": "Open the pull request adding CONTRIBUTING.md to the hollowpool repository?",
  "summary": "Adds CONTRIBUTING.md, proposed from the inventory, on branch artemis/contributing against main. Payload as shown in the action, file content in the artifact's section 4.",
  "artifact_id": "art_654",
  "evidence_url": "https://example.com/hollowpool",
  "recommend": "yes",
  "reason": "The repository has no contribution guide and 14 open pull requests older than 30 days.",
  "score": "26/30",
  "action": {
    "skill": "decisions",
    "params": {
      "mode": "adapter",
      "adapter": "publish",
      "operation": "open_pr_to_repo_path",
      "payload": {
        "repo": "hollowpool/hollowpool",
        "base_branch": "main",
        "branch": "artemis/contributing",
        "path": "CONTRIBUTING.md",
        "content": "# Contributing to hollowpool\n\nOpen an issue before a large change. We reply within five working days.\n",
        "title": "Add CONTRIBUTING.md",
        "body": "Adds a contribution guide: how to open an issue, how triage works, and the five-day reply commitment.",
        "draft": false
      }
    }
  }
}
```

```json
{
  "type": "yes_no",
  "question": "Send this first message to the maintainer of pgframe?",
  "summary": "Offers a fixed monthly sponsorship, with no conditions and no reply expected. Payload: one transactional email to the address in pgframe's FUNDING file, subject and body as shown in the action.",
  "artifact_id": "art_654",
  "evidence_url": "https://example.com/pgframe/FUNDING",
  "recommend": "yes",
  "reason": "Direct dependency, one maintainer, funding file invites sponsorship.",
  "score": "26/30",
  "action": {
    "skill": "decisions",
    "params": {
      "mode": "adapter",
      "adapter": "email",
      "operation": "transactional",
      "payload": {
        "to": "maintainer@pgframe.example",
        "subject": "Sponsoring pgframe, no strings",
        "body_html": "<p>We depend on pgframe and would like to sponsor it monthly. No conditions, no reply needed.</p>",
        "body_text": "We depend on pgframe and would like to sponsor it monthly. No conditions, no reply needed.",
        "idempotency_key": "oss-program:art_654:pgframe"
      }
    }
  }
}
```
