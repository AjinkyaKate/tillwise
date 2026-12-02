# Discovery summary

## Executive summary

- **Who:** owner-operators and small chains with 1 to 10 US convenience stores. They are 63% of the country's 151,975 stores. The new AI-first products mostly serve restaurants and grocers, and the ones that reach convenience stores require switching registers.
- **Problem:** small, daily, invisible margin losses. Vendor costs rise on invoices and shelf prices follow late or never. Orders are placed from memory. Invoices are paid without checking.
- **Insight:** three of the four biggest problems need arithmetic done every day, not a smarter model. AI earns its place in two spots: reading messy invoices and answering questions in plain words.
- **Bet:** an action-first back office. A short daily list ranked by dollars, each item one approval away from fixed, plus an assistant that answers from data and asks before it changes anything.
- **Confidence:** medium on the market and the competitor gap, **low on whether owners feel the price-drift pain**, because no interviews have been run and public reviews barely mention it (2 negative rows out of 192). That is the first thing to validate.

## What was done

| Area | Output | Gate | Status |
|---|---|---|---|
| Domain and market | [Domain primer](../market/domain-primer.md), [market overview](../market/market-overview.md) | Sources on every key claim | Met |
| Competitors | 27 modern AI-first profiles (Toast, YC, Dubai and Gulf) and a [comparison matrix](../competitors/comparison-matrix.md) | At least 10 | Met |
| Voice of customer | [282 tagged data points](../users/voc-data.csv) (132 on legacy tools, 126 on modern players, 24 general), [insights](../users/voc-insights.md) | At least 150 | Met on count. **Skewed:** 84% reviews, 95 of the 126 modern rows are about Toast, Reddit and several review sites blocked |
| Interviews | [Personas](../users/personas.md), [guide and survey](../users/interview-guide.md), [recruitment plan](../users/recruitment-plan.md) | At least 5 | **0 done. Flagged incomplete.** |
| Data | [Synthetic dataset and findings](../data/README.md) | Metrics with baselines | Met |
| AI assessment | [AI opportunities](ai-opportunities.md) | Eval approach per feature | Met |
| Synthesis | [JTBD, pain points, opportunity tree](jtbd-and-pain-points.md) | Reviewed by owner | Awaiting review |

## What we learned

| # | Finding | Evidence | Confidence |
|---|---|---|---|
| 1 | The market is large and fragmented: 95,672 stores belong to companies with 10 or fewer | NACS/NIQ store count, January 2026 | High |
| 2 | Margin lives inside the store, not at the pump. Fuel is 65% of sales and 39% of gross profit | NACS 2025 industry data | High |
| 3 | Category mix is shifting under operators: cigarettes sell at about 15% margin and volumes are falling, foodservice is 28.5% of in-store sales and 38.9% of in-store profit | NACS, manufacturer reports | Medium (some figures older) |
| 4 | Operators are short of people. Cashier turnover is above 100% a year | NACS | High |
| 5 | Small operators name inventory as their top pain and most are raising tech spend and trying AI | Toast 2026 survey of 340 small operators | Medium (vendor survey) |
| 6 | What operators complain about in public is the vendor, for old and new tools alike: support and onboarding (52 negative rows), cost, fees and contracts (42), usability and fit (25). For modern players, fees and contracts rank first | VoC dataset, 282 rows | Medium (skewed sample) |
| 6b | No operator review mentions an AI feature. Surveys show operators are cautious about AI and want a person kept in the loop | VoC dataset, 15 AI rows, two surveys | Medium on the mood, low on specifics |
| 7 | AI-first players are shipping assistants and agents fast, mostly for restaurants and grocers. Toast entered c-stores with fuel in September 2026. Most need their own register | Competitor profiles | Medium |
| 8 | Nobody leads with the loop from invoice cost to shelf price for independents. Supy checks invoices against orders for restaurants, Toast's invoice scanning is in beta, Vori's reconciliation is a stated goal | Competitor profiles | Medium |
| 9 | The target problems are measurable with data a store already has, using simple formulas | Synthetic data analysis | High for measurability. Not evidence of real-world size |
| 10 | A weekday-average forecast is a fair baseline (32% error against 39.5% for last week's value) | Synthetic data analysis | Medium |

## Target segment and problem for the MVP

**Segment:** operators with 2 to 10 stores, because the pain multiplies with stores, the buyer is not behind the counter, and one sale covers several stores. Single-store owners use the same product. Chains above 10 stores are out of scope.

**Problem statement:** *Operators of 2 to 10 convenience stores lose margin every week to cost increases that never reach the shelf, stockouts on their best sellers and invoices paid without checking, because finding these takes hours they do not have and their software reports instead of acting.*

## Value proposition and positioning

**Value proposition:** Tillwise finds the money your stores are losing this week and prepares the fix. You approve it.

**Positioning statement:** For independent convenience store operators with 1 to 10 stores who lose margin to late price changes, stockouts and unchecked invoices, Tillwise is an action-first back office that turns store data into a short daily list of fixes ranked by dollars. Unlike platforms that make you switch registers and assistants that only report, it works beside the register you already have, shows its reasoning, has a public price, and never changes anything without your approval.

**Non-goals:** replacing the register, fuel pricing, lottery and scan-data compliance, accounting, chains above 10 stores.

## North-star metric

**Margin protected per store per week:** dollars from approved price fixes, approved credit requests and avoided stockouts.

It counts only approved actions, so it measures value delivered, not alerts shown.

| Input metric | Baseline (synthetic) | Target |
|---|---|---|
| Price update lag after a cost increase | 55 days | Under 2 days |
| Stockout rate | 3.2% | Under 2% |
| Invoice lines checked | 0% | 100% |
| Share of suggested actions approved | Unknown | Over 60% |
| Weekly active approvers per account | Unknown | At least 1 per store |
| Assistant answers fully traced to data | 100% in evals | 100% |

## Risks and open questions

| # | Risk or question | Why it matters | How to resolve |
|---|---|---|---|
| 1 | Owners may not feel price drift as a pain | The lead feature rests on it | 5 interviews, question 3 to 5 in the guide. Kill or demote if 4 of 5 say the rep handles it |
| 2 | Getting data in: register and invoice access | No data, no product | Start with spreadsheet import and invoice photos. First integration after a pilot |
| 3 | Toast or Vori extend into independent c-stores | Assistant alone is not a moat | Compete on no register switch, the approval loop and clear pricing, not on chat |
| 4 | Trust in suggestions | Unused suggestions are worth nothing | One-sentence reasons, edit before approve, track approval rate |
| 5 | Stock numbers too poor to order from | Reorder suggestions fail | Detect phantom stock (sales stop while book stock is positive) and prompt a count |
| 6 | Willingness to pay is unknown | SOM uses an assumed $150 per store per month | Survey question 10 and interviews |
| 7 | Regulated categories | Tobacco minimum price laws in some states | Never auto-price tobacco. Flag only |
| 8 | Synthetic data flatters the product | Real data is messier | Pilot with one operator before any further build |

## Recommendation

Proceed to a narrow MVP that proves the action loop on synthetic data (done, see the [roadmap](../../03-roadmap/roadmap.md)), and run the 5 interviews before building anything on the Next list.
