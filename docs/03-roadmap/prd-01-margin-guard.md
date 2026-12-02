# PRD 1: Margin Guard

Status: shipped in MVP. Module M1 (features F1, F2).

## Problem

When a vendor raises a cost, the change shows up as a line on an invoice. Unless someone notices and edits the price book, the shelf price stays the same and the store sells at a lower margin for weeks. Separately, invoices are paid without checking that the goods arrived at the agreed cost. On the synthetic data: 54 open leaks, 55 days open on average, $100 per store per week, plus $135 per store per week in invoice credits never requested.

## Users

Owner-operator and multi-store operator (approve), bookkeeper (credit requests).

## User stories

1. As an owner, I want to see every product where the cost went up and my price did not, with the weekly loss, so I fix the expensive ones first.
2. As an owner, I want a suggested price that restores my old margin and looks right on a shelf tag, so I do not have to do the math.
3. As an owner, I want to approve a price change in one tap and see it in a log, so I stay in control.
4. As a multi-store operator, I want to filter by store, so I can see which store is behind.
5. As a bookkeeper, I want a list of invoice lines that do not match the order or the delivery, with the dollar amount, so I can ask the vendor for a credit.

## Acceptance criteria

- [x] A leak is listed when the latest cost increase for a store-product has no shelf price change on or after its date.
- [x] Each row shows old and new cost, current price, margin before and after, days open, weekly loss and a suggested price.
- [x] Suggested price restores the previous margin percent and rounds up to an ending of .09, .19, .29, .49, .59, .79 or .99.
- [x] List is sorted by weekly loss, highest first.
- [x] "Update price" opens a confirmation with old price, new price and margin. Only "Approve" records it. "Cancel" changes nothing.
- [x] Approved changes appear in the action log with time and origin.
- [x] Invoice checks flag: received less than invoiced, billed cost above PO cost, and first appearance of a new cost.
- [x] Credit-worthy issues are totalled separately from new cost increases.
- [ ] Approved price is written to the register or exported as a price file (out of scope for MVP).

## Metrics

| Metric | Baseline | Target |
|---|---|---|
| Price update lag | 55 days | Under 2 days |
| Open leaks per store | 18 | Under 3 |
| Share of leak suggestions approved or edited | n/a | Over 60% |
| Credits requested | $0 | Over 70% of flagged dollars |

## AI and evaluation

No model in this module. Rules only. That is a design decision: the comparison is arithmetic, and a wrong price is costly. Tests cover the leak rule and price rounding through the assistant eval set.

## Risks

| Risk | Mitigation |
|---|---|
| Owners already catch this through the vendor rep | Interview question. Demote the feature if true |
| Regulated minimum prices on tobacco | Flag tobacco leaks but require manual entry. Later |
| Price increases hurt volume | Show units sold since the change. Later: show volume before and after |
| Stale or wrong costs produce wrong suggestions | Show source and date of the cost change on every row |

## Out of scope

Competitor price checks, promotions and multi-buy pricing, fuel, writing to the register, reading paper invoices (PRD 4).
