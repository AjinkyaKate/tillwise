# PRD 4: Invoice Capture

Status: Next. Not built. Module M5 (feature F5).

## Problem

Margin Guard only works if invoice lines are in the system. For small stores, invoices arrive on paper from a dozen vendors in a dozen layouts and are typed in by hand days later, or not at all. Until that step is cheap, the cost change is seen late and the invoice check does not happen.

## Users

Store manager (takes the photo at receiving), bookkeeper (reviews exceptions), owner (approves price changes that follow).

## User stories

1. As a manager, I want to photograph an invoice at the back door and be done.
2. As a bookkeeper, I want the lines extracted and matched to our products, with only the doubtful fields left for me.
3. As an owner, I want any cost change from that invoice to show up in Margin Guard the same day.
4. As a bookkeeper, I want unmatched products in a queue, not silently created.

## Acceptance criteria

- [ ] Accepts a phone photo or PDF, single or multi-page.
- [ ] Extracts vendor, invoice number, date, and per line: product description, vendor item code, quantity, unit cost, line total.
- [ ] Checks its own arithmetic: quantity x unit cost equals line total, lines sum to invoice total. Mismatches are highlighted.
- [ ] Matches each line to a product by vendor item code first, then by description. Unmatched lines go to a review queue.
- [ ] Review screen shows the image next to the extracted lines. Low-confidence fields are highlighted and editable.
- [ ] Nothing reaches Margin Guard or the books until a person marks the invoice reviewed.
- [ ] Median time from photo to reviewed invoice under 2 minutes.

## Metrics

| Metric | Baseline | Target |
|---|---|---|
| Field accuracy on quantity and unit cost | n/a | 95% or more |
| Invoices needing no edits | n/a | Over 60% |
| Time per invoice | ASSUMPTION 10 to 15 minutes by hand | Under 2 minutes |
| Time from delivery to cost change visible | Days | Same day |
| Model cost per invoice | n/a | Under $0.02 |

## AI and evaluation plan

- **Why a model:** layout variety makes rules brittle. Vision-capable models read these well.
- **Eval set:** 50 to 100 real invoices from a pilot store across at least 8 vendors, hand-labelled. Includes hard cases: handwriting, credits, multi-page, crumpled, low light.
- **Metrics:** field-level accuracy, line recall, arithmetic consistency rate, share with zero edits, latency, cost.
- **Grounding check:** arithmetic self-check and totals reconciliation on every invoice.
- **Fallback:** if extraction fails or confidence is low, the invoice goes to manual entry with the image attached. A second model can be tried before giving up.
- **Guardrails:** human review before posting, cost changes still pass through Margin Guard approval, no automatic product creation.

## Risks

| Risk | Mitigation |
|---|---|
| A misread cost triggers a wrong price suggestion | Review step, plus sanity limit: flag any cost change above 20% for a second look |
| No real invoices to evaluate on | Blocked until a pilot operator shares them. This is why the module is Next, not Now |
| Invoices contain business-sensitive pricing | Process with a provider that does not train on the data. Document retention. Delete images on request |
| Managers do not take the photo | Make it the receiving step itself: photo confirms the delivery |

## Out of scope

EDI feeds from large wholesalers (better handled by integration), accounts payable and bill payment, credit memo matching.
