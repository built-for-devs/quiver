# Method detail

## The comparison table

| Claim | Profile says | Observed (share and n) | Source | Verdict |
|---|---|---|---|---|

Verdicts:

| Observed share | Sample of 30 or more | Sample under 30 |
|---|---|---|
| 60 percent or more | holds | thin |
| 30 to 59 percent | drifted | thin |
| under 30 percent | wrong | thin |

Share is the portion of records with the attribute among records where the attribute is known. Always report the fill rate (known records over all records). Under 50 percent fill, the claim is `unmeasurable`, and the review says which field to fix.

## Attribute sources

| Attribute | CRM field to look for | Analytics signal |
|---|---|---|
| Seniority | title, role | none |
| Company size | employee count, plan | none |
| Stack | none | SDK or language event property, user agent |
| Use case | none | which feature events fire in the first 14 days |
| Geography | country | geo property |
| Buying role | deal contact role | none |

The adapter maps field names in the workspace's `integrations` config; read the mapping before querying and say which fields were found.

## Seniority bands

Map titles to bands before comparing: intern or junior; mid; senior; staff or principal; lead or manager; director or above. Titles are noisy; record how many were unmappable.

## Unlisted groups

Cluster records that match no audience by the attributes they share (for example, data engineers at companies over 500 people). A group of at least 15 percent of real users, with at least 30 records, is reported as a candidate audience with its profile and its share.

## Follower makeup (Treg)

Pull the follower sample for each brand account. Compare title, company size, location and bio keywords with each audience profile. Report sample size and the platform's own sampling limit. The follower view answers who sees the brand; the CRM view answers who uses it. A large gap between them is a finding, reported as a number.

## Worked example

Profile claim: "staff engineers or above". CRM: 412 active accounts, title known for 330 (80 percent fill). Of those, 118 map to staff or above (36 percent). Verdict: drifted. Proposed revision: widen to "senior engineers and above", cite the 330-record sample, and add the share of senior (41 percent).
