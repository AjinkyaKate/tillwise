# Jobs to be done, pain-point map and opportunity tree

Sources: [voice of customer](../users/voc-insights.md) (282 public data points), [competitor matrix](../competitors/comparison-matrix.md), [domain primer](../market/domain-primer.md), [data findings](../data/README.md). No interviews yet.

## Jobs to be done

| # | When... | I want to... | So I can... | Evidence |
|---|---|---|---|---|
| J1 | a vendor invoice arrives | know if any cost changed and fix my shelf price the same day | keep my margin | Domain logic, competitor gap (no modern player leads with the invoice-to-price loop for independents). Thin in VoC |
| J2 | I place an order | know what will run out and how much to buy | stop losing sales and stop over-buying | Inventory named top pain by small operators (Toast survey, see market overview). Thin in VoC |
| J3 | a delivery is received | be sure I was billed for what arrived at the agreed cost | not pay for goods I did not get | Domain logic. Vendors sell invoice audit as a feature |
| J4 | the week ends | see in one place how each store did and what needs me | spend my time on the store that is slipping | VoC: reporting scattered or untrusted (10 negative rows) |
| J5 | I count stock | trust the numbers and see where stock is disappearing | cut theft and stop ordering on bad data | VoC: inventory accuracy, high average severity (11 negative rows) |
| J6 | I set up new software | be running in days without re-typing my price book or changing registers | not lose weeks and money | VoC: support and onboarding is the top theme (52 negative rows) |
| J7 | I pay for software | know the full price up front and leave when I want | not feel trapped | VoC: cost, fees and contracts (42 negative rows), the top complaint about modern players |
| J8 | I have a question about the business | ask it in plain words and get a number I can trust | decide without digging through reports | Competitors are shipping assistants. No operator review mentions an AI feature, and surveys show caution. Demand is unproven |

## Pain points: severity and frequency

Frequency and severity scores for the first block come from the VoC dataset (sum of severity across negative rows). The second block is not well covered by public reviews, so it is scored by reasoning and marked as assumption.

| Pain point | Negative rows | Score | Who feels it | Confidence |
|---|---|---|---|---|
| Support and onboarding failures | 52 | 112 | Owner | High |
| Cost, fees, contracts | 42 | 94 | Owner | High |
| Software hard to use, unreliable or poor fit | 25 | 55 | Owner, manager | High |
| Inventory accuracy and counting | 11 | 28 | Owner, manager | Medium |
| Integrations and sync | 9 | 23 | Owner | Medium |
| Reporting scattered or untrusted | 10 | 21 | Multi-store operator | Medium |
| Cash, payouts and shift reconciliation | 8 | 20 | Owner | Medium |
| Lottery tracking and theft | 5 | 13 | Owner | Medium |

For the modern players alone (86 negative rows, 72 about Toast), the order changes: cost, fees and contracts come first (score 69), then support and onboarding (63).

| Pain point (thin public evidence) | Why reviews miss it | Severity (reasoned) | Confidence |
|---|---|---|---|
| Cost increases not passed to shelf price | People review software, not their own missed price changes. An invisible loss does not generate complaints | High | Low. ASSUMPTION, top interview question |
| Stockouts from ordering by memory | Same reason | High | Low to medium |
| Invoice mismatches not caught | Same reason | Medium to high | Low |

**How to read this honestly:** public reviews say the loudest pains are about the vendor relationship: support, fees and contracts, setup. This holds for legacy tools and modern players alike. Invoices and price drift have 2 negative rows, ordering and stockouts 2. The product pains this project builds for (J1 to J3) are supported by domain economics, synthetic data and a visible competitor gap, but not yet by owners saying so. That makes "is price drift a felt pain" the single most important assumption to test.

The review evidence still shapes the product: easy start (J6) and clear pricing (J7) are part of the positioning, not afterthoughts.

## Opportunity solution tree

**Outcome:** more gross profit kept per store per week, with less owner time on paperwork.

- **Opportunity 1: Cost changes reach the shelf late or never (J1)**
  - Solution: daily margin leak list with one-tap price approval. *Built in MVP.*
  - Solution: AI invoice capture so the cost change is seen the day it arrives. *Next.*
  - Assumptions to test: owners do not already catch this; they trust a suggested price; register price updates can be automated or exported.
- **Opportunity 2: Orders are placed from memory (J2)**
  - Solution: reorder list by vendor with reasons, approve to draft the order. *Built in MVP.*
  - Solution: ML forecast. *Later.*
  - Assumptions: stock-on-hand data is good enough to order from; vendor reps do not already own this decision.
- **Opportunity 3: Paid for goods that did not arrive (J3)**
  - Solution: three-way check and a credit request list. *Built in MVP on structured data.*
  - Assumptions: stores record what was received; vendors honour credit requests.
- **Opportunity 4: Getting an answer takes too long (J4, J8)**
  - Solution: assistant over store data, confirm before acting. *Built in MVP.*
  - Solution: daily digest by email or text. *Next.*
  - Assumptions: owners will type questions; a pushed digest may matter more than a chat box.
- **Opportunity 5: Starting is painful and pricing is unclear (J6, J7)**
  - Solution: spreadsheet import, works beside the existing register, public flat price. *Next, and required before any pilot.*
- **Opportunity 6: Stock disappears and numbers cannot be trusted (J5)**
  - Solution: shrink outlier flags by store and category. *Later.*
