# Method detail

## Item selection

| Test | Pass |
|---|---|
| New in the period | published, launched or logged between the period's dates |
| Relevant | the audience entry's problems or goals name the topic, or a quote or research entry from the audience asks it |
| Linkable | has a live URL |
| Next step | the reader can do one thing after reading |

Rank passing items by value to the reader when the product is set aside. Lead with the highest. Keep two to four others. An item that fails a test goes into the "left out" table with the failing test named.

## Signals as items

A signal item is one question or problem from a research entry or quote, in the customer's words, and the answer from the product's documentation or a published post. If no answer exists, it is not an item; it is a task for `content-draft`.

## Subject lines

Three options, each under 50 characters, each naming the lead's specific subject.

- Allowed: the finding, the question, the procedure.
- Not allowed: numbers not in the lead, "newsletter", issue numbers as the whole subject, words in `wordsToAvoid`.

Recommend one and give the reason in a line. Preview text adds to the subject and does not repeat it.

## Length

Lead 120 to 200 words. Items 40 to 90 words. Whole issue 250 to 600 words. A short issue is correct when the period was thin.

## UTMs

`utm_source=newsletter`, `utm_medium=email`, `utm_campaign=newsletter-<number>`, `utm_content=lead`, `item-1`, `item-2`, and so on, `signal-1` for signal items. Lowercase, hyphens.

## Carry-out modes

| Mode | Runs on | Does | Completes with |
|---|---|---|---|
| `push` | a yes on the push decision | creates the draft in the email tool, raises the send decision | the draft URL |
| `send` | a yes on the send decision | sends the draft to its list | the send report or issue URL |

A `no`, a `yes_with_changes` or a pending decision runs neither mode. After `yes_with_changes`, redraft the issue and raise a new push decision.

## Subscriber count

Read it from the email adapter's list endpoint when the send decision is created, and write it in the question. If the adapter returns no count, write "subscribers (count unavailable)" and name the list.
