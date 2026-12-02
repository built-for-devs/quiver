# Method detail

Framework detail `positioning-memo` loads when a step needs it. The structure follows the competitive-alternatives approach to positioning: alternatives, unique attributes, value, best-fit customers, category.

## The five components, in the order they are built

1. **Competitive alternatives.** What the buyer would do if the product did not exist. Built from research, quotes and `switchingDynamics` before the competitor list. For developer tools the most common leading alternative is an in-house build or a script, not a named competitor.
2. **Unique attributes.** What the product has that the alternatives lack. An attribute counts only if a buyer could verify it.
3. **Value.** What each attribute means to the audience, in the audience's words. A feature name is not value.
4. **Best-fit customers.** The segment that gets the most value and buys fastest. Defined by what they are trying to do and what they have in place, not by headcount alone.
5. **Category.** The frame that makes the first four obvious to a buyer. The category sets which alternatives the buyer compares against.

Trends buyers cite as the reason to act now can go in section 4 or in the option's differentiator, when research names them.

## Option frames

| Frame | Use when | Test |
|---|---|---|
| Existing category, head to head | Buyers already search for the category and the product wins on an attribute they care about | Would a buyer who knows the category place the product in it without help? |
| Subcategory | The product beats the alternatives clearly for one segment or job | Does the narrowed audience describe their job in the subcategory's words? |
| New category | Buyers describe a job no existing category names, and the product is the only one doing it | Do at least three research entries describe the job without using the existing category's name? |
| Keep current | A `positioningStatement` exists | Scored as the baseline, always |

A frame that fails its test is written up in section 8, not scored.

## Scoring table

Each criterion 0 to 5. Every score gets one sentence naming its evidence.

| Criterion | Question | 0 | 2 | 4 | 5 |
|---|---|---|---|---|---|
| True | Do buyers confirm the problem and the described job in their own words? | no research supports it | one entry or company words only | several entries, minor wording gaps | most entries for this audience describe it in the option's words |
| Different | Does the option separate the product from the leading alternative in a way a buyer notices? | same claim as the alternative | differs in emphasis | differs on one attribute buyers value | differs on an attribute buyers value, and the alternative cannot copy it quickly |
| Valued | Is the problem frequent or costly enough that buyers act on it? | no evidence anyone acts | buyers mention it, do not act | some buyers acted (bought, built, switched) | buyers acted and quantify the cost in their own terms |
| Provable | Does every claim in the statement have a `proofPoints` entry or research entry? | none | some | all but one | all, with public or checkable evidence |
| Winnable | Can the company reach and win the best-fit customers in this category against the leading alternative? | category owned by a stronger player, no wedge | wedge exists, channel unclear | wedge and channel clear | wedge, channel and early wins in the segment |

## Tie-break rule

When the top two totals are within two points:

1. Prefer the higher Provable score.
2. If equal, prefer the higher True score.
3. If equal, prefer the narrower audience slice, because it is easier to disprove.

Worked example: A scores 21 (True 4, Provable 3) and B scores 22 (True 5, Provable 4). The gap is one point, so the rule applies. B has the higher Provable, so B is recommended. If B had Provable 3 and A had Provable 4, A would be recommended even though B's total is higher, and section 7 says so in its first sentence.

## What counts as buyer evidence

| Counts | Does not count |
|---|---|
| A research entry where the buyer names the alternative | A competitor present on a list |
| A quote with the buyer's words | A teammate's summary of what buyers say, with no entry |
| A win-loss note with the reason for the decision | A sales rep's recollection with no record |
| A proof point with a method and a date | A claim on the company's own site |

Where evidence is partly from the company side, score it at most 2 on True.

## Writing the statement

One sentence, five parts in this order when they fit: the product, the category, for whom, the differentiator, the outcome. The sentence must be something a buyer could repeat to a colleague. Remove any word that appears in `wordsToAvoid`. Use `wordsToUse` when it fits, and `customerLanguage` for the problem.

## After the pick

| Answer | Action |
|---|---|
| A, B or C | `propose_context_update` for `positioningStatement`, plus `productCategory` and `coreProblem` when they change; additions to `objections` and `switchingDynamics`; tasks for needs-proof claims |
| Keep current | No context proposal; tasks for needs-proof claims still created; the memo stays in Quiver as the record |
| A note attached to the answer | Treated as `yes_with_changes`: redraft the memo with the note, rescore, raise a new `pick_one` |
