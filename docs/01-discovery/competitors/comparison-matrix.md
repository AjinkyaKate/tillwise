# Competitor comparison matrix

Research date: 2026-12-02. Public sources only; see the per-player files in this folder for links. Values: Yes / Partial / No / Unknown. "Unknown" means no public source was found in this pass, not that the feature is absent. Cells marked (A) are ASSUMPTIONS.

## Feature comparison

| Player | Price book | Invoice scanning / EDI | Inventory and ordering | Fuel management | Cash / shift reconciliation | Multi-store reporting | Mobile app | AI assistant / Q&A | AI forecasting | Public pricing | Target segment |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Modisoft | Yes | Yes (AI document reader) | Yes | Yes | Unknown | Yes | Yes | Yes (Sunny, Sunny Agents) | Yes (demand forecasting) | Partial (from $69/mo; AI price not public) | Independents and small chains |
| Petrosoft CStoreOffice | Yes | Yes (EDI, plus AI and human invoice service) | Yes | Yes | Yes | Yes | Yes (Retail360) | Partial (MCP beta, AI diagnostics) | Unknown | Partial (third-party about $149/mo) | Single store to mid-size chains |
| PDI Technologies (enterprise) | Yes | Unknown | Yes | Yes | Unknown | Yes | Unknown | Partial (PDIQ agents, beta) | Unknown | No | Mid-size to enterprise chains |
| PDI Essentials (CSE) | Yes | Unknown | Yes | Partial | Unknown | Partial | Yes | No | No | Partial (third-party $19 to $75/store/mo) | Single store and small chains |
| Verifone (Commander, C-Site, VBOS) | Yes | Unknown | Partial | Yes | Unknown | Yes | Yes (VBOS) | Partial (announced; help-center assistant live) | No | No | All sizes (POS layer) |
| Gilbarco Passport | Yes | Unknown | Unknown | Yes | Unknown | Partial (Insite360) | Partial | No | Unknown | No | All sizes (POS layer) |
| SSCS Computerized Daily Book | Yes | Partial (DSD module; EDI unconfirmed) | Yes | Yes | Yes (A) | Yes | Partial (handheld) | No | No | No | Single store to mid-size fuel retailers |
| FTx / FasTrax | Yes | Unknown | Yes | Partial | Yes | Yes | Partial | Partial (AI assistant and help bot marketed; depth unknown) | Yes (marketed) | Yes ($0 to $299/mo tiers) | Tobacco, vape, c-store independents and chains |
| NRS | Yes | Unknown | Yes | Partial (NRS Petro) | Unknown | Partial | Yes | No | Partial (AI product recommendations) | Yes ($19.95 to $109.95/mo) | Single-store independents |
| Tote AI | Yes | Unknown | Partial | Yes | Partial | Yes | Unknown | Yes (HQ Genie AI) | Unknown | No | Mid-size and large chains |
| KORONA POS | Yes | No | Yes | No | Partial | Yes | Unknown | No | No | Yes ($59 to $99/terminal/mo) | General retail, non-fuel c-stores |
| Lightspeed Retail | Yes | Partial (AI OCR beta) | Yes | No (A) | Unknown | Yes | Partial | Yes (Lightspeed AI) | Partial (replenishment insights, agent) | Yes (sources conflict) | General specialty retail |
| Ottimate | No | Yes (AP focus) | No | No | No | No | Yes | No | No | No | Businesses with an AP function |
| Bodega AI | Yes | Unknown | Yes | Unknown | Unknown | Unknown | Partial | Unknown | Partial (restock and pricing insights) | No | Single-store independents via payment partners |
| Spreadsheets and manual | Partial (in register) | No | Partial (manual) | Partial (manual logs) | Partial (paper) | No | No | No | No | Yes (near zero software cost) | Single-store owner-operators |

## Positioning map (2x2)

x axis: segment, single store (left) to enterprise chain (right). y axis: AI depth, none (bottom) to AI-native (top). Placement is a judgement from public material, not a measurement.

| | Single store to small chain (1 to 10) | Mid-size to enterprise chain |
|---|---|---|
| **Higher AI depth (assistant, agents, document AI)** | Modisoft (assistant, agents, document reader, forecasting). Lightspeed Retail (general retail, no fuel). Bodega AI (AI-branded, depth unclear). | Tote AI (AI-native POS, HQ Genie). PDI with PDIQ (beta). |
| **Lower AI depth (none, or narrow helpers)** | Petrosoft (mid: MCP beta and AI helpers, moving up). FTx (mid: marketed AI features). NRS (recommendations only). PDI Essentials, SSCS, KORONA, spreadsheets. | Verifone (announced, mostly not shipped). Gilbarco Passport. Ottimate (AP-only AI). |

```mermaid
quadrantChart
    title C-store back office: segment vs AI depth
    x-axis Single store --> Enterprise chain
    y-axis No AI --> AI-native
    quadrant-1 AI for chains
    quadrant-2 AI for independents
    quadrant-3 Traditional, independents
    quadrant-4 Traditional, chains
    Modisoft: [0.25, 0.75]
    Petrosoft: [0.35, 0.45]
    PDI enterprise: [0.90, 0.60]
    PDI Essentials: [0.15, 0.10]
    Verifone: [0.60, 0.35]
    Gilbarco: [0.62, 0.12]
    SSCS: [0.38, 0.06]
    FTx: [0.30, 0.42]
    NRS: [0.08, 0.30]
    Tote AI: [0.80, 0.90]
    KORONA: [0.22, 0.05]
    Lightspeed: [0.33, 0.70]
    Ottimate: [0.65, 0.30]
    Bodega AI: [0.10, 0.48]
    Spreadsheets: [0.04, 0.02]
```

## Table-stakes features

Any credible product for this buyer needs these; they do not differentiate.

- Price book with bulk changes and push to the register.
- Integration with the registers stores already own, mainly Verifone Commander and Gilbarco Passport (and NCR).
- Item-level inventory, purchasing and receiving.
- Daily close with cash over/short and shift reports.
- Fuel basics for gas stations: tank readings, deliveries, margin.
- Lottery tracking and tobacco scan data.
- Multi-store roll-up reports.
- A mobile app for live sales and price changes.
- Accounting hand-off, usually QuickBooks.

## Differentiators seen in the market

- Action-taking agents with approval: Modisoft Sunny Agents, Tote HQ Genie (explicit human approval for data changes), Lightspeed agent, PDIQ.
- Invoice AI: Modisoft document reader (including email import); Petrosoft AI plus human verification with 24 to 36 hour turnaround.
- Open AI connectivity: Petrosoft MCP beta and Verifone's planned MCP layer let customers bring their own assistant.
- Network benchmarks: NRS recommendations built on sales from similar nearby stores.
- Price transparency: NRS, KORONA and FTx publish prices; most c-store back offices do not.
- POS independence: Petrosoft, SSCS and PDI Essentials sit on top of existing registers; Modisoft, NRS, FTx, Tote and Bodega AI prefer or require their own POS.
- Fuel depth: Petrosoft and SSCS go furthest (ATG, BOL checks, SIR reports).

## Gaps and white space

What an AI-first tool for 1 to 10 store operators could own. Each point is an inference from the evidence above (ASSUMPTION unless a source is cited in the player files).

1. POS-agnostic AI assistant for independents. The strongest shipped assistants either come with their own POS (Modisoft, Tote, Lightspeed) or target chains (Tote, PDI). Stores on Verifone or Gilbarco with a light back office have no owner-facing assistant today; Verifone's and Petrosoft's answers are beta or announced.
2. Same-day invoice to price book loop with visible margin impact. Petrosoft's verified flow takes 24 to 36 hours; AP tools like Ottimate stop at the GL. Nobody clearly sells "photo of invoice, cost change detected, suggested new retail, one tap to confirm" in minutes for small operators.
3. Confirmed actions with a clear audit trail as the core UX. Tote states approval rules plainly; Modisoft's agent guardrails are not described publicly. Trust design (preview, confirm, undo, log) is an open positioning lane for independents.
4. Transparent, self-serve pricing for AI. No c-store vendor publishes what its AI costs. NRS and KORONA show that published pricing wins small-operator attention.
5. Answers that explain "why", across fuel and inside sales together. Existing tools report; few explain shrink, cash shortages or margin drops in plain language for an owner without an analyst.
6. Onboarding from spreadsheets and paper. Many independents still run on manual methods (vendor-reported, not quantified). A tool that ingests existing spreadsheets, PDFs and register reports without a hardware swap lowers the switching cost that every POS-led competitor imposes.
7. Verifiable quality. Public review samples for most c-store back offices are tiny or polarised (support, freezing, sync issues recur). Publishing accuracy numbers for invoice extraction and answer correctness would be a differentiator in itself.

## Caveats

- Several review sites (Capterra, GetApp, Software Advice, TrendHunter) blocked direct fetch, so review themes are thinner than ideal and some figures come from search snippets.
- AI claims are largely from vendor pages and press releases and were not tested hands-on.
- "StoreLytics" was searched for and no such c-store product was found.
