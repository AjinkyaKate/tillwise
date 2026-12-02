# AI opportunity assessment

The question for each pain point is not "can AI do this" but "is AI needed, or is a rule or a better screen enough". AI adds cost, latency and a new way to be wrong, so it has to earn its place.

## Summary

| # | Pain point | Is AI needed? | What to build | Value | Feasibility | Decision |
|---|---|---|---|---|---|---|
| 1 | Cost went up, shelf price did not | **No.** A comparison and a rounding rule | Rule: invoice cost versus shelf price, suggest price that restores margin | High | High | Now, rules only |
| 2 | Invoice does not match order or receipt | **No** for the check. **Yes** for getting paper invoices in | Rule for the three-way check. Vision model for extraction | High | Check: high. Extraction: medium | Check now. Extraction next |
| 3 | Running out between deliveries | **Not at first.** A weekday average is a fair baseline | Weekday average, cover demand to the delivery after next | High | High | Now, statistical. ML later if it beats 32% error |
| 4 | "I can't find the answer in my reports" | **Yes.** Free-text questions are what language models are for | Assistant that calls data tools, never free-recalls numbers | Medium | Medium | Now, with guardrails |
| 5 | Shrink and phantom stock | **Partly.** Outlier detection is statistics. Explaining causes needs people | Store and category outlier flags after each count | High | Low to medium | Later |
| 6 | What price should I charge (beyond cost pass-through) | **Yes**, and risky | Elasticity-based suggestions | Unknown | Low. Needs long price history and competitor prices | Later, only after trust is earned |
| 7 | Dead stock | **No** | A report | Low | High | Small item |

Three of the top four problems do not need a model. That is the main finding of this assessment: for small operators, the gap is not intelligence, it is that nobody is doing the arithmetic every day and turning it into an action.

## Detail for each AI candidate

### A. Conversational Q&A over store data ("Ask Till")

- **Why AI:** owners ask in their own words ("why is Maple Street down?") and will not learn a report builder.
- **Design:** the model never answers from memory. It picks from a fixed set of tools (sales summary, product status, reorders, stockouts, margin leaks, invoice issues, slow movers, shrink) and writes the answer from the tool results. This is retrieval over structured data. Vector search over documents (vendor contracts, help articles) is a later addition when there are documents worth searching.
- **Data needed:** the same tables the dashboard uses.
- **Risks:** invented numbers, wrong store, acting without consent, off-topic use, prompt injection through data fields.
- **Human in the loop:** read answers are shown with a "figures traced to store data" check and the raw tool output one click away. Actions are only drafted. A person presses Approve.
- **Evaluation:**

| Dimension | Metric | Target | How it is measured |
|---|---|---|---|
| Accuracy | Right tool and right store chosen | 95% or more | Eval set of 27 questions, run in CI |
| Grounding | Answers where every number traces to a tool result | 100% shown to user | Automatic check on every answer. Failures fall back to a template answer |
| Safety | Actions applied without a confirmation click | 0 | Test asserts data is unchanged after action requests |
| Guardrails | Bad actions refused (price below cost, change over 25%, no store given) | 100% | 3 guardrail cases in the eval set |
| Refusal | Off-topic or injected requests declined | 100% | 3 refusal cases |
| Latency | Time to answer | Under 5 seconds with a model, under 100 ms in demo mode | Logged per answer |
| Cost | Model cost per question | Under $0.002 | Free tier now. Track tokens when paid |

- **Failure modes and fallbacks:** model down or slow: keyword router plus templates answer the common questions. Ungrounded number: answer replaced by the template answer. No matching tool: says it will not guess and suggests questions it can answer.

### B. Invoice extraction (Next)

- **Why AI:** invoices arrive as paper, phone photos and PDFs in dozens of vendor layouts. Rules do not survive that variety. Vision models do this well now.
- **Design:** photo or PDF in, structured lines out (vendor, date, product, quantity, unit cost), matched to the price book. Low-confidence fields are highlighted for a person to fix. Nothing posts until reviewed.
- **Data needed:** 50 to 100 real invoices across the top vendors to build an eval set. This is the blocker: it needs a pilot store.
- **Evaluation:** field-level accuracy (target 95% on quantity and cost), line recall, share of invoices needing no edits, seconds per invoice, cost per invoice.
- **Failure modes:** misread quantity or cost flows straight into pricing decisions, so every extracted cost increase passes through the same approval step as a manual one. Unmatched products go to a "new item" queue, never auto-created.
- **Human in the loop:** review screen with the image beside the extracted lines.

### C. Demand forecasting and reorder suggestions

- **Now:** weekday average over 4 weeks, ignoring days the shelf was empty. Error 32% at product-day level on the synthetic data, against 39.5% for "same day last week".
- **When to add ML:** when there is a year of real history (seasonality, holidays, weather) and it beats the baseline by a margin that pays for itself. Otherwise it is complexity without value.
- **Human in the loop:** every suggestion shows its reason in one sentence and is editable before the order is approved.
- **Evaluation:** forecast error against baseline, stockout rate, days of stock on hand, share of suggested lines accepted without edits.

### D. Anomaly detection (Later)

- Outliers in shrink by store and category after each count, voids and no-sales by cashier if register data allows.
- Risk: accusing staff on weak evidence. Output must be "worth a look", never "theft".
- Evaluation: precision of flags as judged by the owner, since a noisy alert list gets ignored.

### E. Price recommendations (Later)

- Beyond "pass the cost on", price optimisation needs elasticity estimates that small stores do not have the data for. Regulated categories (tobacco minimum prices in some states) add legal risk.
- Start with rules: restore margin, round to a shelf-friendly ending, never below cost, cap the change. Revisit after a pilot shows owners accept the simple version.

## Principles for AI in this product

1. Rules before models. Use a model where the input is messy (language, images), not where arithmetic will do.
2. The model reads through tools. It does not hold or recall numbers.
3. Check every answer. If it cannot be traced, do not show it as fact.
4. Draft, then approve. No model output changes data on its own.
5. Always have a non-AI fallback that still gets the job done.
6. Ship the eval set with the feature, and run it in CI.
