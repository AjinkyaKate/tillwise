# Data analysis: findings from the synthetic dataset

## Read this first

The dataset is **synthetic**. A script invents 3 stores, 6 vendors and 118 products, simulates 98 days of sales and ordering, and injects six known problems. So the numbers below do not prove how big these problems are in the real world. They prove something narrower and still useful for discovery:

1. Each problem is **measurable** from data a store already has (sales, invoices, counts).
2. A simple metric can find it, so the first version does not need a complex model.
3. We now have a **baseline and a formula** for each candidate metric, ready to run on real data in a pilot.

Problem rates were chosen to sit inside public ranges where one exists (for example shrink in the low single digits of sales). Where no public range was found, the rate is an assumption.

## How to reproduce

```bash
node data/generate.mjs          # seed 42, writes data/seed/*.csv and the app's JSON
node docs/01-discovery/data/analyze.ts   # prints numbers, writes charts and analysis-output.json
```

The generator is documented in [`data/generate.mjs`](https://github.com/AjinkyaKate/tillwise/blob/main/data/generate.mjs). The analysis uses the same metric functions as the app ([`metrics.ts`](https://github.com/AjinkyaKate/tillwise/blob/main/apps/web/src/lib/metrics.ts)), so the docs and the product cannot drift apart. CI regenerates the data and fails if the output changes.

| File in `data/seed` | Rows | What it holds |
|---|---|---|
| `stores.csv`, `vendors.csv`, `skus.csv` | 3, 6, 118 | Master data. All names invented |
| `daily_sales.csv` | 34,692 | Units sold, shelf price, cost and closing stock per store, product and day. Lost units are the simulation's ground truth and would not exist in real data |
| `purchase_orders.csv` | 4,188 | Order lines |
| `invoice_lines.csv` | 3,988 | Ordered, invoiced and received quantity, PO cost and billed cost |
| `price_changes.csv` | 138 | Cost and shelf price changes |
| `shrink_counts.csv` | 1,681 | Book versus counted stock at fortnightly counts |

In-store sales only. Fuel, lottery and money orders are not simulated.

## Baseline

14 weeks, 3 stores: revenue $759,747, gross margin 29.9%, 237,994 units.

![Weekly revenue](charts/weekly-revenue.svg)

![Revenue by category](charts/category-revenue.svg)

Cigarettes are 26% of revenue and 13% of gross profit. Packaged beverages and foodservice are 20% of revenue and 30% of gross profit. This mirrors the real pattern in the [domain primer](../market/domain-primer.md): the biggest category by sales is the weakest by margin.

## Finding 1: Stockouts are concentrated, so a short list fixes most of it

| Metric | Value |
|---|---|
| Stockout rate (product-days with an empty shelf) | 3.2% overall, 4.3% at the highway store |
| Lost sales | $19,626, about 2.6% of revenue |
| Lost gross profit | $6,566, about $156 per store per week |
| Share of lost profit from the top 10 store-products | 48% |

![Stockouts](charts/stockout-lost-profit.svg)

Interpretation: the highway store uses order levels sized for a slower store, so its fastest drinks run out between deliveries. Ten products explain half the loss. A ranked reorder list beats a full forecasting system as a first step.

## Finding 2: Cost increases that never reach the shelf are small each, large together, and stay open for weeks

| Metric | Value |
|---|---|
| Open leaks today (store-products) | 54 |
| Average days open | 55 |
| Leaking now | $299 a week across 3 stores |
| Lost so far | $2,392 |
| Worst store | S02: 26 leaks, $157 a week. It never passed on a cigarette list price increase |

![Margin leak](charts/margin-leak.svg)

Interpretation: no single line is worth an owner's attention (the largest is $17 a week). The total is, and it grows with every new invoice. This is a job for software: compare every invoice cost with the shelf price, every day, and offer the fix.

## Finding 3: About 1 invoice line in 11 does not match

| Metric | Value |
|---|---|
| Invoices and lines | 440 invoices, 3,988 lines |
| Lines with an issue | 353 (8.9%) |
| Short shipped but billed in full | 164 lines, $4,592 |
| Billed above PO cost, one-off | 92 lines, $1,092 |
| Worth a credit request | $5,684, about $135 per store per week |
| New cost increase first seen on an invoice | 97 lines. These feed Finding 2 |

Interpretation: a three-way check (order, invoice, receipt) is plain arithmetic once the invoice lines are in the system. The hard part is getting paper invoices in, which is where AI extraction earns its place. See [AI opportunities](../synthesis/ai-opportunities.md).

## Finding 4: Shrink is the largest number, and the hardest to act on

| Metric | Value |
|---|---|
| Shrink at cost | $20,893, 2.75% of revenue |
| Top categories | Cigarettes $7,762, energy drinks $3,838, other tobacco $2,463 |
| Worst store | S02 with $9,801, 47% of the total from 31% of revenue |

![Shrink](charts/shrink-by-category.svg)

Interpretation: software can show where shrink is and that one store is an outlier. It cannot stop theft. Shrink also corrupts the stock numbers that ordering depends on (the system thinks there is stock, the shelf is empty), which links it to Finding 1. This is a Later item: high value, low direct control.

## Finding 5: Dead stock is real and small

23 store-products with stock and at most one sale in 30 days, tying up $1,532. Worth a report, not a module.

## Finding 6: A simple forecast is a fair baseline

| Method | Error (WAPE, last 4 weeks, product-day level) |
|---|---|
| Same day last week | 39.5% |
| Average of the last 4 same weekdays, skipping empty-shelf days | 32.0% |

Interpretation: daily sales per product are small and noisy, so high percentage error is normal at this level. The weekday average is the method the MVP uses. Any machine-learning forecast has to beat 32% on real data to justify its cost.

## Candidate metrics and baselines

| Metric | Formula | Synthetic baseline | Direction |
|---|---|---|---|
| Price update lag | Days from cost increase to shelf price change | 55 days average for open leaks | Down, target under 2 days |
| Margin leak | Units sold since cost increase x cost increase | $100 per store per week | Down |
| Stockout rate | Product-days at zero stock / all product-days | 3.2% | Down, target under 2% |
| Invoice issue rate | Lines with a mismatch / lines | 8.9% | Watch |
| Credits recovered | Dollars of approved credit requests | $0 (not tracked today) | Up |
| Shrink rate | Count variance at cost / revenue | 2.75% | Down |
| Forecast error | WAPE | 32% | Down |
| Gross margin | (Revenue - cost) / revenue | 29.9% | Up |
| Time to reconcile an invoice | Minutes per invoice | ASSUMPTION: 10 to 15 minutes by hand. Validate in interviews | Down |
