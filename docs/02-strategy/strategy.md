# Strategy

## Positioning

For independent convenience store operators with 1 to 10 stores who lose margin to late price changes, stockouts and unchecked invoices, **Tillwise** is an action-first back office that turns store data into a short daily list of fixes ranked by dollars. Unlike platforms that make you switch registers and assistants that only report, it works beside the register you already have, shows its reasoning, has a public price, and never changes anything without your approval.

## Value proposition by persona

| Persona | Promise | Proof in the product |
|---|---|---|
| Owner-operator | "Know what to fix today in two minutes" | To-do list ranked by dollars on the home screen |
| Multi-store operator | "See which store is leaking and why" | Store filter on every view, per-store leak and shrink figures |
| Store manager | "Finish the order in five minutes" | Reorder list grouped by vendor with reasons |
| Bookkeeper | "Stop typing invoices, start with the exceptions" | Invoice checks now, invoice capture next |

## Where we play, how we win

| Choice | Decision | Reason |
|---|---|---|
| Segment | 2 to 10 stores first, single stores welcome | Pain multiplies, buyer has time to evaluate, one sale covers several stores |
| Wedge | Margin leaks from cost changes | Clear dollar figure, weak competitor coverage, simple to compute |
| Not competing on | Register, fuel, lottery, accounting | Incumbents are strong and switching cost is high |
| Differentiators | Action loop with approval, reasons on every suggestion, no register switch, public pricing | Maps to the top public complaints (setup, usability, hidden cost) and to the gaps in the modern competitor set |
| AI stance | Rules where arithmetic works, models where input is messy, approval always | Trust is the scarce resource with this buyer |

## Competitive view

Full detail in the [comparison matrix](../01-discovery/competitors/comparison-matrix.md).

- **Toast** is the well-funded platform moving into this market (retail, then c-stores with fuel in September 2026). Strength: brand, payments, a shipping assistant. Opening: it requires switching register and payments, and it faces an FTC case over fees and cancellation.
- **Vori and SwiftSku** are the closest startups. Vori has agents that act, for grocers, on its own register. SwiftSku is already in convenience stores on top of existing registers, with no stated AI and no invoice checks.
- **Restaurant-first tools** (Supy, Marble, Nory, Foodics, TabSense) show the patterns that work: invoice-to-order checks, named single-purpose agents with a money figure, WhatsApp as the surface, public pricing.
- **Tote AI** shows the assistant-with-approval pattern works in convenience, for chains.
- **Spreadsheets and the bookkeeper** are the real default for many small operators. The product must be easier than a spreadsheet on day one.

## Pricing hypothesis

ASSUMPTION, to be tested in interviews: $99 per store per month, flat, public on the website, month to month, no setup fee. Anchors: public list prices in this market range from about $29 to $249 per store per month, the market sizing used $150, Supy starts at $250 a month for restaurants and Toast's assistant add-on starts at $60 a month.

The product should pay for itself visibly. On the synthetic data, approved fixes are worth roughly $390 per store per week (margin leak $100, invoice credits $135, stockout profit $156). Real stores will differ, and the pilot's job is to measure this.

## North-star metric

**Margin protected per store per week**: dollars from approved price fixes, approved credit requests and avoided stockouts.

## OKRs for the first quarter after this build

**Objective 1: Prove the problem is real with real operators**
- KR1: 5 interviews completed and synthesised
- KR2: 4 of 5 operators describe a specific recent case of a late price change or an unchecked invoice
- KR3: 30 survey responses with a willingness-to-pay answer

**Objective 2: Prove the action loop on one real store**
- KR1: 1 pilot operator with 4 weeks of real invoices and sales loaded
- KR2: price update lag under 2 days for approved items
- KR3: over 60% of suggested actions approved or edited, under 40% dismissed

**Objective 3: Make the AI trustworthy**
- KR1: 100% of assistant answers shown to users pass the grounding check
- KR2: invoice extraction at 95% field accuracy on a 50-invoice eval set
- KR3: zero data changes without an approval click

## What would change the strategy

- Interviews show vendor reps already handle price changes: demote margin leaks, lead with invoice checks or ordering.
- Owners will not type questions: replace the chat box with a pushed daily digest.
- Register data cannot be reached without a paid integration: start from invoices only and sell to bookkeepers.
