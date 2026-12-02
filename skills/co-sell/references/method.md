# Method detail

## Overlap table

| Group | How it is counted | Source |
|---|---|---|
| Our customers that use the partner | CRM accounts with the partner field set and a customer stage | crm adapter |
| Our open opportunities that use the partner | opportunities by stage, partner field set | crm adapter |
| Partner-shared accounts in our CRM | accounts matched by domain from the partner's list | crm adapter plus the shared list |
| Partner-shared accounts not in our CRM | the remainder of the list | the shared list |

Matching is by domain. Accounts matched by name only are reported separately as "unmatched by domain". Show the top ten accounts by stage for each group that has one.

## Plays

| Play | Needs | Typical owner |
|---|---|---|
| Account mapping | a shared list from either side | one seller per side |
| Warm introductions | overlap of at least one account per seller | account owners |
| Joint solution brief | a live integration | product marketing |
| Joint reference customer | a customer using both | customer success |
| Partner-led trial | the partner's customers can start a trial from their product | partner's partner manager |
| Joint workshop or webinar | an audience either side can invite | marketing owners (see co-marketing) |
| Bundled implementation | both sides have implementation staff | solutions leads |

Score each play: list evidence (0 to 5), effort (5 is low effort), owner capacity (0 to 5). Pick up to three with the highest sum; skipped plays get one line each.

## Joint pitch template

For `<audience>` who `<job in customerLanguage>`, `<our product>` with `<partner product>` lets them `<outcome>`, instead of `<alternative>`.

Check: no clause is a claim without a `proofPoints` entry or a cited partner page.

## Working rules, as proposals

1. **Account ownership.** The side whose seller opened the opportunity first owns the account; the other side's seller is added as a participant.
2. **Deal registration.** A deal touched by both sides is recorded in the CRM with the partner field set within the time limit both sides agree.
3. **Introductions.** The introducing seller sends the message template; the receiving seller acknowledges within the time limit both sides agree.
4. **Sharing.** Account names and stages are shared; contract values and notes are not, unless the account agrees.

The two sides agree the time limits; the skill leaves them as marked unknowns when the person has not set them.

## Ownership table

| Task | Side | Owner | Output | Date |
|---|---|---|---|---|

Every row has a named person. A row with no confirmed date shows "to confirm" and is an open decision.
