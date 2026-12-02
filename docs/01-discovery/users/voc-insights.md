# Voice of customer: public evidence scan

Collected 2026-12-02. Data file: `voc-data.csv` in this folder.

## 1. Honest count

**144 rows collected. Target was 150, so this is a small shortfall on count and a large shortfall on source variety.**

Every row comes from a page that was actually retrieved in this session. Nothing was filled in from memory. All text is paraphrased.

### By source type

| Source type | Rows | Notes |
|---|---|---|
| review | 132 | Capterra (94 rows across 6 products) and Trustpilot (38 rows across 2 products) |
| trade_press | 12 | CSP Daily News (5), CStore Decisions (6), NACS Daily (1, vendor sponsored) |
| reddit | 0 | Blocked. Search, page fetch and browser all refused reddit.com |
| forum | 0 | None reached in the time budget |
| youtube | 0 | Not attempted, comments are not reachable with the tools available |

Review products covered: CStoreOffice / Petrosoft (57 rows), NRS POS (33), Backroom Online (10), Modisoft (14 across Capterra and Trustpilot), PDI CStore Essentials (7), ePB / Success Systems (6), Gilbarco Passport POS (5).

### By role

owner 41, manager 33, multi_store_operator 29, unknown 34, bookkeeper 7, cashier 0.

### By sentiment

negative 103, positive 31, neutral 10.

### By theme

| Theme | Rows | Negative rows | Severity 3 negatives |
|---|---|---|---|
| support_onboarding | 26 | 23 | 7 |
| software_usability | 22 | 17 | 6 |
| cost | 16 | 13 | 2 |
| reporting_multi_store | 15 | 9 | 2 |
| inventory_counting | 11 | 8 | 5 |
| price_book | 11 | 8 | 1 |
| shrink_theft | 8 | 3 | 2 |
| tobacco_scan_data | 7 | 5 | 1 |
| cash_shift_recon | 6 | 3 | 1 |
| integrations | 6 | 4 | 3 |
| lottery | 5 | 5 | 3 |
| invoices_price_drift | 4 | 2 | 1 |
| ordering_stockouts | 3 | 1 | 0 |
| other | 2 | 2 | 0 |
| fuel | 1 | 0 | 0 |
| ai_automation | 1 | 0 | 0 |

## 2. Affinity-mapped insights

Frequency below means number of rows in this dataset, not market prevalence.

### Insight 1. Onboarding stalls and support goes quiet after the sale

- **What people say:** Setup takes far longer than promised, data migration and price book setup fail, tickets sit for weeks or months, and the helpful salesperson disappears once the contract is signed. Calls get bounced between departments.
- **How often:** 23 negative rows, the single largest group. 7 are severity 3. Shows up across 5 of 7 products.
- **Examples:** Onboarding expected in 2 to 3 months ran 11 months with no working price book (V034). An owner was still not live three years after signing (V061). A bookkeeper reports tickets taking months (V060).
- **Confidence:** High that this is a real and repeated pain. Medium on how widespread, because unhappy customers write reviews.

### Insight 2. The back office is hard to learn and adds work instead of removing it

- **What people say:** Too many menus, unclear names, slow screens, features that break after upgrades. Some say the tool costs them extra time daily. Even happy users say they never learn the whole thing.
- **How often:** 17 negative rows plus 5 neutral "powerful but overwhelming" rows. 6 severity 3.
- **Examples:** A store manager says the system added at least an hour of work a day (V077). A manager with 11 years on one product is still learning it (V003). A COO likes the product but has no time to learn all of it (V029).
- **Confidence:** High. Appears in both angry and positive reviews, which makes it more believable.

### Insight 3. Fees feel hidden, and people feel locked in

- **What people say:** Charges not explained up front, billing continues during outages, "free" hardware turns into monthly fees, one-time purchases turn into subscriptions, paid setup services not worth it. Several stay only because switching is too painful or the fuel supplier ties them to a POS.
- **How often:** 13 negative cost rows, plus 3 lock-in rows filed under other and integrations (V033, V082, V130).
- **Examples:** Billed the monthly fee while the service was down (V117). Told he owned the software, then nothing worked without a subscription (V103). Would switch POS but the pump install locks them in (V082).
- **Confidence:** Medium. Most cost rows come from one POS vendor's 1-star reviews, so this is skewed.

### Insight 4. Inventory numbers cannot be trusted, and counting is painful

- **What people say:** On-hand quantities drift or stop updating, audits are slow and hard to read, bulk actions are missing. When the system loses track, the store has to do a full physical count.
- **How often:** 8 negative rows, 5 of them severity 3. This is the highest share of severe complaints of any operational theme.
- **Examples:** POS stopped tracking inventory for about three months, forcing a full audit (V116). Audits hide on-hand while counting and the result is hard to read (V075). On-hand is "never right" and back-loading takes days (V076).
- **Confidence:** Medium to high. Few rows, but severe and from different products.

### Insight 5. Reports are scattered, do not tie out, or are missing

- **What people say:** One answer needs several screens. Numbers differ between reports. Basic reports like P&L, top sellers and low stock are absent in cheaper tools. Positive reviews praise the opposite: one morning view of yesterday across stores.
- **How often:** 9 negative rows, 6 positive rows. The positives describe the same need from the other side.
- **Examples:** Reports do not tie to each other (V058). Must go to many places to pull a report (V017). An operator values seeing yesterday's activity with action items each morning (V028).
- **Confidence:** High on the need for a single trusted daily view. Medium on multi-store specifics, since few rows mention store counts.

### Insight 6. Lottery is tracked by hand and theft is found late

- **What people say:** Scratch tickets are logged on spreadsheets and paper several times a day. Missing packs surface only at audit. Without pack, game and ticket numbers the state cannot help. The lottery module in back-office software is called confusing.
- **How often:** 5 lottery rows (all negative, 3 severity 3) plus 1 related shrink row (V101).
- **Examples:** Manual tracking cost hours of clerk time per site per day (V097). Audit found whole packs missing (V098). Lottery module is confusing and cannot be edited like a normal item (V016).
- **Confidence:** Medium. Strong signal but 5 of 6 rows come from one trade article that features a lottery software vendor.

### Insight 7. Price book upkeep is fiddly

- **What people say:** Lots of small frictions: multiple UPCs per item, bulk edits and deletes, promotions across mixed items, shelf tags for selected items, slow sync to the register. Positive reviews say easy price changes are the main reason they like their tool.
- **How often:** 8 negative rows (mostly severity 1) and 3 positive rows.
- **Examples:** Price book sync took about an hour per change (V025). Mapping changes do not save and bulk edits are hard (V049). An operator credits easier price book management for keeping up with margins (V065).
- **Confidence:** Medium. Frequent but mostly low severity. It reads as daily irritation, not a crisis.

### Insight 8. Tobacco scan data is valuable and fragile

- **What people say:** Owners depend on manufacturer scan data rebates and discounts. Setup is hard, submission is not always automatic, and when discounts fail at the register the POS vendor and manufacturer blame each other.
- **How often:** 5 negative rows, 2 positive rows.
- **Examples:** Tobacco discounts failed at the register and support and the manufacturer pointed at each other (V132). No automatic scan data submission (V087). Buydowns miscalculate on store transfers (V059).
- **Confidence:** Medium. Small count, but it shows up across four products and positive rows confirm the value.

### Insight 9. Shift cash and theft controls depend on manual watching

- **What people say:** Operators want to see voids, no-sales and over/short by shift without sitting on cameras. Deposits not matching register totals is alarming. Monitoring is described as time-consuming.
- **How often:** 14 rows across shrink_theft and cash_shift_recon. 6 negative, 5 positive, 3 neutral.
- **Examples:** Bank deposits did not match register totals and money was missing (V122). Instant alerts on voids and no-sales are valued (V086). An owner believes theft tracking from day one would have saved him a very large sum (V036).
- **Confidence:** Medium. Positives and trade press agree, but direct owner complaints are few.

### Insight 10. Integrations break quietly (POS sync, accounting)

- **What people say:** Sales data fails to sync between POS and back office. Accounting export is unusable. Cloud-only tools go dark with the internet.
- **How often:** 4 negative integration rows (3 severity 3) plus 2 cloud-outage rows (V021, V044).
- **Examples:** QuickBooks export abandoned after paying an accountant to troubleshoot (V031). POS to back office sync failures (V048, V138).
- **Confidence:** Low to medium. Few rows.

### Insight 11. Invoices, vendor price changes and ordering: weak evidence here

- **What people say:** One strong story of an outsourced invoice-entry service making things worse (V011). One sponsored trade article describing manual invoice keying (V105). Two positives about easier invoice entry (V038, V094). One complaint about slow handheld ordering (V074).
- **How often:** 7 rows in total across invoices_price_drift and ordering_stockouts.
- **Confidence:** Low. This scan does not prove or disprove invoice price drift as a pain. The channels where owners talk about it (Reddit, forums, interviews) were not reachable. Treat it as an open question for direct interviews.

### Insight 12. AI is barely mentioned

- **What people say:** One COO is not comfortable with an AI prompt in her back office because she is "old school" (V026).
- **How often:** 1 row.
- **Confidence:** Very low. The only takeaway is that AI is not something this audience is asking for by name in reviews.

## 3. Pain-point severity x frequency matrix

Score = sum of severity across negative rows for that theme (frequency times average severity). Negative rows only.

| Rank | Pain point | Negative rows | Avg severity | Score | Cell |
|---|---|---|---|---|---|
| 1 | Support and onboarding failures | 23 | 2.1 | 49 | High frequency, high severity |
| 2 | Software hard to use, unreliable | 17 | 2.1 | 36 | High frequency, high severity |
| 3 | Cost, hidden fees, lock-in | 13 | 1.9 | 25 | High frequency, medium severity |
| 4 | Inventory accuracy and counting | 8 | 2.5 | 20 | Medium frequency, high severity |
| 5 | Reporting scattered or untrusted | 9 | 2.1 | 19 | Medium frequency, high severity |
| 6 | Lottery tracking and theft | 5 | 2.6 | 13 | Low frequency, high severity |
| 7 | Price book upkeep | 8 | 1.4 | 11 | Medium frequency, low severity |
| 7 | Tobacco scan data | 5 | 2.2 | 11 | Low frequency, high severity |
| 7 | Integrations and sync | 4 | 2.8 | 11 | Low frequency, high severity |
| 10 | Shrink and employee theft | 3 | 2.7 | 8 | Low frequency, high severity |
| 11 | Cash and shift reconciliation | 3 | 2.3 | 7 | Low frequency, high severity |
| 12 | Invoices and vendor price drift | 2 | 2.5 | 5 | Low frequency, high severity |
| 13 | Ordering and stockouts | 1 | 2.0 | 2 | Low frequency, medium severity |
| n/a | Fuel, AI | 0 | n/a | 0 | No negative evidence collected |

Grid view:

| | Low severity (avg under 1.8) | Medium to high severity (avg 1.8 and up) |
|---|---|---|
| **High frequency (13+ negative rows)** | none | Support and onboarding, Software usability, Cost and fees |
| **Medium frequency (8 to 12)** | Price book upkeep | Inventory accuracy, Reporting |
| **Low frequency (under 8)** | none | Lottery, Tobacco scan data, Integrations, Shrink, Cash recon, Invoices, Ordering |

How to read it: the top three rows are about the vendor relationship and the software itself, because the evidence is software reviews. The operational pains (inventory, lottery, scan data, cash) show up less often here but are severe when they do.

## 4. Limits of this evidence

- **Reddit was fully blocked.** Web search, page fetch and the browser all refused reddit.com. No workaround was used. This removes the most candid owner and cashier voices.
- **G2, Software Advice and GetApp returned 403.** Capterra also started refusing page loads partway through, so several products (KORONA, AccuPOS, others) were not covered. Convenience Store News returned 403 too.
- **92% of rows are software reviews.** Reviews are about a product, so they over-represent support, usability and cost, and under-represent pains nobody has software for yet, such as invoice price drift, stockouts and fuel pricing. Low counts for those themes mean "not visible in this channel", not "not a problem".
- **Concentration.** 57 rows (40%) come from one product's Capterra page and 33 (23%) from one POS vendor's Trustpilot page. Patterns may partly reflect those two vendors.
- **Self-selected and skewed to complainers.** The Trustpilot sample deliberately included 1 to 3 star pages. Many 5-star reviews were short praise with no content and were not turned into rows.
- **Some positive reviews may be vendor-prompted.** Several named individual support reps in a similar style and date cluster.
- **Roles are inferred** from job titles or wording. "Owner" versus "multi-store operator" is often a guess. No cashier voices at all.
- **Store size is mostly unknown.** At least two rows come from large chains (for example V072, a 2,700-store user), which is outside the 1 to 10 store target.
- **Dates range from 2014 to 2026.** Older complaints may describe software that has since changed.
- **Trade press rows are second-hand.** They are quotes from operators, consultants and officials chosen by a journalist, and two of the three articles feature or are sponsored by a vendor.
- **Severity is my own 1 to 3 judgment** from the wording, not a measured cost.
- **Not a sample of the market.** Counts here cannot be turned into "X% of owners". Use this to pick interview topics, not to size anything.
