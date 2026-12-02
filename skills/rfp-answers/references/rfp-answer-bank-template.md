# RFP answer bank template

The skeleton for the workspace's answer bank in `rfp-answers`, output type `rfp-answer-bank`. The bank is one artifact tagged `rfp-answer-bank`, kept apart from each buyer's answers and changed only with its owners' confirmation. The column rules are in `method.md`. Each section has four parts: **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** says whose bank this is, who owns it and how current it is.
- **Length:** 15 to 40 words.
- **Structure:** `# RFP answer bank: <company>`, then one line: bank owner, number of confirmed answers, number past their review-by date, last changed date.
- **Voice notes:** values only.

## 1. Answers

- **Purpose:** the confirmed answers every questionnaire is drafted from.
- **Length:** one row per answer.
- **Structure:** a table, one row per answer, in id order:

  | id | Question | Answer | Category | Confirmed by | Confirmed on | Review by | Evidence |
  |---|---|---|---|---|---|---|---|

- **Voice notes:** ids are `AB-<number>` and never reused. A row without `Confirmed by` is a draft and is never used as a match. Answers state facts only: a number, a certification, a date, a scope.

## 2. Change log

- **Purpose:** shows the owners what entered or changed in the bank, on whose confirmation.
- **Length:** one row per change.
- **Structure:** a table, newest row at the top:

  | Date | id | Change (added, awaiting confirmation; confirmed; changed; retired) | Confirmed by (the owner, or "not yet" while awaiting confirmation) | From (buyer answers artifact or the person) |
  |---|---|---|---|---|

- **Voice notes:** every confirmed row names the owner who confirmed it. A row awaiting confirmation reads "added, awaiting confirmation" with "not yet" as the confirmer, and its entry is a draft. A new bank holds one such row per draft entry. The owner's confirmation adds a new row with Change "confirmed" naming them; the awaiting row stays as the record of where the entry came from. A changed or retired entry likewise names the owner who confirmed the change.
