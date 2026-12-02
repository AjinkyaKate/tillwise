# Market overview: back-office software for US convenience stores

Desk research for Tillwise. Public sources only. Accessed 2026-12-02 unless a source date is given.

## Key takeaways

- The market is wide and fragmented: 151,975 US convenience stores, and 95,672 of them (63%) belong to companies with 10 or fewer stores (NACS/NIQ, Jan 2026).
- Sized bottom-up, back-office software is a modest market: about $274M a year TAM at an assumed $150 per store per month, with a range of $128M to $456M. The small-operator SAM is about $172M. The spend per store is an assumption anchored on public list prices, not a measured figure.
- Margin pressure is real and measurable: fuel sales fell 5.4% in 2025, card fees hit a record $21.3B, cigarette volumes fell about 8% to 10%, and cashier turnover is above 100% a year.
- Small operators say they want help: in a 2026 Toast survey, inventory management was the top-ranked pain, 75% planned to raise tech spending and 9 in 10 were experimenting with AI. A separate vendor survey found about one third unsure how to deploy AI.
- The competition that matters is new: AI-first platforms (Toast, Vori, Tote AI) are arriving with assistants and agents, mostly on their own registers. See the [competitor matrix](../competitors/comparison-matrix.md).
- Consolidation is steady, not sudden: about 2,700 stores (nearly 2% of the total) changed hands in the first nine months of 2026. Small chains are the ones exiting, which is both a churn risk and a reason for the remaining ones to tighten operations.

How to read the tables: each finding lists the claim, the evidence, the source, the source date and a confidence level. Lines marked ASSUMPTION have no direct public evidence yet and carry a validation task.

## 1. Market size

### 1.1 Inputs

| Input | Value | Evidence | Source | Source date | Confidence |
|---|---|---|---|---|---|
| Total US convenience stores | 151,975 | NACS/NIQ TDLinx count, stores open on 31 Dec 2025 | [NACS store count 2026](https://www.convenience.org/stay-current/news/2026/january/26/2026-sees-slight-decrease-c-store-count_research) | 2026-01-26 | High |
| Stores selling fuel | 122,620 (80.7%) | Same | Same | 2026-01-26 | High |
| Stores at companies with 10 or fewer stores | 95,672 (63%) | Same | Same | 2026-01-26 | High |
| Stores at companies with 500+ stores | 33,810 (22.2%) | Same | Same | 2026-01-26 | High |
| Stores at companies with 11 to 499 stores | 22,493 (14.8%) | Derived: 151,975 minus 95,672 minus 33,810 | Derived from the NACS figures | 2026-01-26 | Medium |
| Single-store operators | About 60% of stores in the 2025 count | NACS 2025 count listed 60% single-store operators and, separately, 63.0% (95,946 stores) for the 1 to 10 band. The 2026 fact sheet shows 63% under a single-store label, which matches the 10-or-fewer figure in the 2026 news article | [NACS 2025 count](https://www.convenience.org/stay-current/news/2025/january/31/1-us-convenience-store-count-152255_ops), [NACS fact sheet](https://www.convenience.org/Research/FactSheets/IndustryStoreCount) | 2025-01-31, 2026-12-01 | Medium (labels conflict) |
| Public list prices for c-store back-office software | About $29 to $249 per store per month | Four legacy back-office products list at $29 to $69, $59 to $89 plus add-ons, $109 to $149 and $199 to $249 per store. Listings on review sites conflict with each other. For comparison, among modern players Toast's register starts at $0 or $69 a month with its assistant from $60 a month, and Supy starts at $250 a month for restaurants | [listing 1](https://capterra.com/p/119847/C-Store-Office/), [listing 2](https://www.capterra.com/p/145877/CStorePro/), [listing 3](https://www.capterra.com/p/10028753/CoreVue/), [listing 4](https://www.g2.com/products/corevue/pricing), [vendor pricing page](https://modisoft.com/pricing), [competitor profiles](../competitors/comparison-matrix.md) | Accessed 2026-12-02 | Low to medium |

Note on the single-store number: if single-store operators are 60% of stores, that is about 91,185 stores (0.60 x 151,975), and the 2 to 10 store band is only about 4,487 stores (95,672 minus 91,185). That 2 to 10 figure looks small and depends on how TDLinx groups owners. Treat it as low confidence. Validation task: check the NACS/NIQ definitions or ask NACS Research how "single-store operator" is counted.

### 1.2 Method and arithmetic

Bottom-up: number of stores x annual back-office software spend per store.

**Step 1. Spend per store (ASSUMPTION).**
Base case $150 per store per month, which is $1,800 a year. Low case $70 a month ($840 a year). High case $250 a month ($3,000 a year). These bands come from the public list prices in the table above. They cover back-office software only, not POS hardware, payment processing or scan data provider fees.
Validation task: ask 10 operators what they pay per store per month for back-office software today, and what else is bundled.

**Step 2. TAM: every US convenience store.**

| Case | Stores | Spend per store per year | TAM |
|---|---|---|---|
| Low | 151,975 | $840 | $127,659,000 |
| Base | 151,975 | $1,800 | $273,555,000 |
| High | 151,975 | $3,000 | $455,925,000 |

Caveat: large chains pay enterprise prices and often build in-house, so real spend at the top end is higher per store than this flat rate. The TAM here is deliberately conservative and store-based.

**Step 3. SAM: stores at companies with 10 or fewer stores.**
These are the operators Tillwise is built for (independents and small chains).

| Case | Stores | Spend per store per year | SAM |
|---|---|---|---|
| Low | 95,672 | $840 | $80,364,480 |
| Base | 95,672 | $1,800 | $172,209,600 |
| High | 95,672 | $3,000 | $287,016,000 |

ASSUMPTION: all 95,672 stores are reachable. In practice SAM shrinks by POS compatibility (Tillwise must read data from the store's POS) and by operators who will not buy software at all. Validation task: estimate what share of small operators run a POS that exports item-level data (NAXML or API), starting with the two most common fuel-brand registers.

**Step 4. SOM: what a new entrant could win in about 3 years.**

- ASSUMPTION: 1% of SAM stores in 3 years. 95,672 x 1% = 957 stores. 957 x $1,800 = $1,722,600 annual recurring revenue.
- Beachhead alternative: start in Texas, the largest state with 16,504 stores. ASSUMPTION: Texas has the same 63% small-operator share as the nation. 16,504 x 63% = about 10,398 stores. ASSUMPTION: win 3% of them. 10,398 x 3% = about 312 stores. 312 x $1,800 = $561,600 annual recurring revenue.
- Validation task: test the 1% and 3% figures against the public customer counts of existing small-operator back-office vendors, and against a realistic sales capacity (stores signed per month).

**Summary (base case)**

| Level | Stores | Annual value |
|---|---|---|
| TAM | 151,975 | $273.6M |
| SAM | 95,672 | $172.2M |
| SOM (1% of SAM) | 957 | $1.7M |

Sense check: $1,800 a year is about 0.08% of the average store's inside sales ($341.2B divided by 151,975 stores is about $2.25M per store per year). That average is pulled up by big chains, so the share is higher for a small independent. Confidence: low. It still suggests price is not the main barrier. Trust, setup effort and POS integration are more likely to be.

## 2. Trends

| Trend | Claim | Evidence | Source | Source date | Confidence |
|---|---|---|---|---|---|
| AI in retail operations | Small retailers are trying AI and plan to spend more on tech | 9 in 10 of 340 operators (c-store, grocery, bottle shop, under 16 stores) are experimenting with AI. 88% trust AI with business needs. 75% plan to raise tech spending (64% the year before) | [Toast Voice of the Retail Industry 2026](https://pos.toasttab.com/news/voice-of-the-retail-industry-survey-2026) | 2026-09-09 | Medium (vendor survey, mixed sample, about plus or minus 5 points) |
| AI in retail operations | Buyers want AI but many do not know how to use it | 72% say AI capability matters when evaluating new technology. About one third are unsure how to deploy AI effectively. Sample size not stated | [Vendor survey, AI in convenience](https://pditechnologies.com/news/ai-operational-efficiency-convenience-2026/) | 2025-12-08 | Medium (vendor survey) |
| Modern entrants | AI-first platforms are moving into convenience and small retail, most with their own register | Toast launched a fuel and c-store product in September 2026. Vori raised a $22M Series B in May 2026 for independent grocers. Tote AI launched its HQ Genie assistant for convenience chains in September 2026 | [Competitor profiles](../competitors/comparison-matrix.md) | 2026 | Medium (trade press and company announcements) |
| AI in retail operations | Operators want simpler operations | 31% name simplifying operations as a top 3 goal, up 12 points. Inventory management is the top-ranked pain (21% in top 3, up 6 points) | Toast survey above | 2026-09-09 | Medium |
| AI, shopper side | Shoppers already meet AI in stores but want a human available | 80% of 1,000 US adults say they have encountered AI in a c-store, mostly self-checkout. Half say a store is too automated if no employee is reachable | [NACS on PAR Technology report](https://convenience.org/stay-current/news/2026/october/5/par-consumers-value-fast-ai-checkout) | 2026-10-05 | Medium |
| Consolidation | Deal activity picked up in 2026 after a quiet 2025 | About 2,700 stores changed hands through September 2026, nearly 2% of all stores (Corner Capital estimate). 2025's standout was Sunoco buying Parkland for $9.1B | [C-Store Dive, Q3 M&A](https://www.cstoredive.com/news/3-big-numbers-c-store-ma-sees-q3-uptick/874536/), [CSP, M&A rebounds in 2026](https://www.cspdailynews.com/mergers-acquisitions/c-store-ma-activity-rebounds-2026-after-quiet-2025) | 2026-10 to 2026-11 | Medium (search extracts, articles not opened) |
| Consolidation | Store count is flat to slightly down, but the small-operator share is stable | 151,975 stores, down 0.2%. The 10-or-fewer band was 63% in both the 2025 and 2026 counts | [NACS store count 2026](https://www.convenience.org/stay-current/news/2026/january/26/2026-sees-slight-decrease-c-store-count_research) | 2026-01-26 | High |
| Labor | Cashier turnover is above 100% a year | Over 108% of full-time sales associates leave annually. Over 27% leave within 30 days | [NACS, retention metrics](https://www.convenience.org/stay-current/news/2026/january/30/3-key-metrics-for-c-store-employee-retention_nacs) | 2026-01-30 | High |
| Labor | Wages keep rising | Average hourly wage $15.04 in 2025. Top-decile companies spend $23.10 per labor hour on wages and benefits versus $18.22 for the bottom decile | [NACS April 2026 release](https://www.convenience.org/stay-current/news/2026/april/15/u-s-convenience-in-store-sales-top-$340-billion), NACS HR articles (search extract) | 2026-04-15, 2025-08 | Medium to high |
| Margin pressure: fuel | Fuel dollars are falling while cents-per-gallon margins hold | Fuel sales down 5.4% to $476.3B in 2025. Average price fell from $3.30 to $3.11. Gallons up 0.5%. OPIS 2025 average margin about 39.7 cents (search extract) | NACS April 2026 release, [OPIS report](https://www.opis.com/wp-content/uploads/2026/03/OE_010526.pdf) | 2026-04-15, 2026-01 | High for sales, medium for margin |
| Margin pressure: card fees | Card fees are at a record | $21.3B in 2025. Divided by 151,975 stores that is about $140,000 per store per year (derived average) | NACS April 2026 release | 2026-04-15 | High for the total, low for the per-store average |
| Margin pressure: tobacco | Cigarette volume is in steady decline | Altria domestic cigarette shipments down 10% in 2025, industry estimated down 8%. Nicotine pouches growing (on! up 11%) | [CSP, Altria Q4](https://www.cspdailynews.com/tobacco/altrias-fourth-quarter-revenues-dip-21) | 2026-01 | Medium (search extract) |
| Margin pressure: costs | Operating costs keep rising, though more slowly | Direct store operating expenses up 4.2% in 2025, the smallest rise since the pandemic. Transactions per store down 2.7% | NACS April 2026 release | 2026-04-15 | High |
| Foodservice growth | Foodservice is the main profit driver inside the store | 28.5% of in-store sales (11.9% in 2005) and 38.9% of in-store gross profit dollars. Prepared food is 73.9% of foodservice sales | NACS April 2026 release | 2026-04-15 | High |
| Payments and loyalty | Tobacco manufacturers now tie payments to loyalty and age verification | Altria's Digital Trade Program has Tiers 1 to 4. Tier 2 and above need a loyalty program and age verification | [Scan-data provider, Altria DTP overview](https://help.skupos.com/en/articles/9465516-altria-s-digital-trade-program-dtp-overview), [Vendor update, 2026](https://goftx.com/news/altria-scan-data-update-2026/) | Accessed 2026-12-02 | Medium (vendor help pages) |
| EV | Charging is growing but is not yet a threat to small operators' fuel volume | 77,086 public charging sites on 1 Feb 2026, up 12%, about half the number of fueling sites. Fuel-selling stores rose to an eight-year high. Fuel demand expected to decline slowly (Morningstar DBRS) | [NACS Magazine, March 2026](https://nacsmagazine.com/issues/march-2026/public-charging-stations-are-now-half-of-fueling-stations), [CSP](https://www.cspdailynews.com/fuels/foodservice-acquisitions-set-drive-c-store-growth-2026) | 2026-03 | Medium |

What this means for Tillwise, in plain terms:

- The pitch is margin protection and time saved, not growth. Operators are squeezed on fuel, tobacco, card fees and labor at the same time.
- High cashier turnover means the product cannot depend on trained staff. It has to work for a manager or owner with ten spare minutes.
- Foodservice and scan data are where new money is. Both need clean item-level data, which is the same foundation the price book needs.
- AI interest is high but confidence is low. A narrow, visible job (for example reading an invoice and flagging cost changes) is an easier first sale than a general "AI assistant".

## 3. Segments

Store counts by segment come from section 1. Needs, buying behaviour and willingness to pay are mostly ASSUMPTIONS built from public pricing and the trends above. One validation task covers all three: run 5 interviews per segment and replace each assumption with what was heard.

| | Single-store | 2 to 10 stores | 10+ store chains |
|---|---|---|---|
| Size | About 60% of stores, roughly 91,000 (medium confidence, see 1.1) | Remainder of the 95,672-store band, roughly 4,500 on the 60% reading (low confidence) | 56,303 stores: 22,493 at 11 to 499 store companies, 33,810 at 500+ |
| Who decides | Owner, alone | Owner, sometimes with an operations manager or family member | Committee: operations, IT, finance, category managers |
| Top needs (ASSUMPTION) | Stop cash and inventory loss, cut paperwork hours, keep scan data money coming, simple daily numbers on a phone | One price book across stores, daily view of every store, exception alerts, consolidated invoices and accounting | Integration with enterprise systems, fuel pricing, category management, labor scheduling, audit trails |
| Current tools (ASSUMPTION) | POS reports, paper, spreadsheets, a bookkeeper, sometimes a low-cost back office | A back office product in some or all stores, plus spreadsheets to bridge gaps | Enterprise suites, in-house data teams |
| Buying behaviour (ASSUMPTION) | Buys from someone trusted: POS dealer, jobber, wholesaler rep, another owner, community network. Wants month to month, no long contract, help with setup | Will take a demo and trial one store first. Cares about rollout effort and support hours | Formal procurement, long sales cycles, pilots, security reviews |
| Willingness to pay | Public list prices at this end run about $29 to $89 a month | Public list prices about $109 to $249 per store per month | Enterprise pricing is not public |
| Evidence for price band | Review-site and vendor pricing pages for two lower-priced legacy products | Review-site listings for two higher-priced legacy products | None found. ASSUMPTION |
| Fit for Tillwise | Large volume, low price, high support cost. Good for learning and word of mouth | Best fit. Feels the multi-store pain, has budget, still decides fast | Poor fit for a new entrant. Use as a later expansion |

| Claim | Evidence | Source | Source date | Confidence |
|---|---|---|---|---|
| Small operators can and do get low-cost back office tools today | Public list prices from $29 to $249 per store per month across five products | Review site links in section 1.1 | Accessed 2026-12-02 | Low to medium (listings conflict) |
| Small chains are the ones leaving the industry | CSP reports 10 deals in 2026 that led to small chains exiting | [CSP, M&A rebounds in 2026](https://www.cspdailynews.com/mergers-acquisitions/c-store-ma-activity-rebounds-2026-after-quiet-2025) | 2026 | Low (headline seen in search extract only) |
| Small retailers intend to spend more on technology | 75% plan to increase tech spending in the next year | Toast survey | 2026-09-09 | Medium |

ASSUMPTION: the 2 to 10 store segment is the best beachhead even though it is the smallest by store count. Validation task: confirm the segment size with a second source (state license data or a TDLinx definition check) before committing, because the public numbers disagree.

## 4. Regulation and risk

| Area | Claim | Evidence | Source | Source date | Confidence |
|---|---|---|---|---|---|
| PCI DSS | Version 4.x is fully in force | 51 of the 64 new requirements were future-dated and became effective on 31 March 2025. Version 4.0.1 clarified wording without changing requirements or dates | [PCI SSC blog](https://blog.pcisecuritystandards.org/now-is-the-time-for-organizations-to-adopt-the-future-dated-requirements-of-pci-dss-v4-x), [PCI SSC, v4.0.1 published](https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1) | 2024 to 2025 | High |
| PCI DSS, product impact | A back office tool can stay out of PCI scope if it never touches card numbers | ASSUMPTION. Design choice: read sales and tender totals only, never card data. Validation task: confirm scope with a PCI QSA or the processor before the first pilot | Not sourced | n/a | Low |
| Fuel and EMV | Fraud at non-chip fuel dispensers is the retailer's liability | Liability shift for automated fuel dispensers took effect 17 April 2021 after a six-month delay. Under half of fuel merchants (48%) were compliant on that date (ACI Worldwide) | [NACS, deadline moved](https://www.convenience.org/Media/Daily/2020/May/4/1-EMV-Deadline-Moved-to-April-2021_GR), [CSNews, liability shift begins](https://www.csnews.com/outdoor-emv-liability-shift-begins-add-c-stores) | 2020-05-04, 2021-04 | High for the date, medium for the 48% |
| Tobacco and age verification | Federal minimum age is 21 and photo ID is required for anyone under 30 | FDA final rule effective 30 Sep 2024. Vending machine sales limited to 21+ venues | [FDA press release](https://www.fda.gov/news-events/press-announcements/fda-issues-final-rule-increasing-minimum-age-certain-restrictions-tobacco-sales) | 2024-08 | High |
| Tobacco enforcement | Repeat violations lead to fines and can stop tobacco sales | Civil money penalties. A no-tobacco-sale order is possible after 5 or more repeated violations in 36 months | [FDA retailer summary](https://www.fda.gov/tobacco-products/retail/summary-federal-rules-tobacco-retailers) | Accessed 2026-12-02 | Medium (search extract) |
| Tobacco scan data | Program rules are set privately by manufacturers and change | Altria tiers changed in 2026. No manufacturer publishes a rate card. Mis-coded promotions cause rejected payments | [vendor update](https://goftx.com/news/altria-scan-data-update-2026/), [vendor blog](https://koronapos.com/blog/tobacco-scan-data-programs/) | 2026 | Medium |
| Lottery | Rules and commissions are set state by state | Commission examples from 5% to 8% of sales across Virginia, Maryland, Minnesota, North Carolina, West Virginia and Oregon | State rules, see domain-primer.md section 1.3 | 2020 to 2021 | Medium |
| State privacy laws | About 20 states have comprehensive consumer privacy laws in effect and more are enacted | 20 in effect as of August 2026 per several trackers. 24 enacted per MultiState (Oct 2026). Indiana, Kentucky and Rhode Island took effect 1 Jan 2026 | [MultiState](https://www.multistate.us/insider/2026/10/28/twenty-four-states-now-have-comprehensive-consumer-privacy-laws), [IAPP](https://iapp.org/news/a/new-year-new-rules-us-state-privacy-requirements-coming-online-as-2026-begins) | 2026-10-28, 2026-01 | Medium (counts differ by tracker) |
| State privacy laws, product impact | Most small operators fall below the thresholds, but loyalty and ID-scan data are still sensitive | Laws generally trigger on consumer counts, revenue or share of revenue from selling data. Exact thresholds per state not checked today | Trackers above | 2026 | Medium |
| State tax rules | Sales tax, tobacco tax, fuel excise and bottle deposits differ by state and locality | Fuel taxes alone range from 33 to 88 cents a gallon in state and local taxes, plus 18.4 cents federal | [NACS, who makes money selling gas](https://www.convenience.org/stay-current/conveniencecorner/who-makes-money-selling-gas) | 2025-02-04 | High for fuel, low for the rest |
| Tax, product impact | Tillwise should not present itself as a tax filing tool at launch | ASSUMPTION. Tax flags in the price book are an error source, but filing is the accountant's job. Validation task: ask 3 c-store CPAs which reports they need from the back office | Not sourced | n/a | Low |

### Product and business risks

| Risk | Why it matters | Mitigation idea | Confidence |
|---|---|---|---|
| POS integration | Fuel POS systems are closed and tied to pumps and brands. Without sales data there is no product | Start with the register brands that export NAXML or have an API. The largest register vendor claims about 40% of US c-stores, so its controller is the obvious first target | Medium |
| AI errors on money | A wrong cost, retail or tax flag pushed to the POS costs real money | Approve-first design: AI suggests, a person confirms. Toast's survey also reports retailers want humans involved in AI output | Medium |
| Crowded low end | Several back office products already sell at $29 to $149 a month | Compete on time saved and setup effort, not price | Medium |
| Consolidation churn | Small chains get acquired, and the buyer brings its own systems | Short contracts cut both ways. Track churn reason from day one | Medium |
| Data sensitivity | Sales, cost, loyalty and ID-scan data are commercially and personally sensitive | Collect the minimum. Keep card data and ID images out of scope | Medium |
| Scan data dependence | Manufacturer rules change without notice and tobacco is declining | Treat scan data as a hook, not the core value | Medium |

## 5. What could not be verified

- Actual software spend per store. Only list prices on review sites were found, and they conflict with each other. No price found for enterprise products.
- Whether single-store operators are 60% or 63% of stores, and so the true size of the 2 to 10 store segment. NACS's own labels differ between the 2025 count, the 2026 article and the fact sheet.
- Independent POS market share. Only one vendor's own claim (55,000+ sites, about 40% of US c-stores) was found.
- Share of c-stores offering EV charging, and any c-store-specific figure for AI adoption in the back office.
- The M&A figures (2,700 stores, 10 small-chain exits) and the OPIS 39.7 cent margin were seen in search extracts only. The underlying pages were not opened.
- Exact state privacy law thresholds and the current in-effect count as of December 2026.
- No existing public estimate of the US c-store back-office software market was found to cross-check the bottom-up TAM.
