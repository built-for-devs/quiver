# Decisions session template

What the skill prints: the list first, then, after the person answers, the read-back and the results. Each section has **Purpose**, **Length**, **Structure** and **Voice notes**.

## Title block

- **Purpose:** tells the person how many decisions wait and which workspace.
- **Length:** 5 to 20 words.
- **Structure:** `**Decisions: <workspace>, <n> pending**` on one line.
- **Voice notes:** no greeting.

## 1. Pending

- **Purpose:** the person answers each item without opening anything else.
- **Length:** 30 to 400 words.
- **Structure:** one block per decision:

  `D<n> · <type> · <question>`
  `recommend: <answer> · reason: <one line> · score: <n>/10`
  `evidence: <url> · artifact: <url>`

  For `pick_one`, the options follow as `a) <option>`, `b) <option>`. After the list, one line: `Answer in plain words, for example "yes to 1 and 3" or "all as recommended".`
- **Voice notes:** the question as the decision states it; no added commentary.

## 2. Read-back

- **Purpose:** the person sees exactly what will be recorded before anything happens.
- **Length:** 10 to 80 words.
- **Structure:** one line: `Recording: D1 yes, D3 no, D4 option b. D2 stays pending.`
- **Voice notes:** name every untouched item as "stays pending".

## 3. Results

- **Purpose:** the person sees what was carried out, with links, and what wasn't.
- **Length:** 20 to 250 words.
- **Structure:** a table:

  | Decision | Answer | Carried out by | Result |
  |---|---|---|---|

  Result is a URL, `done, no action` for a no, `error: <message>` with the new `answer` decision's id, or `answered, not carried out: <reason>`.
- **Voice notes:** one row per answered decision; errors quoted as returned.

## Open decisions

- **Purpose:** what still waits on the person after this run.
- **Length:** 0 to 100 words.
- **Structure:** a numbered list of items still pending or newly raised (failures, redrafts), each with its recommendation.
- **Voice notes:** leave the section out when nothing is open. Never pad it.
