# Competitor comparison matrix

Research date: 2026-12-02. Public sources only. Each player has its own file in this folder with links and a confidence rating.

**Scope.** The comparison set is modern, AI-first companies: Toast, Y Combinator startups, Dubai and Gulf startups, and a few other funded players of the same kind. Legacy c-store back-office and register vendors are deliberately not profiled. They still appear in the [market docs](../market/domain-primer.md) as part of the stack a store already owns, and in the [voice-of-customer data](../users/voc-insights.md) because that is the software the reviews are about.

"Unknown" means no public source was found, not that the feature is absent. (A) marks an assumption.

## 1. Closest to Tillwise: small retail and convenience

| Player | Origin | Segment | Needs its own register? | What the AI does | Does the AI act? | Public price |
|---|---|---|---|---|---|---|
| [Toast](toast.md) | Boston, public | Restaurants, now retail, grocery and c-stores with fuel | Yes | Toast IQ assistant answers from store data and edits the catalog. AI invoice scanning in beta. Marketing and scheduling agents | Yes for some. Approval stated for the marketing agent only | Partly. POS from $0 or $69/mo, IQ from $60/mo. Retail and Fuel not public |
| [Vori](vori.md) | San Francisco, YC W20 | Independent grocers | Yes | Agents draft purchase orders and change prices. Automatic invoice reconciliation is a stated goal | Yes. Public message is automation | No |
| [SwiftSku](swiftsku.md) | New York, YC W21 | Independent convenience stores | No, layers on top | None stated. Analytics and anomaly alerts | n/a | Third-party listings only, unverified |
| [Tote AI](tote-ai.md) | Venture-backed, see profile | Mid-size and large convenience chains | Yes | HQ Genie answers questions on store data and runs scheduled checks | Yes, with approval for changes | No |
| [Attain](attain.md) | San Francisco, YC W22 | Convenience stores | No | None stated. Multi-supplier ordering app | n/a | Free for stores |
| [Kirana AI](kirana-ai.md) | New York, YC Spring 2025, acquired | Independent grocers | No (cameras) | Theft, safety and out-of-stock detection from cameras | No. Alerts | No |
| [Bodega AI](bodega-ai.md) | Dallas | Single-store independents (convenience, liquor, smoke shops), sold through payment companies | Yes | Restock and pricing insights, per press releases | Unknown | Unknown |
| [Rewaa](rewaa.md) | Saudi Arabia | Retail SMEs: POS, inventory, accounting | Yes | Planned. A 2025 funding round is earmarked for AI | n/a | No. 14-day trial |
| [Dukkantek](dukkantek.md) | Dubai | Baqalas and small shops | Yes | None found. No news since 2022 | n/a | No |

## 2. Same problem, different customer: restaurants

| Player | Origin | Needs its own register? | What the AI does | Does the AI act? | Public price |
|---|---|---|---|---|---|
| [Supy](supy.md) | Dubai | No, back of house | Reads invoices and flags price and quantity mismatches against purchase orders. "Ask Bruce" assistant. Predictive ordering in beta | No. The assistant is read-only | Yes, from $250/mo |
| [Marble](marble.md) | New York, YC S26 | Unknown | Vision and voice inventory counts, forecasts, ordering and invoice reconciliation agents | Unknown | No |
| [Nory](nory.md) | Ireland | Unknown | Forecasting, scheduling and ordering assistants | Unknown | No |
| [Foodics](foodics.md) | Riyadh | Yes | Plain-language analytics agent, AI credit scoring | No. Analytics | Yes, $684 to $1,500 a year (Qatar page) |
| [TabSense](tabsense.md) | Riyadh | Yes | Fraud detection agent, cross-sell agents, reports and inventory over WhatsApp | Unknown | No. Some agents free in 2026 |
| [Avocado](avocado.md) | San Francisco, YC W21 | Yes | Voice or text agent in the POS that edits menus and prices | Yes | No |
| [Kaso](kaso.md) | UAE, YC W22 | No | AI-branded procurement and group buying. Little public detail | Unknown | No |
| [Grubtech](grubtech.md) | Dubai | No | Unknown | Unknown | No |
| [Watermelon Ecosystem](watermelon-ecosystem.md) | Dubai | No | Unknown | Unknown | No |

## 3. Adjacent: forecasting, supplier side, finance

| Player | Origin | Segment | What the AI does |
|---|---|---|---|
| [Guac](guac.md) | New York, YC S23 | Grocery chains | Order quantity forecasts per item and store |
| [Afresh](afresh.md) | USA | Grocery chains | Full-store ordering and inventory forecasts |
| [Metreecs](metreecs.md) | Paris, YC F24 | Mid-size retailers | Demand forecasts for buying and reordering |
| [Retailhub](retailhub.md) | Dubai | Grocery | Shelf photos to real-time stock data |
| [Burnt](burnt.md) | San Francisco, YC S25 | Food distributors | Reads orders from email, calls and WhatsApp into the ERP |
| [Stockline](stockline.md) | San Francisco and Paris, YC S25 | Food wholesalers | Order-entry agents in an AI-native ERP |
| [Choco](choco.md) | Berlin | Distributors and restaurant buyers | Order intake agents across email, WhatsApp, voicemail |
| [Ottimate](ottimate.md) | See profile | Accounts payable | Invoice capture and coding. Stops at the books, not the price book |
| [Qashio](qashio.md) | Dubai | Spend management | Matches receipts to transactions, also over WhatsApp |

## 4. The real default

[Spreadsheets, paper and a bookkeeper](spreadsheets-and-manual.md). For many 1 to 10 store operators this is the competitor to beat on day one.

## Positioning map

```mermaid
quadrantChart
  title Who it serves and what the AI is allowed to do
  x-axis Restaurants and chains --> Small retail and convenience
  y-axis AI reports --> AI acts
  quadrant-1 Acts, for small retail
  quadrant-2 Acts, for restaurants and chains
  quadrant-3 Reports, for restaurants and chains
  quadrant-4 Reports, for small retail
  Toast: [0.45, 0.7]
  Vori: [0.7, 0.85]
  Tote AI: [0.35, 0.65]
  Avocado: [0.15, 0.75]
  Supy: [0.15, 0.3]
  Foodics: [0.2, 0.25]
  SwiftSku: [0.9, 0.15]
  Kirana AI: [0.75, 0.2]
  Tillwise: [0.9, 0.6]
```

Placement is a judgment from public material, not a measurement. Tillwise sits high on "acts" only because every action passes through an approval step.

## Table stakes in this set

- A plain-language assistant over the business's own data.
- Invoice capture by photo or PDF.
- Demand-based order suggestions.
- A mobile-first experience, and for several players WhatsApp as a channel.

## Differentiators seen

| Differentiator | Who |
|---|---|
| Agents that change prices and place orders | Vori, Avocado, Toast (catalog edits) |
| Named, single-purpose agents with a money figure | TabSense (fraud, cross-sell) |
| Invoice lines checked against purchase orders | Supy (restaurants) |
| Layer on the existing register, no hardware change | SwiftSku, Guac, Burnt, Supy |
| WhatsApp as the working surface | TabSense, Qashio, Burnt, Choco, SwiftSku (support) |
| Public pricing | Supy, Foodics, Toast (partly) |
| Camera and vision inputs | Kirana AI, Retailhub, Marble |

## Gaps and white space

1. **Convenience stores are underserved by AI-first products.** Most funded players target restaurants or grocers. In convenience, SwiftSku states no AI, Attain is ordering only, Tote AI serves chains, and Toast arrived in September 2026 and requires switching registers.
2. **Cost increase to shelf price is nobody's headline.** Supy checks invoices against orders for restaurants. Toast's invoice scanning is in beta. Vori's reconciliation is a goal. None of them frames the loop as "your vendor raised the cost, here is the weekly loss, here is the new price".
3. **Approval as the main promise.** Assistants in this set are either read-only (Supy, Foodics) or sold on automation (Vori). Tote AI requires approval for changes but sells to chains. "It prepares, you approve" is open positioning for small operators.
4. **No register switch.** Toast, Vori, Tote AI, Bodega AI, Avocado, Foodics, TabSense and Rewaa all need their own register. For a store tied to a fuel-brand register, that is a hard no.
5. **Clear price and easy exit.** Most pricing is "contact sales". Toast faces an FTC case over fees and cancellation, which makes trust a weak point for the largest player.

## Caveats

- Toast's own pages blocked automated access. Its details come from trade press and search summaries.
- Few independent user reviews were found for any player. "What users say" is thin across the set.
- "No YC record found" for Gulf companies rests on searches, not a full directory check. Only Kaso (W22) was confirmed.
- Founding years, some headquarters and several AI features could not be verified and are marked Unknown in the profiles.
- Region summaries with the lessons from each research pass: [Toast and YC](summary-toast-yc.md), [Dubai and the Gulf](summary-dubai-gulf.md).
