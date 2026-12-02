# Voice of customer: public evidence scan

Collected 2026-12-02 in two passes. Data file: `voc-data.csv` in this folder.

The first pass looked at what small store operators say about legacy back-office tools and legacy registers. The second pass added what operators say about the modern players Tillwise is now compared against, plus what operators say about AI in the back office in general. Both sets sit in one file, split by the `product_generation` column (legacy, modern, none).

## 1. Honest count

**282 rows in total. 144 from the first pass, 138 added in the second pass.**

Every row comes from a page that was actually retrieved. Nothing was filled in from memory or from search result snippets. All text is paraphrased, and no usernames are kept.

### By product generation

| Generation | Rows | Negative | Positive | Neutral |
|---|---|---|---|---|
| legacy (legacy back-office tools 94, legacy registers 38) | 132 | 95 | 31 | 6 |
| modern (named modern players) | 126 | 86 | 30 | 10 |
| none (trade press and surveys not about one product) | 24 | 11 | 1 | 12 |
| **Total** | **282** | **192** | **62** | **28** |

### By source type

| Source type | Rows | Notes |
|---|---|---|
| review | 237 | Capterra and Trustpilot for the legacy set. Trustpilot, Apple App Store and one app-review tracker for the modern set |
| trade_press | 36 | 12 legacy-era c-store articles, 12 about Toast (fee backlash, AI assistant usage), 12 from operator surveys on AI and small-retail priorities |
| vendor_testimonial | 9 | Quotes shown on SwiftSku's and Vori's own websites. Chosen by the vendor, so read them as marketing |
| reddit, forums, G2, Software Advice, GetApp | 0 | Blocked. See section 5 |

### By product, modern rows only

| Product | Rows | Negative | Where the rows came from |
|---|---|---|---|
| Toast | 95 | 72 | 83 Trustpilot operator reviews (2024 to 2026), 6 owner statements in a 2023 news article on the guest order fee, 6 vendor-reported AI assistant usage findings from trade press |
| SwiftSku | 12 | 3 | 4 App Store reviews, 2 reviews from an app-review tracker, 6 vendor-site testimonials |
| Foodics | 7 | 6 | Trustpilot |
| Nory | 4 | 4 | Trustpilot |
| Choco | 4 | 1 | App Store |
| Vori | 3 | 0 | Vendor-site testimonials only. No independent reviews were found anywhere |
| Attain | 1 | 0 | App Store |
| Supy, Rewaa, Tote AI, Bodega AI, Avocado, TabSense, Marble | 0 | 0 | No reachable public operator reviews. Review pages were blocked or do not exist yet |

**The modern set is three quarters Toast.** Read "modern players" below as "mostly Toast, with a thin look at six others".

### By role

unknown 110, owner 86, multi_store_operator 40, manager 39, bookkeeper 7, cashier 0.

### By theme

| Theme | All rows | Legacy | Modern | None | Negative rows | Severity 3 negatives |
|---|---|---|---|---|---|---|
| support_onboarding | 62 | 26 | 36 | 0 | 52 | 14 |
| cost | 49 | 16 | 33 | 0 | 42 | 13 |
| software_usability | 36 | 22 | 13 | 1 | 25 | 10 |
| reporting_multi_store | 22 | 15 | 7 | 0 | 10 | 2 |
| inventory_counting | 16 | 10 | 4 | 2 | 11 | 7 |
| ai_automation | 15 | 1 | 5 | 9 | 2 | 0 |
| price_book | 14 | 11 | 3 | 0 | 10 | 1 |
| integrations | 13 | 6 | 7 | 0 | 9 | 5 |
| cash_shift_recon | 12 | 4 | 6 | 2 | 8 | 4 |
| shrink_theft | 9 | 4 | 1 | 4 | 3 | 2 |
| tobacco_scan_data | 8 | 7 | 1 | 0 | 5 | 1 |
| ordering_stockouts | 8 | 3 | 5 | 0 | 2 | 0 |
| other | 7 | 2 | 5 | 0 | 6 | 3 |
| lottery | 5 | 1 | 0 | 4 | 5 | 3 |
| invoices_price_drift | 5 | 3 | 0 | 2 | 2 | 1 |
| fuel | 1 | 1 | 0 | 0 | 0 | 0 |

## 2. Affinity-mapped insights

Frequency means number of rows in this dataset, not market prevalence.

### Insight 1. Support goes quiet after the sale, in both generations

- **What people say:** The salesperson is helpful until the contract is signed, then disappears. Tickets sit for weeks, calls bounce between agents, and simple account changes take a month. This reads almost the same for legacy back-office tools and for the modern players.
- **How often:** 52 negative rows, the largest group. 23 legacy, 29 modern. 14 are severity 3.
- **Examples:** Onboarding expected in 2 to 3 months ran 11 months with no working price book on a legacy back-office tool (V034). On Toast, a sales rep and onboarding consultant went silent right after signing while hardware ran late (V192). A bank details change took three to four weeks (V179).
- **Confidence:** High that this is real and repeated. Medium on how widespread, because unhappy customers write reviews.

### Insight 2. Fees, contracts and getting your money back

- **What people say:** The price looked low at signup, then add-ons, hardware replacements and processing rates pushed it up. Cancelling is hard, billing continues after cancelling, deposits and refunds take months, and multi-year contracts carry termination fees.
- **How often:** 42 negative cost rows (13 legacy, 29 modern), 13 at severity 3. This is the top modern pain by score.
- **Examples:** A two-location owner says a two-year contract was enforced after about six months (V174). Cancelled within two weeks and still waiting seven months later for the deposit (V196). On a legacy register, the monthly fee was billed while the service was down (V117).
- **Confidence:** High for Toast specifically (27 negative cost rows from many different reviewers and dates). Low for other modern players, which have 2 cost rows between them.

### Insight 3. The software is hard to learn or does not fit a small shop

- **What people say:** Legacy back-office tools have too many menus and slow screens. Modern tools get a different complaint: they are built for someone else. A retail business found the restaurant-first register lacked basic retail functions, a bakery found a restaurant tool did not fit, and a single-venue operator was turned away.
- **How often:** 25 negative usability rows (17 legacy, 8 modern), 10 at severity 3, plus 2 fit complaints filed elsewhere (V193, V261).
- **Examples:** A store manager says a legacy back-office tool added at least an hour of work a day (V077). Toast's retail version lacked basic retail functions and the account was cancelled a day after go-live (V162). Nory was built for full-service restaurants, not the bakery tool advertised (V262).
- **Confidence:** High on legacy complexity. Medium on the "not built for small retail" point: only 5 rows, but they come from three different modern products.

### Insight 4. Money movement and shift numbers that do not tie out

- **What people say:** Deposits do not match register sales, payouts arrive late or split oddly, handhelds reopen checks. On legacy tools the same worry shows up as bank deposits not matching register totals.
- **How often:** 8 negative cash_shift_recon rows (3 legacy, 5 modern), 4 at severity 3.
- **Examples:** About $14k in card transactions stayed uncollected for over two months (V195). Deposits do not match sales (V166). On a legacy register, bank deposits did not match register totals and money was missing (V122).
- **Confidence:** Medium. Few rows, but severe, recent and across generations.

### Insight 5. Inventory numbers cannot be trusted

- **What people say:** On-hand drifts or stops updating, and counting is painful. The modern inventory tools do not escape this: two Nory reviewers say stock data was unreliable or the inventory feature was still unusable months after signup. A survey of 340 small retailers names inventory management as the top operational pain.
- **How often:** 11 negative rows (8 legacy, 2 modern, 1 survey), 7 at severity 3. Highest share of severe complaints of any operational theme.
- **Examples:** A legacy register stopped tracking inventory for about three months, forcing a full audit (V116). Contract ended after a year because stock data was unreliable (V259). Inventory management is the top pain for small retailers, up six points in a year (V278).
- **Confidence:** Medium to high. The survey row is vendor-published but lines up with the reviews.

### Insight 6. Integrations break quietly

- **What people say:** Register to back office sync fails, accounting exports are unusable, delivery orders get dropped, payroll does not sync, and API access is limited.
- **How often:** 9 negative rows (4 legacy, 5 modern), 5 at severity 3.
- **Examples:** An accounting export was abandoned after paying an accountant to troubleshoot (V031). Online delivery orders were dropped or misrouted during rushes on Toast (V180). A Foodics online ordering integration was delayed for months and cost sales (V256).
- **Confidence:** Medium. Small counts, but present in four products across both generations.

### Insight 7. Reporting: one trusted view is what people praise

- **What people say:** Legacy complaints are about scattered reports that do not tie to each other. Praise in both generations is for the same thing: seeing the whole business in one place, ideally from a phone.
- **How often:** 22 rows, 10 negative (9 legacy, 1 modern) and 12 positive or neutral. In the modern set this is the most praised theme (6 positive of 7 rows).
- **Examples:** Reports do not tie to each other on a legacy back-office tool (V058). A three-location Toast operator praises the reporting (V165). A SwiftSku owner says he runs the whole store from his phone (V242).
- **Confidence:** High on the need. This is one area where modern players appear to have done better, though the positive sample is small.

### Insight 8. Price book and promotions are fiddly

- **What people say:** Many small frictions with multiple UPCs, bulk edits, promotions and slow sync to the register. One modern c-store tool has the same failure: promotions set in the back office do not reach the register.
- **How often:** 10 negative rows (8 legacy, 2 modern), mostly severity 1 to 2.
- **Examples:** Price book sync took about an hour per change (V025). Promotions created in SwiftSku's back office did not reach the register (V240). Over 12 hours with Toast support on a menu and pricing fix (V183).
- **Confidence:** Medium. Frequent, low severity. Daily irritation, not a crisis.

### Insight 9. Lottery, tobacco scan data, shrink and shift controls stay a legacy-era and trade press story

- **What people say:** Scratch tickets are tracked by hand and theft is found late. Scan data rebates are valuable and fragile. Operators want voids and no-sales surfaced without watching cameras.
- **How often:** 22 rows across lottery, tobacco_scan_data and shrink_theft; 13 negative. Only 2 of the 22 are about a modern player, and neither is a complaint.
- **Examples:** Manual lottery tracking cost hours of clerk time per site per day (V097). Tobacco discounts failed at the register and support and the manufacturer blamed each other (V132). Within Toast's AI assistant, 62% of loss-prevention questions were about discounts (V237).
- **Confidence:** Medium on the pain. The near absence in modern rows is mostly because the modern set is restaurant-heavy, not because the pain is solved.

### Insight 10. AI: operators are trying it, cautiously, and want a person in the loop

- **What people say:** No operator review in this dataset complains about or praises an AI feature of a modern product. What exists is survey data and vendor-reported usage. Operators describe themselves as cautious more than excited. The barriers they name are complexity, cost, data privacy and doubt about accuracy. Small retailers say they want people kept involved in AI-generated work.
- **How often:** 15 rows: 9 from surveys, 5 Toast usage findings, 1 legacy review. Only 2 are negative.
- **Examples:** Of 212 restaurant operators, 42% are cautious, 26% excited, 18% skeptical (V271). Top barriers in a second survey are data privacy (37%) and output accuracy (34%) (V276). Most small retailers want people involved in AI-generated work (V280).
- **Confidence:** Medium on the cautious mood, since two separate surveys agree. Low on anything about specific AI features, because that evidence is vendor-reported usage, not operator opinion.

### Insight 11. Invoices, vendor price changes and ordering: still weak evidence

- **What people say:** One strong story of an outsourced invoice-entry service making things worse (V011) and one sponsored article on manual invoice keying (V105). Small retailers plan to invest more in automated invoices (V281). Supplier ordering apps get mild praise for replacing handwritten and emailed orders (V266, V269), and one supplier rep says orders now arrive through duplicate channels (V268).
- **How often:** 13 rows across invoices_price_drift and ordering_stockouts, 4 negative.
- **Confidence:** Low. This scan still does not prove or disprove vendor price drift as a pain. No operator review of a modern invoice tool was reachable. Treat it as an open question for direct interviews.

## 3. What operators say about the modern players

Only what the rows support. Counts are rows, not customers.

### Toast (95 rows, 72 negative)

- **Fees and total cost (27 negative cost rows).** The pattern is a low entry price followed by add-ons for basics (V208), hardware replacement costs (V149, V214, V224), processing rates above what was agreed (V199) and charges that were not expected (V146, V219). A few say the cost is worth it (V168).
- **Contracts and cancelling.** Two-year contracts with termination fees (V174, V175, V176). Billing that continues after cancelling (V173, V184, V193, V220). Deposits and refunds that take months (V160, V161, V196).
- **Fees charged to the operator's customers.** In 2023 the vendor added a per-order fee to guests' online bills without asking owners. Six owner statements in one article are all negative, and the main objection is loss of control over their own customer's bill (V228 to V233). The fee was later withdrawn, so treat this as a trust story, not a current fee.
- **Support (27 negative, 4 positive).** Long holds, inexperienced reps, different answers from different agents (V148, V155, V183, V226). Ownership changes and bank detail changes are slow (V177, V179, V202). Positive rows praise named account managers who can be reached (V167) and patient setup help (V152).
- **Payouts and reconciliation.** Deposits not matching sales, late or split payouts (V163, V164, V166, V186, V195).
- **Payroll and tax add-ons.** Three severity 3 rows about sales tax not remitted, year-end forms not filed and a half-debited payroll run (V153, V197, V212).
- **Fit for small retail.** Three rows say the product does not suit small retail or a mixed store and restaurant operation (V162, V191, V193). This matters most for Tillwise's audience and is thin: 3 rows.
- **What they like.** Reporting, multi-site control, ease of use on handhelds and integrations (V165, V169, V182, V206, V210).
- **AI features.** No operator review mentions the AI assistant. The only AI evidence is vendor-reported usage relayed by trade press: questions are mostly about sales and menu or inventory (V234), the most-used prompt is a suggested daily briefing (V235), the top action taken in chat is pulling out-of-stock items off the menu (V238), and half of prompts come mid-rush from a phone (V239). This shows what managers ask, not whether it helps.

### SwiftSku (12 rows, 3 negative)

- Independent reviews (6) are split: three positives about running the store from a phone and an intuitive back office (V241, V242, V243), three negatives about promotions not reaching the register, slow callbacks and a disliked redesign (V240, V244, V245).
- Vendor-site testimonials (6) stress remote monitoring, support in Gujarati and Hindi, easy price changes and scan data (V246 to V251). Language support is the one point not seen for any other product here.
- App Store volume is small (about 34 ratings at the time of collection).

### Foodics (7 rows, 6 negative)

- Downtime at rush hour and inaccurate sales data (V252), charges after closing with no refund (V254), slow on-site support and extra fees for promised features (V255), and integrations that slip or stop (V256, V257). One old positive on inventory alerts (V258).
- All from one Trustpilot page with 8 reviews, so this is a complaint sample, not a balanced view.

### Nory (4 rows, all negative)

- Inventory is the weak point in both detailed reviews (V259, V260). The tool is said to fit full-service restaurants and multi-site groups, not a bakery (V262) or a single venue (V261).

### Choco and Attain (5 rows, 1 negative)

- Supplier ordering apps get short, mild praise for removing handwritten and emailed orders (V266, V267, V269, V270). One supplier-side complaint about duplicate order channels and stockouts still needing a call (V268). The Choco reviews are from 2020 and 2021.

### Vori (3 rows, vendor testimonials only)

- Fast card payments, an easy overnight switch, strong general praise (V263, V264, V265). No independent reviews exist on the review sites checked, so nothing here tests the claims.

### Register lock-in

- For modern players, lock-in shows up as contracts: multi-year terms, termination fees, hardware tied to the vendor, and cancellation that is hard to complete (V174, V175, V176, V185, V217). All of these rows are Toast.
- For legacy registers, lock-in was about switching pain and fuel equipment ties (V082, V130).
- No row describes being locked in by data or by an AI feature.

### Not covered

Supy, Rewaa, Tote AI, Bodega AI, Avocado, TabSense and Marble have zero rows. Their review pages were blocked or they are too new to have public operator reviews. Nothing can be said about them from this file.

## 4. Pain-point severity x frequency matrix

Score = sum of severity across negative rows for that theme. Negative rows only.

### All rows (192 negative rows)

| Rank | Pain point | Negative rows | Avg severity | Score |
|---|---|---|---|---|
| 1 | Support and onboarding failures | 52 | 2.2 | 112 |
| 2 | Cost, fees, contracts | 42 | 2.2 | 94 |
| 3 | Software hard to use, unreliable or poor fit | 25 | 2.2 | 55 |
| 4 | Inventory accuracy and counting | 11 | 2.5 | 28 |
| 5 | Integrations and sync | 9 | 2.6 | 23 |
| 6 | Reporting scattered or untrusted | 10 | 2.1 | 21 |
| 7 | Cash, payouts and shift reconciliation | 8 | 2.5 | 20 |
| 8 | Price book and promotions upkeep | 10 | 1.5 | 15 |
| 9 | Other (payroll and tax add-ons, lock-in) | 6 | 2.3 | 14 |
| 10 | Lottery tracking and theft | 5 | 2.6 | 13 |
| 11 | Tobacco scan data | 5 | 2.2 | 11 |
| 12 | Shrink and employee theft | 3 | 2.7 | 8 |
| 13 | Invoices and vendor price drift | 2 | 2.5 | 5 |
| 14 | AI barriers (survey rows) | 2 | 2.0 | 4 |
| 14 | Ordering and stockouts | 2 | 2.0 | 4 |
| n/a | Fuel | 0 | n/a | 0 |

### Modern rows only (86 negative rows, 72 of them Toast)

| Rank | Pain point | Negative rows | Avg severity | Score |
|---|---|---|---|---|
| 1 | Cost, fees, contracts | 29 | 2.4 | 69 |
| 2 | Support and onboarding failures | 29 | 2.2 | 63 |
| 3 | Software unreliable or poor fit | 8 | 2.4 | 19 |
| 4 | Cash, payouts and reconciliation | 5 | 2.6 | 13 |
| 5 | Integrations and sync | 5 | 2.4 | 12 |
| 6 | Other (payroll and tax add-ons, turned away) | 4 | 2.5 | 10 |
| 7 | Inventory accuracy | 2 | 3.0 | 6 |
| 8 | Price book and promotions | 2 | 2.0 | 4 |
| 9 | Reporting | 1 | 2.0 | 2 |
| 9 | Ordering and stockouts | 1 | 2.0 | 2 |
| n/a | AI, shrink, tobacco scan data, lottery, invoices, fuel | 0 | n/a | 0 |

### Grid, all rows

| | Low severity (avg under 1.8) | Medium to high severity (avg 1.8 and up) |
|---|---|---|
| **High frequency (20+ negative rows)** | none | Support and onboarding, Cost and contracts, Software usability and fit |
| **Medium frequency (8 to 19)** | Price book upkeep | Inventory accuracy, Reporting, Integrations, Cash and payouts |
| **Low frequency (under 8)** | none | Lottery, Tobacco scan data, Shrink, Invoices, Ordering, AI barriers |

How to read it: the top three are about the vendor relationship and the software, because most of the evidence is software reviews. Moving from legacy to modern, cost and contracts climbs from third to first, and reporting drops from fifth to near the bottom. Support stays a top-two problem in both. The operational pains (inventory, lottery, scan data, cash) appear less often but are severe when they do.

## 5. Limits of this evidence

- **The modern set is mostly one company.** 95 of 126 modern rows are Toast, which is restaurant-first. Conclusions about "modern players" are really about Toast plus a thin sample of six others.
- **Seven modern players have no rows.** Supy, Rewaa, Tote AI, Bodega AI, Avocado, TabSense and Marble could not be covered at all.
- **Blocked sources.** Reddit, G2, Software Advice, GetApp and SaaSworthy refused fetches. Capterra returned 403 on every modern product page tried, including regional mirrors. Toast's own community forum, one c-store trade site and one app-review mirror also returned 403. Several Google Play and App Store URLs returned 404. No workaround was used.
- **Trustpilot skews negative.** People go there to complain, and the Toast sample deliberately included 1 and 2 star pages. A cluster of short 5-star Toast reviews on one date looked vendor-prompted and most were left out.
- **Trustpilot mixes diners and operators.** Reviews from diners were excluded. For some kept rows the operator role is inferred from wording, which is why 110 roles are "unknown".
- **Vendor testimonials are marketing.** The 9 vendor_testimonial rows were picked by the vendor. They are flagged in the text and should not be counted as independent praise.
- **AI evidence is second-hand.** There is no operator review of any AI feature. AI rows are survey results (one from a trade association, two published by vendors) and Toast's own usage numbers as relayed by trade press.
- **Restaurants versus stores.** Most modern rows come from restaurants, cafes and bars. Only a handful are from convenience or small retail operators (for example V162, V191, V193, the SwiftSku rows and the small-retailer survey rows).
- **Reviews are about a product.** They over-represent support, cost and usability and under-represent pains nobody has software for yet, such as vendor price drift and stockouts. Low counts there mean "not visible in this channel", not "not a problem".
- **Legacy concentration remains.** 57 legacy rows come from one back-office tool's review page and 33 from one register's review page.
- **Dates range from 2014 to 2026.** Modern rows are mostly 2024 to 2026. The Toast fee rows are from 2023 and describe a fee that was withdrawn. Choco rows are from 2020 and 2021.
- **Severity is my own 1 to 3 judgment** from the wording, not a measured cost.
- **The legacy paraphrases were checked for vendor names** when the file was rebuilt. None contained a legacy vendor or product name, so their text is unchanged. Source URLs still identify the pages they came from.
- **Not a sample of the market.** Counts here cannot be turned into "X% of owners". Use this to pick interview topics and to sharpen positioning against the modern players, not to size anything.
