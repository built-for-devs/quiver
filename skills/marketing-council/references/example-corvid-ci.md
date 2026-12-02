# Example: Council session for Corvid CI

> Match its specificity (owners named, skipped options with reasons, open decisions listed), not its channel mix, lengths or numbers.

One finished session, filled to `council-session-template.md`, for an invented company: Corvid CI, a hosted CI runner for engineering teams of 10 to 80.

## Title block

# Council session: cut price against Bolt Runners?

Audience: eng-managers · 2026-11-09 · Mode: council session · Quiver: artifact "Council session: cut price against Bolt Runners? 2026-11-09"

## Simulation notice

> Simulated council: each take is built from the advisor's published frameworks and positions, not their actual review.

## 1. The question before the council

Corvid CI is weighing a 40 percent cut to its per-minute price to answer Bolt Runners, a rival at roughly half the list price. Stakes: gross margin is thin at the current price, and a cut applies to every customer.

| Fact | Value | Source |
|---|---|---|
| Positioning | Fastest cold start for monorepo builds | Context, `positioningStatement` |
| Win rate against Bolt Runners | 41 percent, down from 58 percent | Research entry "Q3 win-loss review" |
| Top loss reason | "Cheaper and good enough" in 9 of 14 losses | Research entry "Q3 win-loss review" |
| Customers citing build speed in renewals | 17 of 22 | Context, `proofPoints` |

## 2. Seated

Four advisors: Hormozi, Halbert and Dunford fit a pricing and positioning question; Sutherland is seated as the dissenter because his documented view is that price and value do not move together the way a price cut assumes.

| Advisor | Lens | Seat (fit or dissenter) | Why seated |
|---|---|---|---|
| Alex Hormozi | Offer construction, value equation | Fit | Pricing is an offer question |
| Gary Halbert | The starving crowd | Fit | Asks which market is buying |
| April Dunford | Positioning against alternatives | Fit | The loss reason is a positioning signal |
| Rory Sutherland | Psycho-logic | Dissenter | Challenges the premise that cheaper wins |

## 3. Takes

### Alex Hormozi: raise value, not discount

Applying the value equation from *$100M Offers*: dream outcome, perceived likelihood, time delay and effort. Corvid wins on time delay (cold start), and a price cut lowers the buyer's cost but does nothing to the other three. Seventeen of 22 renewals cite speed, so the offer is working for buyers who see it. The 9 losses say the rest did not see it.

His recommendation is a guarantee on build time in place of a lower price: a service credit when median build time exceeds the agreed figure.

**Bottom line:** cut nothing; make the speed claim a guarantee.

### Gary Halbert: find the starving crowd

His view in the "starving crowd" argument is that the market matters more than the copy or the price. The question is which buyers are hungry for fast builds: monorepo teams with builds over 20 minutes. A price cut aimed at everyone feeds the buyers least hungry for what Corvid sells.

**Bottom line:** point the offer at monorepo teams and leave price-sensitive buyers to Bolt.

### April Dunford: the alternative is the problem

In *Obviously Awesome* the buyer compares a product to the alternatives they know. If buyers judge Corvid against a cheaper runner on price, they are using the wrong frame. Corvid's positioning names cold start, and the loss reason shows buyers do not carry it into the comparison.

**Bottom line:** fix the comparison frame before touching price.

### Rory Sutherland: the cheaper signal can hurt

In *Alchemy* he argues price carries a signal and that economic logic often misses it. A 40 percent cut tells buyers the product was overpriced, and it may shrink the margin that pays for the speed. Where a cut helps is a narrow, visible one that does not change the list price.

**Bottom line:** a targeted tier, not a headline cut.

## 4. Where the council disagrees

| Conflict | Advisor A says | Advisor B says | The underlying trade-off | What would settle it |
|---|---|---|---|---|
| Price move at all | Hormozi: none, add a guarantee | Sutherland: a narrow tier is acceptable | Protect margin or widen the funnel | Win rate on the 14 losses if a small-team tier had existed |
| Who to sell to | Halbert: only monorepo teams | Dunford: fix the frame for all buyers | Narrow the market or fix the message | Win rate among monorepo teams against others in the win-loss review |

## 5. Chair's synthesis

Hold the list price. The evidence says buyers who see the speed renew, and the losses say the comparison is on price. Test a build-time guarantee and a frame change before spending margin.

| Do | Owner | Handoff skill |
|---|---|---|
| Draft the build-time guarantee | Priya Nair, product marketing | `offers` |
| Rewrite the comparison page around cold start | Marcus Webb, content | `competitors` |
| Pull the win rate for monorepo teams | Priya Nair | `research-ingest` |

**Tripwire:** Halbert's warning. If monorepo teams lose to Bolt at the same rate as others, the speed advantage is not the buying reason.

## Open decisions

1. Which direction should Corvid CI take on the Bolt Runners price pressure? Options: hold price and add a build-time guarantee, add a small-team tier, cut list price 40 percent. Recommend: hold price and add a build-time guarantee.
