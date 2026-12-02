> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

# Example: CRM sync report for Ketchbrook

Ketchbrook is an invented company: an API gateway for platform teams. The report covers one daily run.

## Title block

# CRM sync: 2026-11-27

Audience: platform-engineers · Window 2026-11-26 09:00 to 2026-11-27 09:00 UTC · Score 27/30 · Quiver: art_sync_0912

## 1. Run summary

| Item | Count |
|---|---|
| Events read | 2,314 |
| Records read | 187 |
| Created | 41 |
| Updated | 118 |
| Unchanged | 22 |
| Skipped | 4 |
| Ambiguous | 2 |
| Errors | 0 |

Counts reconcile: 41 + 118 + 22 + 4 + 2 + 0 = 187.

## 2. Stage changes

| From | To | Applies to | Count | Rule |
|---|---|---|---|---|
| none | signed_up | Person | 41 | Signup event present |
| signed_up | activated | Person | 23 | First Value milestone `first_route_served` |
| activated | adopted | Account | 9 | Adoption milestone: 3 or more `route_traffic_served` days in days 8 to 14 |
| adopted | quiet | Account | 6 | No activity in the 21-day quiet window |
| quiet | activated | Account | 2 | New First Value milestone after quiet |

Stages `customer` and `qualified` are untouched.

## 3. Source attribution

| First-touch source | CRM value | Count | Mapping |
|---|---|---|---|
| newsletter | Newsletter | 17 | Mapped |
| github | GitHub | 12 | Mapped |
| x | Social | 7 | Mapped |
| partner-meridian | not set | 3 | Unmapped, written as `unmapped:partner-meridian` |
| (none) | Direct | 2 | Mapped |

## 4. Field writes

| CRM field | Concept | Written | Skipped (human-edited) | Skipped (not owned) |
|---|---|---|---|---|
| Lifecycle stage | Stage | 81 | 0 | 0 |
| Source | Source | 41 | 3 | 0 |
| First campaign | First campaign | 38 | 0 | 0 |
| Activated on | Activated date | 23 | 0 | 0 |
| Last active | Last active date | 159 | 0 | 0 |
| Usage 28d | Usage | 159 | 0 | 0 |
| Account owner | none | 0 | 0 | 187 |

The 3 human-edited skips are Source fields a salesperson set by hand.

## 5. Exceptions

| Record id | Class | Reason | Action | Task |
|---|---|---|---|---|
| ct_20931, ct_20944 | Ambiguous match | Two CRM contacts share one email | Not written | Task: merge duplicates, owner Wen Zhao |
| src_partner-meridian | Unmapped source | No CRM value for `partner-meridian` | Written as unmapped | Task: add mapping, owner Wen Zhao |

## 6. Guards

| Guard | Limit | Observed | Result |
|---|---|---|---|
| Size | 25 percent of contacts or 500 records | 187 of 2,960 contacts (6 percent) | Pass |
| First sync | `last_seen` has records | 41 earlier runs | Pass |
| Auto-sync | `auto_sync: "true"` in the crm integrations entry | Set by Wen Zhao in onboarding | Pass, written without a decision |
| Owned fields | Only the owned list | 0 outside | Pass |
| Human-edited | Never overwritten | 3 skipped | Pass |
| Delete | Never | 0 | Pass |

## 7. Coverage

- Adapters: crm and analytics, both connected.
- Tracking plan: read from art_trk_0642 for milestone definitions.
- Mapping: from the integrations config, set by onboarding.
- Run-state tools used: `last_seen`, `mark_seen`.
- Retries: none.

## Open decisions

1. Add a CRM source value for `partner-meridian`. Recommend: "Partner".
2. Merge ct_20931 and ct_20944. Recommend: keep the older record.
