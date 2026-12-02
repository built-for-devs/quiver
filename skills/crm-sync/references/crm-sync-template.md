# CRM sync report template

The skeleton every run of this skill fills. Each section has four parts: **Purpose** (who reads it and what they do with it), **Length** (a word range), **Structure** (headings and tables, columns named, in order) and **Voice notes** (what the section must and must not do).

## Title block

- **Purpose:** tells a reader in one glance when the sync ran, what window it covered and what it did.
- **Length:** 20 to 40 words.
- **Structure:** `# CRM sync: <YYYY-MM-DD>`, then one line: audience, window, score, Quiver artifact link.
- **Voice notes:** no adjectives. When the reconciliation fails, the first line says so.

## 1. Run summary

- **Purpose:** the CRM owner uses it to see in one table what changed.
- **Length:** 60 to 140 words.
- **Structure:** one table:

  | Item | Count |
  |---|---|
  | Events read | |
  | Records read | |
  | Created | |
  | Updated | |
  | Unchanged | |
  | Skipped | |
  | Ambiguous | |
  | Errors | |

  Then one line stating whether the counts reconcile.
- **Voice notes:** counts only. State the window start and end.

## 2. Stage changes

- **Purpose:** the owner and sales read how many records moved and why.
- **Length:** 60 to 160 words.
- **Structure:** one table:

  | From | To | Applies to | Count | Rule |
  |---|---|---|---|---|

- **Voice notes:** the rule is the stage rule by name. No record names.

## 3. Source attribution

- **Purpose:** marketing uses it to see how sources mapped.
- **Length:** 60 to 160 words.
- **Structure:** one table:

  | First-touch source | CRM value | Count | Mapping |
  |---|---|---|---|

- **Voice notes:** mapping is "mapped" or "unmapped". Unmapped values are written as `unmapped:<value>`.

## 4. Field writes

- **Purpose:** the CRM owner uses it to verify nothing outside the owned list changed.
- **Length:** 60 to 160 words.
- **Structure:** one table:

  | CRM field | Concept | Written | Skipped (human-edited) | Skipped (not owned) |
  |---|---|---|---|---|

- **Voice notes:** field names are the workspace's, from the mapping.

## 5. Exceptions

- **Purpose:** the person who fixes data uses it to see what needs a person.
- **Length:** 60 to 200 words.
- **Structure:** one table:

  | Record id | Class | Reason | Action | Task |
  |---|---|---|---|---|

- **Voice notes:** record ids only; never emails or names. One task per class, not per record.

## 6. Guards

- **Purpose:** the owner confirms the safety checks ran.
- **Length:** 40 to 100 words.
- **Structure:** one table:

  | Guard | Limit | Observed | Result |
  |---|---|---|---|

- **Voice notes:** rows for Size, First sync and Auto-sync as well as the field guards. When any of the first three stops the write, this is the first section a reader sees and the report names the batch decisions raised.

## 7. Coverage

- **Purpose:** the reader sees what was read and what was missing.
- **Length:** 30 to 80 words.
- **Structure:** a short list: adapters used, tracking plan read or not, mapping source, run-state tools used or not, retries.
- **Voice notes:** name anything missing and what would unlock it.

## Open decisions

- **Purpose:** what a person has to resolve before the next run is clean.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list: each unmapped source, ambiguous record group and failed batch, with the recommended fix.
- **Voice notes:** leave the section out when nothing is open. Never pad it. These are tasks, not decisions in Quiver.
