# Roadmap

Built only from discovery output. Every feature links to a job in the [JTBD and pain-point map](../01-discovery/synthesis/jtbd-and-pain-points.md).

## 1. Candidate features and the evidence behind them

| # | Feature | Job | Evidence |
|---|---|---|---|
| F1 | Margin leak list with price approval | J1 | Competitor gap, data finding 2. Thin in VoC |
| F2 | Invoice three-way check and credit list | J3 | Data finding 3, domain logic |
| F3 | Reorder list by vendor with PO draft | J2 | Inventory is the top pain in the Toast survey, data finding 1 |
| F4 | Assistant over store data, confirm before acting | J4, J8 | Competitors shipping assistants. Demand unproven |
| F5 | AI invoice capture from photo or PDF | J1, J3 | Paper invoices are the entry point for F1 and F2 |
| F6 | Daily digest by email or text | J4 | Owners are on the floor, not at a desk. ASSUMPTION |
| F7 | Slow mover report | J2 | Data finding 5 |
| F8 | Shrink outlier flags | J5 | VoC inventory accuracy (11 negative rows, high severity), data finding 4 |
| F9 | First register integration | J6 | Data access is the biggest delivery risk |
| F10 | ML demand forecast | J2 | Baseline error 32%. Needs real history |
| F11 | Price recommendations beyond cost pass-through | J1 | Speculative |
| F12 | Lottery reconciliation | n/a | VoC: 5 negative rows, severe for those affected |
| F13 | Guided start: spreadsheet import, no register change | J6, J7 | VoC top two themes: support and onboarding (52 negative rows), fees and contracts (42) |

## 2. RICE scoring

- **Reach:** stores out of a 100-store pilot base that would use it in a quarter.
- **Impact:** 3 massive, 2 high, 1 medium, 0.5 low.
- **Confidence:** how much evidence we have. Capped low where VoC is thin and there are no interviews.
- **Effort:** person-weeks.
- **AI risk:** chance and cost of the AI being wrong.

| # | Feature | Reach | Impact | Confidence | Effort | RICE | AI risk |
|---|---|---|---|---|---|---|---|
| F13 | Guided start | 100 | 2 | 70% | 4 | **35.0** | None |
| F6 | Daily digest | 90 | 1 | 70% | 2 | **31.5** | None |
| F1 | Margin leak list | 90 | 2 | 50% | 3 | **30.0** | None (rules) |
| F7 | Slow mover report | 70 | 0.5 | 80% | 1 | **28.0** | None |
| F3 | Reorder list | 90 | 2 | 60% | 4 | **27.0** | Low (statistics, reasons shown) |
| F2 | Invoice check | 80 | 2 | 50% | 3 | **26.7** | None (rules) |
| F9 | Register integration | 100 | 3 | 80% | 12 | **20.0** | None |
| F5 | AI invoice capture | 80 | 3 | 60% | 8 | **18.0** | Medium. A misread cost drives a wrong price. Review step required |
| F12 | Lottery reconciliation | 80 | 1 | 60% | 6 | **8.0** | None |
| F4 | Assistant | 60 | 1 | 50% | 4 | **7.5** | Medium. Invented numbers, unintended actions. Grounding check and approval required |
| F8 | Shrink outlier flags | 60 | 1 | 40% | 5 | **4.8** | Medium. False accusations |
| F10 | ML forecast | 90 | 0.5 | 40% | 8 | **2.3** | Medium. Opaque errors |
| F11 | Price recommendations | 50 | 1 | 30% | 8 | **1.9** | High. Wrong prices, regulated categories |

### Two places where the sequence does not follow the score, and why

1. **Guided start (F13) and the digest (F6) score highest but come after the MVP.** You cannot onboard people to, or send a digest about, a product that does not exist. They are first in Next and are required before any pilot.
2. **The assistant (F4) scores low and is in the MVP anyway.** It reuses the same data tools as F1 to F3, so its real added effort was about one week, and this project exists partly to show safe AI product design. With that effort its score is 30. This is a deliberate override, recorded in the [decision log](../decisions/decision-log.md). If interviews show owners will not type questions, it becomes the engine behind the digest instead.

## 3. Modules: Now, Next, Later

```mermaid
flowchart LR
  subgraph Now [Now: MVP, shipped]
    M1[M1 Margin Guard: F1 + F2]
    M2[M2 Reorder: F3 + F7]
    M3[M3 Ask Till: F4]
  end
  subgraph Next [Next: needed for a pilot]
    M4[M4 Easy Start: F13]
    M5[M5 Invoice Capture: F5]
    M6[M6 Daily Digest: F6]
  end
  subgraph Later
    M7[M7 Register integration: F9]
    M8[M8 Shrink Watch: F8]
    M9[M9 Smarter forecast and pricing: F10 + F11]
    M10[M10 Lottery: F12]
  end
  M1 --> M5
  M4 --> M5
  M1 --> M6
  M2 --> M6
  M5 --> M7
  M2 --> M9
  M7 --> M8
```

| Module | Features | Depends on | Status |
|---|---|---|---|
| M1 Margin Guard | F1, F2 | Structured invoice lines | **Shipped** |
| M2 Reorder | F3, F7 | Sales and stock history | **Shipped** (slow movers surfaced on Overview and in the assistant) |
| M3 Ask Till | F4 | M1 and M2 tools | **Shipped** |
| M4 Easy Start | F13 | Nothing | Next |
| M5 Invoice Capture | F5 | M4, 50+ real invoices | Next |
| M6 Daily Digest | F6 | M1, M2 | Next |
| M7 Register integration | F9 | A pilot operator | Later |
| M8 Shrink Watch | F8 | M7 | Later |
| M9 Smarter forecast and pricing | F10, F11 | A year of real data | Later |
| M10 Lottery | F12 | Interview evidence | Later |

## 4. MVP definition

**Smallest set that proves the core value:** an operator opens the app, sees the dollars at stake today, and fixes the top item with one approval.

| In | Out |
|---|---|
| Overview with a ranked to-do list | Real register or invoice ingestion |
| Margin leaks with suggested price and approval | Writing prices back to a register |
| Reorder suggestions with reasons and PO draft | Sending orders to vendors |
| Invoice checks on structured lines | Reading paper invoices |
| Assistant with grounding check, fallback and approval | Accounts, login, a database |
| Action log | Fuel, lottery, accounting |

**Success metrics for the MVP (demo stage):**

| Metric | Target | Result |
|---|---|---|
| A new viewer finds the top dollar item | Under 30 seconds | To be tested with 5 viewers |
| Assistant eval set | 100% pass in CI | 27 of 27 |
| Answers with untraceable numbers shown | 0 | 0 in evals |
| Data changed without approval | 0 | 0, asserted by test |
| Page load on the live site | Under 2 seconds | To be measured after deploy |

**Target date:** MVP on synthetic data, 2 December 2026 (met). Pilot-ready (M4 to M6): 6 weeks after 5 interviews confirm the problem.

## 5. PRDs

- [PRD 1: Margin Guard](prd-01-margin-guard.md)
- [PRD 2: Reorder](prd-02-reorder.md)
- [PRD 3: Ask Till](prd-03-ask-till.md)
- [PRD 4: Invoice Capture](prd-04-invoice-capture.md) (Next)
