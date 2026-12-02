# PRD 2: Reorder

Status: shipped in MVP. Module M2 (features F3, F7).

## Problem

Orders are placed from memory or by walking the shelves while the vendor rep waits. Fast sellers run out before the next delivery and slow sellers pile up. On the synthetic data the stockout rate is 3.2%, costing $156 of gross profit per store per week, and 10 store-products explain 48% of the loss.

## Users

Store manager (builds the order), owner (approves).

## User stories

1. As a manager, I want a list of what will run out before the delivery after next, grouped by vendor, so I can place each vendor's order in one go.
2. As a manager, I want to see why each quantity is suggested, so I trust it or change it.
3. As an owner, I want urgent items marked, so I can make an emergency run if needed.
4. As an owner, I want to approve a purchase order draft before anything is sent.
5. As an owner, I want to know what is not selling, so I stop reordering it.

## Acceptance criteria

- [x] Forecast per product and store is the average for each weekday over the last 4 weeks, ignoring days with an empty shelf and no sales.
- [x] A product is suggested when stock on hand plus on order is below forecast demand until the delivery after next plus 2 days.
- [x] Quantity is rounded up to full cases.
- [x] Each row shows on hand, daily sales rate, days of cover, cases to order and a one-sentence reason.
- [x] "Urgent" marks products that will run out before the next delivery with nothing on order.
- [x] Suggestions are grouped by store and vendor with the next delivery date and total cost.
- [x] "Draft purchase order" opens a confirmation listing every line. Only "Approve" records it.
- [x] Slow movers (stock on hand, at most 1 sale in 30 days) are listed with cash tied up.
- [ ] Quantities editable before approval (next iteration).
- [ ] Order sent to the vendor by email or portal (out of scope).

## Metrics

| Metric | Baseline | Target |
|---|---|---|
| Stockout rate | 3.2% | Under 2% |
| Forecast error (WAPE) | 32% | Track. Any new method must beat it |
| Suggested lines approved without edits | n/a | Over 50% |
| Time to place a vendor order | ASSUMPTION 15 to 20 minutes | Under 5 minutes |

## AI and evaluation

Statistics, not a learned model. Evaluation is forecast error against the "same day last week" baseline (39.5%), computed by the analysis script on every data refresh. A learned model is on the Later list and must beat 32% on real data.

## Risks

| Risk | Mitigation |
|---|---|
| Stock on hand is wrong (shrink, miscounts), so suggestions are wrong | Later: flag products where sales stopped while book stock is positive and ask for a count |
| Vendor rep decides quantities for DSD categories | Interview question. May limit this module to warehouse-delivered goods |
| Promotions, weather and events break the weekday average | Manager can edit. Later: event calendar |
| Too many suggestions feel like noise | Urgent filter, group by vendor, sort by days of cover |

## Out of scope

Automatic ordering, vendor EDI, minimum order values, shelf-space planning, fuel.
