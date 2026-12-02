# Method detail

## Time budget

Let T be the total minutes. Question and transition buffer is 15% of T. The step budget is 0.85 x T.

Narration while the screen moves runs at about 130 words per minute. A step's word budget is its minutes x 130, minus 20 words for every action that takes more than five seconds on screen (a deploy, a page load, an install).

Worked example. T = 10 minutes. Buffer = 1.5. Step budget = 8.5 minutes. A 1.5-minute step with one 10-second wait has a word budget of 1.5 x 130 - 20 = 175 words.

## Step format

| Field | Content |
|---|---|
| Show | The screen, with the exact click path or command, using the product's labels |
| Say | The words, written to be spoken |
| Time | Minutes and seconds the step takes, including waits |
| Claim source | The docs page or `proofPoints` entry behind any claim in Say |
| If it goes wrong | The fallback: recorded clip, screenshot, or skip with the line to say |

## Verification procedure (browser adapter connected)

1. Open the environment the person named.
2. Reset it to the state in the prep checklist.
3. Run each step in order. For each, record: labels as they appear, time taken in seconds, result, screenshot name (`step-03-dashboard.png`).
4. When a step differs from its docs page, record both, and write the script to the product.
5. Report in the verification log: verified steps, failed steps, steps that differed.

Without the adapter: every step is `unverified`. The "check before use" list names each label and path the presenter must confirm in the product before the demo.

## Settings

| Setting | Changes |
|---|---|
| Live call | Leave room for questions after each step; one fallback per step; Say can be shorter because the viewer asks |
| Recorded | Say is fully written; add on-screen text notes; no live typing; cut points marked |
| Conference stage | No dependency on conference wifi: every step has a local or recorded fallback; text in a font size readable from the back, stated in prep |

## Interruption answers

| Question | Answer | Source | Screen to switch to |
|---|---|---|---|

An answer with no source is replaced by "gap: ask <owner> before the demo".
