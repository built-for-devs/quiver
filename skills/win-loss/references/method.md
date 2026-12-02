# Method detail

Loaded by `win-loss` when a step needs the reason taxonomy, the forces model or the question guide.

## Outcomes

| Outcome | Meaning | Keep separate because |
|---|---|---|
| won | The buyer chose the workspace's product over alternatives, including "do nothing" | Reasons show what to say more of |
| lost | The buyer evaluated the product and chose another or none | Reasons show what to fix or stop claiming |
| churned | A paying or active user stopped | The reasons are about delivered value and are not comparable to a buying decision |

A "no decision" outcome is a loss to inertia. Record it as lost with primary reason "timing and priority" only when the buyer says so.

## Reason taxonomy

| Reason | Use when |
|---|---|
| price | The buyer names cost, and behaviour matches: they asked for discounts, compared plans, or modelled spend |
| capability gap | A named feature or limit was missing |
| integration | A required tool, language or platform was unsupported |
| proof and trust | Not enough customer stories, security evidence, maturity or support for the risk they carry |
| timing and priority | The problem moved down their list; budget cycle; a freeze |
| champion change | The person pushing it left or changed role |
| time to value | They could not reach a working result fast enough in the trial or the quickstart |
| support | Responsiveness or quality of help |
| security or compliance | A certification or data-handling requirement |
| switching cost | Moving what they have was judged too costly or risky |
| other | Write what it was; reclassify when three or more share it |

One primary reason per conversation; up to two secondary. If the buyer cannot be reduced to one, record the one they would have changed their mind on.

## Stated versus revealed

For each conversation, write two lines.

- **Stated:** what the buyer said when asked why.
- **Revealed:** what the conversation shows: what they asked about repeatedly, what they tried, what they did not ask for.

Example. Stated: "Your price was too high." Revealed: they never asked for a discount, asked three times whether the CLI imports from Hookmill, and said the migration estimate was "two weeks." Primary reason: switching cost. Secondary: price.

## Forces model

| Force | Question | Maps to |
|---|---|---|
| Push | What made the old way unbearable? | `coreProblem`, the trigger |
| Pull | What drew them to the choice they made? | `keyDifferentiators`, `messagingPillars` |
| Anxiety | What worried them about switching or choosing? | `objections` |
| Habit | What kept them where they were? | `switchingDynamics` |

Record one line per force per conversation, in their words where permission allows.

## Sample rule

| Conversations with the same outcome in the same segment | How to write it |
|---|---|
| 1 | "One conversation said..." |
| 2 | "Two of two conversations said..." |
| 3 or more | A pattern: "Four of six lost conversations..." with the count |

Counts are of conversations, not mentions. A buyer who says the same thing four times counts once.

## Quote handling

- `quote: ok` means the source allows attribution by role and company band.
- `quote: anonymous` is the default: a quote without a name, company or details that identify them.
- `quote: no` means paraphrase only. Do not put the words in any artifact.
- A quote is at most 40 words and is taken from a transcript, not reconstructed from notes. A quote from notes is marked "from notes".

## Capture guide

For a conversation the person is about to hold. Open with permission to take notes and to quote anonymously. Ask in this order:

1. What was happening that made you look for something? (trigger)
2. What did you try or consider before this? (alternatives, habit)
3. What did you look at, and in what order? (evaluation path)
4. What did you need to be true to say yes? (criteria)
5. What nearly stopped you? (anxiety)
6. Who else was involved in the decision, and what did they care about? (influencers)
7. What was the moment you decided? (deciding factor)
8. What would have changed your mind? (counterfactual)
9. For a loss: what did the winner do that we did not? For a win: what would have made you pick someone else? For a churn: when did you last get value, and what stopped it?
10. Is there anything you expected that did not happen?

Do not ask leading questions ("was price a problem?"). Do not pitch. Do not ask for a reversal in the same conversation.

## Worked example

Six conversations, platform-engineers, lost to Hookmill: four name migration cost, one names a missing Kafka sink, one names price. The stated reasons: three say "price", two say "features", one says "support". Revealed: four asked about importing endpoints, and none asked for a discount. Primary reasons by count: switching cost 4, capability gap 1, price 1. This is a pattern for switching cost (4 of 6) and a signal for the other two. The `switchingDynamics` entry says migration costs a day; four buyers estimated a week or more, so the entry is contradicted and a context proposal is justified.
