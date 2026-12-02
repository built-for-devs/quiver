# Conversion tracking setup template

The skeleton every setup run fills. Each section has four parts: **Purpose**, **Length**, **Structure**, **Voice notes**.

## Title block

- **Purpose:** tells a reader in one glance what was set up, for which site and to which destinations.
- **Length:** 20 to 40 words.
- **Structure:** `# Conversion tracking setup: <site>`, then one line: audience, date, owner, destinations, Quiver artifact link.
- **Voice notes:** no tagline, no adjectives.

## 1. The three facts

- **Purpose:** the owner confirms the build started from the right picture of the site.
- **Length:** 60 to 140 words.
- **Structure:** a table:

  | Question | Answer | Source |
  |---|---|---|
  | What counts as a conversion | | observed, reported or inferred |
  | Where it needs to land | | |
  | What runs the moment | | |

  Then one line on anything already sending from a server or a native integration.
- **Voice notes:** every row carries its source label. When tags already exist, say the run switched to audit thinking before adding anything.

## 2. Conversions defined

- **Purpose:** the ad-account owner sets each conversion action once, correctly.
- **Length:** 60 to 160 words.
- **Structure:** a table:

  | Conversion | Counts when | Primary or Secondary | Count | Value | Destination |
  |---|---|---|---|---|---|

  Then the anti-patterns refused, one line each.
- **Voice notes:** a soft signal the person insists on is Secondary, and the row says so. Leads are Count: One.

## 3. Success signal

- **Purpose:** the engineer wires the right event, not the submit click.
- **Length:** 50 to 150 words.
- **Structure:** a table:

  | Moment | Tool | Success signal | dataLayer event | Asset used |
  |---|---|---|---|---|

  Asset is the file in `assets/snippets/` or `assets/gtm-recipes/`. A backend-only moment names the server as the sender.
- **Voice notes:** name the real signal for the tool, from `conversion-moments.md`. Snippets are handed over verbatim.

## 4. Delivery path

- **Purpose:** the owner sees why this path was chosen and what the alternatives were.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Option | Covers | Cost | Effort | Gaps | Chosen |
  |---|---|---|---|---|---|

  Native integration first, then browser-side, then server-side options that fit.
- **Voice notes:** never one answer. Name the nearest alternative beside any option leaned toward. Carry the partner disclosure wording where a partner tool is named.

## 5. What was built

- **Purpose:** whoever maintains the site can find every piece.
- **Length:** 60 to 160 words.
- **Structure:** a table:

  | Piece | Where it lives | ID or name | Status |
  |---|---|---|---|

  Status is built, installed, firing confirmed, arrival confirmed, or arrival pending.
- **Voice notes:** consent setup is named before the first tag. The GTM import is MERGE and reviewed in Preview before publish.

## 6. Verification

- **Purpose:** the owner knows which claims are observed and which are waiting on a check only they can run.
- **Length:** 80 to 200 words.
- **Structure:** a table:

  | Claim | Evidence | Label | Check for the person | Expected result |
  |---|---|---|---|---|

  Claims: tag fired, event pushed once, conversion arrived at each destination.
- **Voice notes:** a tag firing is not a conversion arriving. Fast surfaces first (GA4 DebugView, Meta Test Events); name the lag on slow ones. Close with a status, never a verdict.

## 7. Hand-over

- **Purpose:** the owner can re-verify in five minutes and knows what will break it.
- **Length:** 80 to 180 words.
- **Structure:** four short lists: the IDs and event names in play; the five-minute re-verification; the delivery loss to expect for this traffic; what is likely to break it.
- **Voice notes:** name the breakers with dates where a platform has announced one.

## Open decisions

- **Purpose:** what a person approves before anything goes live.
- **Length:** 0 to 150 words.
- **Structure:** a numbered list: import the container, publish it, fire a test conversion at the named URL, add a server-side sender. Each with the recommended answer.
- **Voice notes:** leave the section out when nothing is open.
