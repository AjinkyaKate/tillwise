# Vision

## Problem statement

An independent convenience store owner makes dozens of small money decisions every week: what to order, which shelf prices to change after a vendor raised the cost, which invoice to dispute. Today those decisions are made late, from memory, or not at all, because the information sits in three places (the register, a stack of invoices, the owner's head) and nobody has the time to line them up.

The result is quiet margin loss. No single event is big enough to notice. A cost goes up 12 cents on an invoice and the shelf price stays put for two months. A case is billed and never delivered. The best-selling drink is empty every Saturday afternoon.

Back-office software for this market mostly shows reports. The owner still has to find the problem, work out the fix and type it in.

## Who it is for

Owner-operators and small multi-store operators with 1 to 10 convenience stores or gas stations in the US. About 63% of US convenience stores belong to companies of this size ([market overview](../01-discovery/market/market-overview.md)).

## What Tillwise does

Tillwise reads sales, stock and vendor invoices and turns them into a short daily to-do list ranked by money at stake:

1. **Margin leaks.** A vendor cost went up and the shelf price did not follow. Tillwise shows the weekly loss and the price that restores the old margin.
2. **Reorders.** What will run out before the next delivery, how much to order and why.
3. **Invoice checks.** Lines that do not match the order or what was received, ready for a credit request.
4. **Ask Till.** An assistant that answers questions from store data and prepares orders and price changes.

Nothing changes until the owner approves it.

## Goals

- Show a complete product cycle in public: discovery, delivery, distribution.
- Prove that a narrow, action-first product is a better fit for small operators than another reporting suite.
- Ship AI that is useful and safe: grounded answers, a fallback when the model fails, and a confirmation step before any change.

## Non-goals

- Replacing the register (POS) or fuel controller. Tillwise sits beside them.
- Fuel pricing and fuel inventory. Important, and deliberately out of scope for the first version.
- Lottery, tobacco scan-data reporting, payroll, accounting. Later or never.
- Enterprise chains (10+ stores). They have analysts and enterprise suites.
- Real customer data. Everything in this repo is public research or synthetic.

## Principles

1. **Tell me what to do, not what happened.** Every screen ends in an action.
2. **Money first.** Rank by dollars, not by alert count.
3. **Approve, never surprise.** The product prepares, a person confirms.
4. **Show the reason.** Every suggestion says why in one sentence.
5. **No number without a source.** In research and in the assistant.

## Inputs and constraints behind this version

| Input | Value |
|---|---|
| Time | Built in one working day, as a compressed version of a 6-week plan |
| Budget | Zero. Free tiers only |
| Data | Synthetic, seeded, reproducible |
| Interviews | None yet. Guides and outreach are ready. All user claims are marked lower confidence |
| Framing | Generic c-store and fuel retail. No vendor's internal knowledge is used |
